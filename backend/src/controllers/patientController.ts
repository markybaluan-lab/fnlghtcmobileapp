import type { Request, Response } from 'express';
import prisma from '../config/db';

// Get list of all patients with optional search
export const getPatients = async (req: Request, res: Response) => {
    try {
        const { search } = req.query;

        const whereClause: any = search ? {
            OR: [
                { firstName: { contains: search as string, mode: 'insensitive' } },
                { lastName: { contains: search as string, mode: 'insensitive' } },
                { hospitalId: { contains: search as string, mode: 'insensitive' } }
            ],
            isDeleted: false
        } : { isDeleted: false };

        const patients = await prisma.patient.findMany({
            where: whereClause,
            orderBy: { createdAt: 'desc' }
        });

        res.status(200).json({
            success: true,
            data: patients
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error retrieving patients', error });
    }
};

// Create a new patient
export const createPatient = async (req: Request, res: Response) => {
    try {
        const { hospitalId, firstName, lastName, dateOfBirth, gender, bloodType, contactNumber, address, emergencyContact, philhealthNumber } = req.body;

        const date = new Date(dateOfBirth);

        const newPatient = await prisma.patient.create({
            data: {
                hospitalId,
                firstName,
                lastName,
                dateOfBirth: date,
                gender,
                bloodType,
                contactNumber,
                currentAddress: address,
                emergencyContactName: emergencyContact,
                philhealthNumber
            }
        });

        res.status(201).json({
            success: true,
            message: 'Patient created successfully',
            data: newPatient
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating patient', error });
    }
};

// Get a single patient
export const getPatientById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const patient = await prisma.patient.findFirst({
            where: { id, isDeleted: false },
            include: {
                appointments: true,
                admissions: true
            }
        });

        if (!patient) {
            return res.status(404).json({ success: false, message: 'Patient not found' });
        }

        res.status(200).json({ success: true, data: patient });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error retrieving patient' });
    }
};

// Update Patient
export const updatePatient = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const { id: _, ...data } = req.body; // Remove ID from payload to avoid Prisma typing conflict

        // If dob is provided, parse it
        if (data.dateOfBirth) {
            data.dateOfBirth = new Date(data.dateOfBirth);
        }

        const updatedPatient = await prisma.patient.update({
            where: { id },
            data: data as any
        });

        res.status(200).json({ success: true, message: 'Patient updated successfully', data: updatedPatient });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating patient', error });
    }
};

// Soft Delete Patient
export const deletePatient = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;

        await prisma.patient.update({
            where: { id },
            data: { isDeleted: true }
        });

        res.status(200).json({ success: true, message: 'Patient deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting patient' });
    }
};

// Get Patient Medical History (Consultations & Prescriptions)
export const getPatientMedicalHistory = async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;

        const patient = await prisma.patient.findFirst({
            where: { userId: userId as string },
            include: {
                consultations: {
                    include: {
                        doctor: {
                            select: {
                                fullName: true
                            }
                        },
                        prescriptions: {
                            include: {
                                medicine: {
                                    select: {
                                        genericName: true
                                    }
                                }
                            }
                        }
                    },
                    orderBy: {
                        consultationDate: 'desc'
                    }
                }
            }
        });

        if (!patient) {
            return res.status(404).json({ success: false, message: 'Patient record not found for this user' });
        }

        res.status(200).json({
            success: true,
            data: (patient as any).consultations
        });
    } catch (error) {
        console.error('Error fetching medical history:', error);
        res.status(500).json({ success: false, message: 'Server error retrieving medical history', error });
    }
};
