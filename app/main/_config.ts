import { Platform } from 'react-native';

// Use the correct address for the backend depending on the platform
// 10.0.2.2 is the special address for the Android emulator's host machine
const getBaseUrl = () => {
    if (Platform.OS === 'android') {
        return 'http://10.0.2.2:5000/api/v1';
    }
    // Default for iOS/Web or physical devices
    return 'http://100.100.100.221:5000/api/v1';
};

export const API_BASE_URL = getBaseUrl();

export const PHARMACY_ENDPOINTS = {
    getPrescriptions: (patientId: string) => `${API_BASE_URL}/pharmacy/prescriptions/${patientId}`,
    getMedicines: `${API_BASE_URL}/pharmacy/medicines`,
    getTransactions: `${API_BASE_URL}/pharmacy/transactions`,
};

export const PATIENT_ENDPOINTS = {
    getHistory: (userId: string) => `${API_BASE_URL}/patients/history/${userId}`,
};

export const APPOINTMENT_ENDPOINTS = {
    getPatientAppointments: (userId: string) => `${API_BASE_URL}/appointments/patient/${userId}`,
    getDoctors: `${API_BASE_URL}/appointments/doctors`,
    bookAppointment: `${API_BASE_URL}/appointments`,
};

export const DASHBOARD_ENDPOINTS = {
    getMetrics: `${API_BASE_URL}/dashboard/metrics`,
    getStats: `${API_BASE_URL}/dashboard/stats`,
};

export const AUTH_ENDPOINTS = {
    login: `${API_BASE_URL}/auth/login`,
    signup: `${API_BASE_URL}/auth/signup`,
};

export default function Dummy() { return null; }