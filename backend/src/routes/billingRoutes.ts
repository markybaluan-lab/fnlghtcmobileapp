import { Router } from 'express';
import { createInvoice, createPayment } from '../controllers/billingController';

const router = Router();

router.post('/invoices', createInvoice);
router.post('/payments', createPayment);

export default router;
