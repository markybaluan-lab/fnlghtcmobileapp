import bcrypt from 'bcrypt';
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import prisma from '../config/db';

const generateToken = (id: string, role: string) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET || 'fallback_secret', {
        expiresIn: '30d',
    });
};

export const register = async (req: Request, res: Response) => {
    try {
        const {
            fullName, email, password, roleName,
            mobileNumber, nationality, currentAddress, dateOfBirth, gender,
            civilStatus, philhealthNumber, bloodType,
            emergencyContactName, emergencyContactRelationship, emergencyContactNumber
        } = req.body;

        const assignedRoleName = roleName || "Patient";
        let role = await prisma.role.findUnique({
            where: { name: assignedRoleName },
        });

        if (!role) {
            role = await prisma.role.create({
                data: {
                    name: assignedRoleName,
                    description: `Standard ${assignedRoleName} role`,
                }
            });
        }

        const userExists = await prisma.user.findUnique({
            where: { email },
        });

        if (userExists) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Transaction to create both User and Patient profile
        const result = await prisma.$transaction(async (tx) => {
            const user = await tx.user.create({
                data: {
                    fullName,
                    email,
                    passwordHash,
                    roleId: role!.id,
                    mobileNumber,
                    nationality,
                    currentAddress,
                    emergencyContactName,
                    emergencyContactRelationship,
                    emergencyContactNumber,
                },
                include: { role: true },
            });

            if (assignedRoleName === 'Patient') {
                // Split Name for Patient Model
                const nameParts = fullName.trim().split(' ');
                const firstName = nameParts[0];
                const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : "";

                // Parse Date of Birth (MM-DD-YYYY) to Date
                let dobDate = new Date();
                if (dateOfBirth) {
                    const [m, d, y] = dateOfBirth.split('-').map(Number);
                    if (!isNaN(m) && !isNaN(d) && !isNaN(y)) {
                        dobDate = new Date(y, m - 1, d);
                    }
                }

                // Generate Hospital ID if not provided
                const count = await tx.patient.count();
                const generatedHospId = `HOSP-${new Date().getFullYear()}-${String(count + 1).padStart(4, '0')}`;

                await tx.patient.create({
                    data: {
                        userId: user.id,
                        hospitalId: generatedHospId,
                        firstName,
                        lastName,
                        email,
                        dateOfBirth: dobDate,
                        gender: gender || "Other",
                        civilStatus,
                        nationality: nationality || "Filipino",
                        bloodType,
                        contactNumber: mobileNumber,
                        currentAddress,
                        philhealthNumber,
                        emergencyContactName,
                        emergencyContactRelationship,
                        emergencyContactNumber,
                    }
                });
            }

            return user;
        });

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: {
                id: result.id,
                fullName: result.fullName,
                email: result.email,
                role: result.role.name,
                token: generateToken(result.id, result.role.name),
            },
        });
    } catch (error) {
        console.error('Registration Error:', error);
        res.status(500).json({ success: false, message: 'Server Error during registration', error: error instanceof Error ? error.message : error });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const user = await prisma.user.findUnique({
            where: { email },
            include: { role: true },
        });

        if (!user) {
            console.log(`[AUTH] Login failed: User not found with email: ${email}`);
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
        
        if (user && isPasswordValid) {
            console.log(`[AUTH] Login successful for user: ${email} (${user.role.name})`);
            res.json({
                success: true,
                message: 'Login successful',
                data: {
                    id: user.id,
                    fullName: user.fullName,
                    email: user.email,
                    role: user.role.name,
                    token: generateToken(user.id, user.role.name),
                },
            });
        } else {
            console.log(`[AUTH] Login failed: Invalid password for user: ${email}`);
            res.status(401).json({ success: false, message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error('Login error detail:', error);
        res.status(500).json({ success: false, message: 'Server Error during login', error });
    }
};

export const getProfile = async (req: any, res: Response) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            select: {
                id: true,
                fullName: true,
                email: true,
                status: true,
                role: { select: { name: true } }
            },
        });

        if (user) {
            res.json({ success: true, data: user });
        } else {
            res.status(404).json({ success: false, message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error retrieving profile', error });
    }
};
