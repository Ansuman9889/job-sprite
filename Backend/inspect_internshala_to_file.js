const mongoose = require('mongoose');
const models = require('./models');
const fs = require('fs');

const MONGODB_URI = 'mongodb+srv://greatassassin98_db_user:ansuman12345@cluster0.3clxjj7.mongodb.net/?appName=Cluster0';

const inspectMissingDatesToFile = async () => {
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
        }).limit(5);

        fs.writeFileSync('internshala_missing_dates.json', JSON.stringify(missingDates.map(j => j.toObject()), null, 2));
        console.log('Results written to internshala_missing_dates.json');

        await mongoose.connection.close();
    } catch (error) {
        console.error('Error inspecting Internshala jobs:', error);
    }
};

inspectMissingDatesToFile();
