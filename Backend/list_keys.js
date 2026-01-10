const mongoose = require('mongoose');
const models = require('./models');

const MONGODB_URI = 'mongodb+srv://greatassassin98_db_user:ansuman12345@cluster0.3clxjj7.mongodb.net/?appName=Cluster0';

const listKeys = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const platforms = ['internshala', 'shine'];

        for (const platform of platforms) {
            console.log(`\n--- ${platform.toUpperCase()} ---`);
            const job = await models[platform].findOne({});
            if (job) {
                const obj = job.toObject();
                console.log('Keys:', Object.keys(obj));
                console.log('Job Title:', obj.jobTitle);
                console.log('Company Name:', obj.companyName);
                console.log('Full Object:', JSON.stringify(obj, null, 2));
            } else {
                console.log('No jobs found');
            }
        }

        await mongoose.connection.close();
    } catch (error) {
        console.error('Error listing keys:', error);
    }
};

listKeys();
