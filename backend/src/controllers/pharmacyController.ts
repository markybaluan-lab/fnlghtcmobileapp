import type { Request, Response } from 'express';
import prisma from '../config/db';

// Get prescriptions for a patient
export const getPrescriptions = async (req: Request, res: Response) => {
    try {
        const patientId = req.params.patientId as string;

        const prescriptions = await prisma.prescription.findMany({
            where: {
                consultation: {
                    patientId: patientId
                }
            },
            include: {
                medicine: true,
                consultation: {
                    include: {
                        doctor: {
                            select: {
                                fullName: true
                            }
                        }
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        res.status(200).json({
            success: true,
            data: prescriptions
        });
    } catch (error) {
        console.error('Error fetching prescriptions:', error);
        res.status(500).json({
            success: false,
            message: 'Server error retrieving prescriptions',
            error
        });
    }
};

// Get all medicines with inventory status
export const getMedicines = async (req: Request, res: Response) => {
    try {
        const { search } = req.query;

        const whereClause: any = search ? {
            OR: [
                { genericName: { contains: search as string, mode: 'insensitive' } },
                { brandName: { contains: search as string, mode: 'insensitive' } },
                { category: { contains: search as string, mode: 'insensitive' } }
            ]
        } : {};

        const medicines = await prisma.medicine.findMany({
            where: whereClause,
            include: {
                inventory: true
            },
            orderBy: {
                genericName: 'asc'
            }
        });

        res.status(200).json({
            success: true,
            data: medicines
        });
    } catch (error) {
        console.error('Error fetching medicines:', error);
        res.status(500).json({
            success: false,
            message: 'Server error retrieving medicines',
            error
        });
    }
};

// Get pharmacy transactions (history)
export const getPharmacyTransactions = async (req: Request, res: Response) => {
    try {
        // Since transactions don't have a direct patient link in schema,
        // we might filter by medicine or just return recent ones for the pharmacy view.
        // For a patient view, we might want to see what they've "received" if we add a patientId to transaction.
        // For now, let's just return all for the pharmacy catalog.

        const transactions = await prisma.pharmacyTransaction.findMany({
            include: {
                medicine: true
            },
            orderBy: {
                transactionDate: 'desc'
            },
            take: 50
        });

        res.status(200).json({
            success: true,
            data: transactions
        });
    } catch (error) {
        console.error('Error fetching pharmacy transactions:', error);
        res.status(500).json({
            success: false,
            message: 'Server error retrieving pharmacy transactions',
            error
        });
    }
};
