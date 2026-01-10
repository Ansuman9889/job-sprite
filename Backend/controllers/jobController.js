const models = require('../models');

const platforms = ['naukri', 'internshala', 'shine', 'prosple', 'foundit', 'unstop', 'apna', 'instahyre'];

const enrichJobData = (job) => {
    const jobObj = job.toObject ? job.toObject() : { ...job };

    // Fallback for missing jobTitle or companyName
    if (!jobObj.jobTitle || !jobObj.companyName) {
        const link = jobObj.jobLink || '';

        if (jobObj.source === 'internshala') {
            // Format: .../internship/detail/title-at-company12345
            const match = link.match(/\/internship\/detail\/(.+)-at-(.+?)([0-9]+)$/i);
            if (match) {
                if (!jobObj.jobTitle) jobObj.jobTitle = match[1].split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
                if (!jobObj.companyName) jobObj.companyName = match[2].charAt(0).toUpperCase() + match[2].slice(1);
            }
        } else if (jobObj.source === 'shine') {
            // Format: .../jobs/title/company/id
            const match = link.match(/\/jobs\/([^\/]+)\/([^\/]+)\/([0-9]+)/i);
            if (match) {
                if (!jobObj.jobTitle) jobObj.jobTitle = match[1].split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
                if (!jobObj.companyName) jobObj.companyName = match[2].charAt(0).toUpperCase() + match[2].slice(1);
            }
        }
    }

    // Ensure source is always set
    if (!jobObj.source) {
        if (jobObj.jobLink?.includes('internshala.com')) jobObj.source = 'internshala';
        else if (jobObj.jobLink?.includes('shine.com')) jobObj.source = 'shine';
    }

    return jobObj;
};

exports.getJobs = async (req, res) => {
    const { platform } = req.params;

    if (!platforms.includes(platform)) {
        return res.status(400).json({ error: 'Invalid platform' });
    }

    try {
        const jobs = await models[platform].find({});
        const enrichedJobs = jobs.map(enrichJobData);
        res.json(enrichedJobs);
    } catch (error) {
        console.error(`Error fetching ${platform} jobs:`, error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.searchAllJobs = async (req, res) => {
    const { q } = req.query;
    if (!q) {
        return res.status(400).json({ error: 'Search query is required' });
    }

    try {
        const searchPromises = platforms.map(async (platform) => {
            const Model = models[platform];
            // Case-insensitive regex search on title, company, and skills
            const regex = new RegExp(q, 'i');
            const jobs = await Model.find({
                $or: [
                    { jobTitle: regex },
                    { companyName: regex },
                    { skills: { $in: [regex] } }
                ]
            }).limit(20); // Limit per platform to avoid huge payloads
            return jobs;
        });

        const results = await Promise.all(searchPromises);
        const allJobs = results.flat().map(enrichJobData);

        // Sort by date (newest first) if available, otherwise random/default
        allJobs.sort((a, b) => {
            const dateA = new Date(a.postedDate || 0);
            const dateB = new Date(b.postedDate || 0);
            return dateB - dateA;
        });

        res.json(allJobs);
    } catch (error) {
        console.error('Error searching jobs:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
