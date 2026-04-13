import type { Request, Response } from 'express';
import prisma from '../config/db';

// Create a new Invoice
export const createInvoice = async (req: Request, res: Response) => {
    try {
        const { patientId, items, discount = 0, tax = 0 } = req.body;

        // Calculate total from items
        const subtotal = items.reduce((sum: number, item: any) => sum + (item.quantity * item.unitPrice), 0);
        const totalAmount = subtotal - discount + tax;

        const newInvoice = await prisma.invoice.create({
            data: {
                patientId,
                totalAmount,
                discount,
                tax,
                items: {
                    create: items.map((item: any) => ({
                        description: item.description,
                        quantity: item.quantity,
                        unitPrice: item.unitPrice,
                        subtotal: item.quantity * item.unitPrice
                    }))
                }
            },
            include: {
                items: true
            }
        });

        res.status(201).json({ success: true, message: 'Invoice created successfully', data: newInvoice });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating invoice', error });
    }
};

// Process a payment
export const createPayment = async (req: Request, res: Response) => {
    try {
        const { invoiceId, amountPaid, paymentMethod, referenceNo } = req.body;

        // Fetch invoice to update status later
        const invoice = await prisma.invoice.findUnique({
            where: { id: invoiceId },
            include: { payments: true }
        });

        if (!invoice) {
            return res.status(404).json({ success: false, message: 'Invoice not found' });
        }

        const newPayment = await prisma.payment.create({
            data: {
                invoiceId,
                amountPaid,
                paymentMethod,
                referenceNo
            }
        });

        // Optional logic: Check if total paid >= invoice total, to set status fully 'Paid'
        const currentTotalPaid = invoice.payments.reduce((sum, p) => sum + Number(p.amountPaid), 0) + Number(amountPaid);

        let newStatus = invoice.paymentStatus;
        if (currentTotalPaid >= Number(invoice.totalAmount)) {
            newStatus = 'Paid';
        } else if (currentTotalPaid > 0) {
            newStatus = 'Partial';
        }

        if (newStatus !== invoice.paymentStatus) {
            await prisma.invoice.update({
                where: { id: invoiceId },
                data: { paymentStatus: newStatus }
            });
        }

        res.status(201).json({ success: true, message: 'Payment recorded successfully', data: newPayment });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error processing payment', error });
    }
};
