const axios = require('axios');

const API_URL = 'http://localhost:5000';

const runVerification = async () => {
    try {
        // 1. Login
        console.log('Logging in...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: 'ansumanpadhy28@gmail.com',
            password: 'Ansuman123@'
        });
        const token = loginRes.data.token;
        console.log('Login successful. Token received.');

        // 2. Search
        console.log('Testing Search Endpoint with query "React"...');
        const searchRes = await axios.get(`${API_URL}/api/search`, {
            params: { q: 'React' },
            headers: { Authorization: `Bearer ${token}` }
        });

        console.log(`Search successful. Found ${searchRes.data.length} jobs.`);
        if (searchRes.data.length > 0) {
            console.log('First result:', {
                title: searchRes.data[0].jobTitle,
                company: searchRes.data[0].companyName,
                source: searchRes.data[0].source
            });
        }

    } catch (error) {
        console.error('Verification failed:', error.response ? error.response.data : error.message);
    }
};

runVerification();
