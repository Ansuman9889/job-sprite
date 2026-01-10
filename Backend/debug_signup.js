const axios = require('axios');

const API_URL = 'http://localhost:5000/auth';

const testSignup = async () => {
    try {
        console.log('Testing signup with unique email...');
        const uniqueEmail = `test_${Date.now()}@example.com`;
        const response = await axios.post(`${API_URL}/signup`, {
            fullName: 'Debug User',
            email: uniqueEmail,
            password: 'Password123!'
        });
        console.log('Signup Success:', response.data);
    } catch (error) {
        console.error('Signup Failed:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error('Message:', error.message);
        }
    }
};

testSignup();
