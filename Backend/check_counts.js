const mongoose = require('mongoose');
const models = require('./models');

const MONGODB_URI = 'mongodb+srv://greatassassin98_db_user:ansuman12345@cluster0.3clxjj7.mongodb.net/?appName=Cluster0';

const checkCounts = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const platforms = ['naukri', 'internshala', 'shine', 'prosple', 'foundit', 'unstop', 'apna', 'instahyre'];

        for (const platform of platforms) {
            const count = await models[platform].countDocuments({});
            console.log(`${platform}: ${count} jobs`);
        }

        await mongoose.connection.close();
    } catch (error) {
        console.error('Error checking counts:', error);
    }
};

checkCounts();
