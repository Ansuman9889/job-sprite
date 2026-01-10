const mongoose = require('mongoose');
const models = require('./models');

const MONGODB_URI = 'mongodb+srv://greatassassin98_db_user:ansuman12345@cluster0.3clxjj7.mongodb.net/?appName=Cluster0';

const inspectFullJobs = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const platforms = ['internshala', 'shine'];

        for (const platform of platforms) {
            console.log(`\n--- ${platform.toUpperCase()} FULL SAMPLE ---`);
            const job = await models[platform].findOne({});
            console.log(JSON.stringify(job, null, 2));
        }

        await mongoose.connection.close();
    } catch (error) {
        console.error('Error inspecting jobs:', error);
    }
};

inspectFullJobs();
