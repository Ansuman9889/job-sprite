const mongoose = require('mongoose');
const models = require('./models');

const MONGODB_URI = 'mongodb+srv://greatassassin98_db_user:ansuman12345@cluster0.3clxjj7.mongodb.net/?appName=Cluster0';

const checkTimestampFields = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const platforms = ['naukri', 'internshala', 'shine', 'prosple', 'foundit', 'unstop', 'apna', 'instahyre'];

        for (const platform of platforms) {
            console.log(`\n--- ${platform.toUpperCase()} ---`);
            const jobs = await models[platform].find({}).sort({ createdAt: -1 }).limit(3);
            if (jobs.length > 0) {
                jobs.forEach(job => {
                    const obj = job.toObject();
                    console.log(`PostedDate: "${obj.postedDate}", CreatedAt: ${obj.createdAt}, UpdatedAt: ${obj.updatedAt}`);
                });
            } else {
                console.log('No jobs found');
            }
        }

        await mongoose.connection.close();
    } catch (error) {
        console.error('Error checking timestamps:', error);
    }
};

checkTimestampFields();
