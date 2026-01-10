const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    jobTitle: { type: String, required: true },
    companyName: { type: String, required: true },
    location: { type: String, required: true },
    jobLink: { type: String },
    companyLogo: { type: String },
    experience: { type: String },
    salary: { type: String },
    postedDate: { type: String },
    skills: [String],
    source: { type: String, required: true },
    lastUpdated: { type: Date, default: Date.now }
}, { timestamps: true });

// Compound index for deduplication
jobSchema.index({ jobTitle: 1, companyName: 1, location: 1 }, { unique: true });

module.exports = mongoose.model('Job', jobSchema);
