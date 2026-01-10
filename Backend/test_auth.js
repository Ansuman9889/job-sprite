const axios = require('axios');

const API_URL = 'http://localhost:5000';

const testAuth = async () => {
    try {
        const email = `test${Date.now()}@example.com`;
        const password = 'password123';
        const fullName = 'Test User';

        console.log('--- Testing Signup ---');
        const signupRes = await axios.post(`${API_URL}/auth/signup`, {
            fullName,
            email,
            password
        });
        console.log('Signup Status:', signupRes.status);
        console.log('Signup Message:', signupRes.data.message);
        console.log('Signup Token Received:', !!signupRes.data.token);

        console.log('\n--- Testing Login ---');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email,
            password
        });
        console.log('Login Status:', loginRes.status);
        console.log('Login Message:', loginRes.data.message);
        console.log('Login Token Received:', !!loginRes.data.token);

    } catch (error) {
        console.error('Test failed:', error.response ? error.response.data : error.message);
    }
};

testAuth();
