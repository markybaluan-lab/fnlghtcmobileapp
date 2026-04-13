import axios from 'axios';

async function testDashboardMetrics() {
    try {
        console.log("Testing GET /api/v1/dashboard/metrics...");
        const response = await axios.get('http://localhost:5000/api/v1/dashboard/metrics');
        console.log("Response:", JSON.stringify(response.data, null, 2));
    } catch (error: any) {
        console.error("Test Error:", error.response?.data || error.message);
    }
}

testDashboardMetrics();
