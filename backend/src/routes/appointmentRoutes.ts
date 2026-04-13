import { Router } from 'express';
import { createAppointment, getAppointments, getAvailableDoctors, getPatientAppointments, updateAppointment } from '../controllers/appointmentController';

const router = Router();

router.route('/')
    .get(getAppointments)
    .post(createAppointment);

router.get('/doctors', getAvailableDoctors);
router.get('/patient/:userId', getPatientAppointments);

router.route('/:id')
    .put(updateAppointment);

export default router;
