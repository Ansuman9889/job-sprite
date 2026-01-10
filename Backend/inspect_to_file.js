const mongoose = require('mongoose');
const models = require('./models');
const fs = require('fs');

const MONGODB_URI = 'mongodb+srv://greatassassin98_db_user:ansuman12345@cluster0.3clxjj7.mongodb.net/?appName=Cluster0';

const detailedInspectToFile = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const platforms = ['internshala', 'shine'];
        let output = '';

        for (const platform of platforms) {
            output += `\n--- ${platform.toUpperCase()} DETAILED ---\n`;
            const job = await models[platform].findOne({});
            if (job) {
                output += JSON.stringify(job.toObject(), null, 2) + '\n';
            } else {
                output += 'No jobs found\n';
            }
        }

        fs.writeFileSync('inspection_results.json', output);
        console.log('Results written to inspection_results.json');

        await mongoose.connection.close();
    } catch (error) {
        console.error('Error in detailed inspection:', error);
    }
};

detailedInspectToFile();
