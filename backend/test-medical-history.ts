import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/v1';

async function testMedicalHistory() {
    console.log('--- Testing Medical History API ---');

    // Test userId for Juan Dela Cruz (Patient seeded in seed_main.ts)
    // We need to find the userId for Juan. In seed_main.ts, the user email is 'patient@hospital.com'
    // Let's first login or just use the userId if we know it.

    try {
        console.log('1. Attempting to login to get token and userId...');
        const loginRes = await axios.post(`${API_BASE_URL}/auth/login`, {
            email: 'juan@example.com',
            password: 'password123'
        });

        const { token, id: userId } = loginRes.data.data;
        console.log(`✅ Logged in! UserID: ${userId}`);

        console.log(`2. Fetching medical history for userId: ${userId}...`);
        const historyRes = await axios.get(`${API_BASE_URL}/patients/history/${userId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (historyRes.data.success) {
            console.log('✅ Medical history fetched successfully!');
            console.log(`Count: ${historyRes.data.data.length} consultations found.`);

            historyRes.data.data.forEach((c: any, i: number) => {
                console.log(`\nConsultation #${i + 1}:`);
                console.log(`- Date: ${c.consultationDate}`);
                console.log(`- Doctor: ${c.doctor?.fullName}`);
                console.log(`- Notes: ${c.notes}`);
                console.log(`- Prescriptions: ${c.prescriptions.length}`);
                c.prescriptions.forEach((p: any) => {
                    console.log(`  * ${p.medicine?.genericName}: ${p.dosage}`);
                });
            });
        } else {
            console.log('❌ Failed to fetch history:', historyRes.data.message);
        }

    } catch (error: any) {
        console.error('❌ Error during test:', error.response?.data || error.message);
    }
}

testMedicalHistory();
