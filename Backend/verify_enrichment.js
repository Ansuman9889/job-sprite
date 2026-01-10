const axios = require('axios');

const API_URL = 'http://localhost:5000';

const verifyEnrichment = async () => {
    try {
        // 1. Login to get token
        console.log('Logging in...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: 'debug_user_123@example.com',
            password: 'Password123!'
        });
        const token = loginRes.data.token;
        console.log('Login successful.');

        const config = {
            headers: { Authorization: `Bearer ${token}` }
        };

        // 2. Check Internshala
        console.log('\nChecking Internshala enrichment...');
        const internshalaRes = await axios.get(`${API_URL}/api/internshala`, config);
        const internshalaJob = internshalaRes.data[0];
        console.log('Internshala Sample:', {
            title: internshalaJob.jobTitle,
            company: internshalaJob.companyName,
            link: internshalaJob.jobLink
        });

        // 3. Check Shine
        console.log('\nChecking Shine enrichment...');
        const shineRes = await axios.get(`${API_URL}/api/shine`, config);
        const shineJob = shineRes.data[0];
        console.log('Shine Sample:', {
            title: shineJob.jobTitle,
            company: shineJob.companyName,
            link: shineJob.jobLink
        });

        if (internshalaJob.jobTitle && shineJob.jobTitle) {
            console.log('\nSUCCESS: Data enrichment is working!');
        } else {
            console.log('\nFAILURE: Data enrichment failed.');
        }

    } catch (error) {
        console.error('Verification failed:', error.response ? error.response.data : error.message);
    }
};

verifyEnrichment();
