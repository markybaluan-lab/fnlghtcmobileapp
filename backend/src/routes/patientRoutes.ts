import { Router } from 'express';
import { createPatient, deletePatient, getPatientById, getPatientMedicalHistory, getPatients, updatePatient } from '../controllers/patientController';

const router = Router();

router.route('/')
    .get(getPatients)
    .post(createPatient);

router.get('/history/:userId', getPatientMedicalHistory);

router.route('/:id')
    .get(getPatientById)
    .put(updatePatient)
    .delete(deletePatient);

export default router;
