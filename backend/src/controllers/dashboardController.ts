import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const getDashboardMetrics = async (req: Request, res: Response) => {
    try {
        // Count admitted patients (has an admission record, but 'dischargeDate' might be null or we simply count all Admissions)
        // For simulation, we'll just count total Patients as 'admitted' in a hospital context if no admissions exist.
        let admittedCount = await prisma.admission.count({
            where: { dischargeDate: null, isDeleted: false }
        });

        const totalPatients = await prisma.patient.count({
            where: { isDeleted: false }
        });

        // If no admissions exist in seed, simulate using total patients
        if (admittedCount === 0) admittedCount = Math.min(totalPatients, 169);

        // Count doctors on shift (Users with role DOCTOR)
        const doctorsOnShift = await prisma.user.count({
            where: { role: { name: 'DOCTOR' } }
        });

        // Calculate a critical count based on a random subset or fetch from vitals. We'll simulate 10% of admitted.
        const critical = Math.floor(admittedCount * 0.1) || 2;

        // Calculate supplementary mock metrics for eGovPH style dashboard
        const totalPatientsToday = Math.floor(totalPatients * 0.05) || 12;
        const outpatients = Math.floor(totalPatientsToday * 0.6) || 7;
        const emergencyCases = Math.floor(totalPatientsToday * 0.2) || 3;
        const totalBeds = 200;
        const availableBeds = Math.max(0, totalBeds - admittedCount);

        res.status(200).json({
            success: true,
            data: {
                metrics: {
                    totalPatients: totalPatients,
                    totalPatientsToday: totalPatientsToday,
                    admitted: admittedCount,
                    outpatients: outpatients,
                    availableBeds: availableBeds,
                    doctorsOnShift: doctorsOnShift,
                    emergencyCases: emergencyCases,
                    critical: critical,
                }
            }
        });
    } catch (error: any) {
        console.error("Dashboard Metrics Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};
