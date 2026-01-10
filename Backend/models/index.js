const mongoose = require('mongoose');

const createJobSchema = (platform) => {
    const schema = new mongoose.Schema({
        jobTitle: { type: String, required: true },
        companyName: { type: String, required: true },
        location: { type: String, required: true },
        jobLink: { type: String, unique: true, sparse: true }, // sparse allows null values if any
        companyLogo: { type: String },
        experience: { type: String },
        salary: { type: String },
        postedDate: { type: String },
        skills: [String],
        source: { type: String, default: platform },
        lastUpdated: { type: Date, default: Date.now },
        // Platform specific fields can be added here if needed
        platformData: { type: mongoose.Schema.Types.Mixed }
    }, { timestamps: true });

    // Removed compound index to allow same title/company/location but different URLs

    return schema;
};

const platforms = ['naukri', 'internshala', 'shine', 'prosple', 'foundit', 'unstop', 'apna', 'instahyre'];
const models = {};

platforms.forEach(platform => {
    const modelName = platform.charAt(0).toUpperCase() + platform.slice(1) + 'Job';
    models[platform] = mongoose.model(modelName, createJobSchema(platform));
});

module.exports = models;
