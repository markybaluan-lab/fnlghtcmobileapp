import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/v1';

async function testAppointments() {
    console.log('--- Testing Appointment System API ---');

    try {
        console.log('1. Logging in as Patient (Juan Dela Cruz)...');
        const loginRes = await axios.post(`${API_BASE_URL}/auth/login`, {
            email: 'juan@example.com',
            password: 'password123'
        });

        const { token, id: userId } = loginRes.data.data;
        console.log(`✅ Logged in! UserID: ${userId}`);

        console.log('2. Fetching existing appointments...');
        const fetchRes = await axios.get(`${API_BASE_URL}/appointments/patient/${userId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (fetchRes.data.success) {
            console.log(`✅ Current appointments: ${fetchRes.data.data.length}`);
        }

        console.log('3. Fetching available doctors...');
        const docRes = await axios.get(`${API_BASE_URL}/appointments/doctors`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        let selectedDoctorId = '';
        if (docRes.data.success && docRes.data.data.length > 0) {
            selectedDoctorId = docRes.data.data[0].id;
            console.log(`✅ Found doctor: ${docRes.data.data[0].fullName} (${selectedDoctorId})`);
        } else {
            console.log('❌ No doctors found to book with.');
            return;
        }

        console.log('4. Booking a new appointment...');
        const appointmentDate = new Date();
        appointmentDate.setDate(appointmentDate.getDate() + 2); // 2 days from now
        appointmentDate.setHours(10, 0, 0, 0);

        const bookRes = await axios.post(`${API_BASE_URL}/appointments`, {
            userId: userId,
            doctorId: selectedDoctorId,
            department: 'Internal Medicine',
            appointmentDate: appointmentDate.toISOString(),
            reason: 'Routine checkup for hypertension'
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (bookRes.data.success) {
            console.log('✅ Appointment booked successfully!');
            console.log(`- ID: ${bookRes.data.data.id}`);
            console.log(`- Date: ${bookRes.data.data.appointmentDate}`);
        } else {
            console.log('❌ Failed to book appointment:', bookRes.data.message);
        }

        console.log('5. Verifying in appointment list...');
        const verifyRes = await axios.get(`${API_BASE_URL}/appointments/patient/${userId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (verifyRes.data.success) {
            const latest = verifyRes.data.data[0];
            console.log(`✅ Verified! Latest appointment with ${latest.doctor.fullName} on ${latest.appointmentDate}`);
        }

    } catch (error: any) {
        console.error('❌ Error during test:', error.response?.data || error.message);
    }
}

testAppointments();
