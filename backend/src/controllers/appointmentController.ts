import type { Request, Response } from 'express';
import prisma from '../config/db';

// Get list of all appointments
export const getAppointments = async (req: Request, res: Response) => {
    try {
        const appointments = await prisma.appointment.findMany({
            where: { isDeleted: false },
            include: {
                patient: { select: { firstName: true, lastName: true } },
                doctor: { select: { fullName: true } }
            },
            orderBy: { appointmentDate: 'asc' }
        });

        res.status(200).json({ success: true, data: appointments });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error retrieving appointments', error });
    }
};

// Create a new appointment
export const createAppointment = async (req: Request, res: Response) => {
    try {
        const { patientId, userId, doctorId, department, appointmentDate, reason } = req.body;

        let targetPatientId = patientId;

        // If userId is provided instead of patientId, find the patient record
        if (!targetPatientId && userId) {
            const patient = await prisma.patient.findFirst({
                where: { userId: userId as string }
            });
            if (!patient) {
                return res.status(404).json({ success: false, message: 'Patient record not found for this user' });
            }
            targetPatientId = patient.id;
        }

        if (!targetPatientId) {
            return res.status(400).json({ success: false, message: 'Patient ID or User ID is required' });
        }

        const date = new Date(appointmentDate);

        const newAppointment = await prisma.appointment.create({
            data: {
                patientId: targetPatientId,
                doctorId,
                department,
                appointmentDate: date,
                reason
            }
        });

        res.status(201).json({ success: true, message: 'Appointment created successfully', data: newAppointment });
    } catch (error) {
        console.error("Create Appointment Error:", error);
        res.status(500).json({ success: false, message: 'Error creating appointment', error });
    }
};

// Update Appointment Status/Details
export const updateAppointment = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const data = req.body;

        if (data.appointmentDate) {
            data.appointmentDate = new Date(data.appointmentDate);
        }

        const updatedAppointment = await prisma.appointment.update({
            where: { id },
            data: data as any
        });

        res.status(200).json({ success: true, message: 'Appointment updated successfully', data: updatedAppointment });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating appointment', error });
    }
};
// Get Patient Appointments
export const getPatientAppointments = async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;

        const patient = await prisma.patient.findFirst({
            where: { userId: userId as string }
        });

        if (!patient) {
            return res.status(404).json({ success: false, message: 'Patient record not found' });
        }

        const appointments = await prisma.appointment.findMany({
            where: { patientId: patient.id, isDeleted: false },
            include: {
                doctor: {
                    select: {
                        fullName: true,
                        doctorProfile: {
                            select: {
                                specialization: true
                            }
                        }
                    }
                }
            },
            orderBy: { appointmentDate: 'desc' }
        });

        res.status(200).json({ success: true, data: appointments });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error retrieving patient appointments', error });
    }
};

// Get Available Doctors
export const getAvailableDoctors = async (req: Request, res: Response) => {
    try {
        const doctors = await prisma.user.findMany({
            where: {
                role: { name: 'DOCTOR' },
                isDeleted: false
            },
            include: {
                doctorProfile: true
            }
        });

        res.status(200).json({ success: true, data: doctors });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error retrieving doctors', error });
    }
};
