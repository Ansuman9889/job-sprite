const mongoose = require('mongoose');
const models = require('./models');

const MONGODB_URI = 'mongodb+srv://greatassassin98_db_user:ansuman12345@cluster0.3clxjj7.mongodb.net/?appName=Cluster0';

const detailedInspect = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const platforms = ['internshala', 'shine'];

        for (const platform of platforms) {
            console.log(`\n--- ${platform.toUpperCase()} DETAILED ---`);
            const job = await models[platform].findOne({});
            if (job) {
                const obj = job.toObject();
                for (const key in obj) {
                    console.log(`${key}: ${JSON.stringify(obj[key])}`);
                }
            } else {
                console.log('No jobs found');
            }
        }

        await mongoose.connection.close();
    } catch (error) {
        console.error('Error in detailed inspection:', error);
    }
};

detailedInspect();
