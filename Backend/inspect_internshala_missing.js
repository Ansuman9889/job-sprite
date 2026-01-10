const mongoose = require('mongoose');
const models = require('./models');

const MONGODB_URI = 'mongodb+srv://greatassassin98_db_user:ansuman12345@cluster0.3clxjj7.mongodb.net/?appName=Cluster0';

const inspectMissingDates = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const platform = 'internshala';

        const missingDates = await models[platform].find({
            $or: [
                { postedDate: "" },
                { postedDate: { $exists: false } },
                { postedDate: null }
            ]
        }).limit(3);

        console.log(`\n--- FULL OBJECTS FOR MISSING DATES ---`);
        missingDates.forEach(job => {
            console.log(JSON.stringify(job.toObject(), null, 2));
        });

        await mongoose.connection.close();
    } catch (error) {
        console.error('Error inspecting Internshala jobs:', error);
    }
};

inspectMissingDates();
