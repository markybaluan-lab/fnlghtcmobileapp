import axios from 'axios';

async function testRegistration() {
    console.log('🧪 Testing Multi-Table Registration...');
    const payload = {
        fullName: "Juan Tester Dela Cruz",
        email: `tester.${Date.now()}@example.com`,
        password: "password123",
        mobileNumber: "09170000000",
        nationality: "Filipino",
        currentAddress: "Metro Manila",
        dateOfBirth: "01-01-1990",
        gender: "Male",
        civilStatus: "Single",
        philhealthNumber: "PH-1234-5678",
        bloodType: "O+",
        emergencyContactName: "Maria Tester",
        emergencyContactRelationship: "Spouse",
        emergencyContactNumber: "09180000000",
        roleName: "Patient"
    };

    try {
        const response = await axios.post('http://localhost:5000/api/v1/auth/register', payload);
        console.log('✅ Registration Successful!');
        console.log('Response:', JSON.stringify(response.data, null, 2));
    } catch (error: any) {
        console.error('❌ Registration Failed:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', JSON.stringify(error.response.data, null, 2));
        } else {
            console.error('Error:', error.message);
        }
        process.exit(1);
    }
}

testRegistration();
