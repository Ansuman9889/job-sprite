const mongoose = require('mongoose');
const models = require('./models');

const MONGODB_URI = 'mongodb+srv://greatassassin98_db_user:ansuman12345@cluster0.3clxjj7.mongodb.net/?appName=Cluster0';

const checkInternshalaDates = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const platform = 'internshala';
        console.log(`\n--- ${platform.toUpperCase()} DATE CHECK ---`);

        // Find jobs with empty or missing postedDate
        const missingDates = await models[platform].find({
            $or: [
                { postedDate: "" },
                { postedDate: { $exists: false } },
                { postedDate: null }
            ]
        }).limit(10);

        console.log(`Found ${missingDates.length} samples with missing/empty postedDate`);
        missingDates.forEach(job => {
            console.log(`ID: ${job._id}, Link: ${job.jobLink}, Raw postedDate: "${job.postedDate}"`);
        });

        // Find jobs WITH postedDate to see format
        const withDates = await models[platform].find({
            postedDate: { $ne: "", $exists: true, $ne: null }
        }).limit(5);

        console.log(`\nSamples WITH postedDate:`);
        withDates.forEach(job => {
            console.log(`ID: ${job._id}, postedDate: "${job.postedDate}"`);
        });

        await mongoose.connection.close();
    } catch (error) {
        console.error('Error checking Internshala dates:', error);
    }
};

checkInternshalaDates();
