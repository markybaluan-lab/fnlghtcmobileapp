import type { Request, Response } from 'express';
import prisma from '../config/db';

// Create a new admission
export const createAdmission = async (req: Request, res: Response) => {
    try {
        const { patientId, bedId, admissionDate, diagnosis, attendingDoctorId } = req.body;

        const date = new Date(admissionDate);

        const newAdmission = await prisma.admission.create({
            data: {
                patientId,
                bedId: parseInt(bedId), // Explicitly handle potential integer mismatch from body payloads
                admissionDate: date,
                diagnosis,
                attendingDoctorId
            }
        });

        // Update bed status to Occupied
        await prisma.bed.update({
            where: { id: parseInt(bedId) },
            data: { status: 'Occupied' }
        });

        res.status(201).json({ success: true, message: 'Patient admitted successfully', data: newAdmission });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating admission', error });
    }
};

// Discharge a patient (Update admission)
export const dischargePatient = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const { dischargeDate } = req.body;

        const date = dischargeDate ? new Date(dischargeDate) : new Date();

        const admission = await prisma.admission.update({
            where: { id },
            data: { dischargeDate: date }
        });

        // Update bed status to Available
        await prisma.bed.update({
            where: { id: admission.bedId },
            data: { status: 'Available' }
        });

        res.status(200).json({ success: true, message: 'Patient discharged successfully', data: admission });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error discharging patient', error });
    }
};
