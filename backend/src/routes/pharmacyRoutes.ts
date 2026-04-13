import { Router } from 'express';
import { getMedicines, getPharmacyTransactions, getPrescriptions } from '../controllers/pharmacyController';

const router = Router();

router.route('/prescriptions/:patientId')
    .get(getPrescriptions);

router.route('/medicines')
    .get(getMedicines);

router.route('/transactions')
    .get(getPharmacyTransactions);

export default router;
