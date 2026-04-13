import { Router } from 'express';
import { createAdmission, dischargePatient } from '../controllers/admissionController';

const router = Router();

router.route('/')
    .post(createAdmission);

router.route('/:id/discharge')
    .put(dischargePatient);

export default router;
