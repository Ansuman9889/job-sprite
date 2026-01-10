const mongoose = require('mongoose');
const models = require('./models');

const MONGODB_URI = 'mongodb+srv://greatassassin98_db_user:ansuman12345@cluster0.3clxjj7.mongodb.net/?appName=Cluster0';

const checkDateFormats = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const platforms = ['naukri', 'internshala', 'shine', 'prosple', 'foundit', 'unstop', 'apna', 'instahyre'];

        for (const platform of platforms) {
            console.log(`\n--- ${platform.toUpperCase()} ---`);
            const jobs = await models[platform].find({ postedDate: { $exists: true, $ne: null } }).limit(5);
            if (jobs.length > 0) {
                jobs.forEach(job => console.log(`Date: "${job.postedDate}"`));
            } else {
                console.log('No jobs with postedDate found');
            }
        }

        await mongoose.connection.close();
    } catch (error) {
        console.error('Error checking date formats:', error);
    }
};

checkDateFormats();
