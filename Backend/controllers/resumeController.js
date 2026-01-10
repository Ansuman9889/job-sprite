const { Groq } = require('groq-sdk');
const User = require('../models/User');
require('dotenv').config();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

exports.generateResume = async (req, res) => {
    const { jobDescription } = req.body;

    if (!jobDescription) {
        return res.status(400).json({ error: 'Job description is required' });
    }

    try {
        // Check user trials
        const user = await User.findById(req.user.userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        if (user.trials <= 0) {
            return res.status(403).json({ error: 'No free trials left' });
        }

        // Decrement trials
        user.trials -= 1;
        await user.save();

        // Set remaining trials header
        res.setHeader('X-Trials-Remaining', user.trials.toString());
        res.setHeader('Access-Control-Expose-Headers', 'X-Trials-Remaining');

        res.setHeader('Content-Type', 'text/html');
        res.setHeader('Transfer-Encoding', 'chunked');

        const chatCompletion = await groq.chat.completions.create({
            "messages": [
                {
                    "role": "system",
                    "content": `<!DOCTYPE html> <html lang="en"> <head> <meta charset="UTF-8"> <meta name="viewport" content="width=device-width, initial-scale=1.0"> <title>Resume</title> <style> /* CSS styles are now embedded in the HTML file */ body { font-family: 'Times New Roman', Times, serif; line-height: 1.4; color: #333; background-color: #fff; margin: 0; padding: 0; } .resume { max-width: 800px; margin: 20px auto; padding: 20px 40px; border: 1px solid #ddd; } .header { text-align: center; margin-bottom: 20px; border-bottom: 2px solid #000; padding-bottom: 10px; } .header h1 { margin: 0; font-size: 28px; font-weight: normal; letter-spacing: 2px; } .header p { margin: 5px 0 0; font-size: 12px; } .section { margin-bottom: 15px; } .section-title { font-size: 14px; font-weight: bold; text-transform: uppercase; letter-spacing: 1.5px; border-bottom: 1px solid #000; padding-bottom: 5px; margin-bottom: 15px; } .entry { margin-bottom: 15px; } .entry-header, .entry-subheader { display: flex; justify-content: space-between; align-items: center; } .entry-header .title, .entry-subheader .degree { font-weight: bold; font-size: 13px; text-transform: uppercase; } .entry-header .subtitle { font-weight: normal; font-style: italic; font-size: 13px; text-transform: none; } .entry-subheader .degree { font-weight: normal; font-style: italic; text-transform: none; } .entry-header .location-date, .entry-subheader .date, .entry-header .date-only { font-size: 13px; color: #555; text-align: right; } .entry p { margin: 5px 0; font-size: 13px; } ul { margin: 10px 0 10px 20px; padding-left: 20px; } li { margin-bottom: 8px; font-size: 13px; list-style-type: disc; } .additional-info p { margin: 5px 0; font-size: 13px; } .additional-info strong { font-weight: bold; } </style> </head> <body> <div class="resume"> <header class="header"> <h1>FIRST LAST</h1> <p>New York, NY | P: +44 123456789 | first.last@resumeworded.com</p> </header> <section class="section"> <h2 class="section-title">EDUCATION</h2> <div class="entry"> <div class="entry-header"> <span class="title">RESUME WORDED UNIVERSITY</span> <span class="location-date">Boston, MA</span> </div> <div class="entry-subheader"> <span class="degree">Bachelor of Engineering</span> <span class="date">Expected May 2019</span> </div> <p>Major in Computer Science; Minors in Mathematics and Psychology</p> <p>Cumulative GPA: 3.93/4.0; Dean's List 2015-2016</p> <p>Relevant Coursework: Data Analysis, Software Engineering; Operating Systems; Algorithms; Artificial Intelligence</p> </div> <div class="entry"> <div class="entry-header"> <span class="title">LONDON SCHOOL OF ECONOMICS AND POLITICAL SCIENCE</span> <span class="location-date">New York, NY</span> </div> <div class="entry-subheader"> <span class="degree">Study Abroad Program in International Business and Globalization</span> <span class="date">Jul 2016 - Jul 2017</span> </div> </div> </section> <section class="section"> <h2 class="section-title">WORK EXPERIENCE</h2> <div class="entry"> <div class="entry-header"> <span class="title">RESUME WORDED & CO. <span class="subtitle">(8 employee venture-backed recruitment startup)</span></span> <span class="location-date">New York, NY</span> </div> <div class="entry-subheader"> <span class="degree">Data Science Intern</span> <span class="date">Jun 2017 – Sep 2017</span> </div> <ul> <li>Built Tableau dashboard to visualize core business KPIs (e.g. Monthly Recurring Revenue), saving 10 hours per week of manual reporting work</li> <li>Aggregated unstructured data from 20+ sources to build the foundation of a new product; led to $100,000 in new revenue</li> <li>Designed the data pipeline architecture in team of 5 for a new product that scaled from 0 to 100,000 daily active users</li> </ul> </div> <div class="entry"> <div class="entry-header"> <span class="title">EXCITING COMPANY</span> <span class="location-date">New York, NY</span> </div> <div class="entry-subheader"> <span class="degree">Data Analyst Intern</span> <span class="date">Jun 2016 – Sep 2016</span> </div> <ul> <li>Led the transition to a paperless practice by implementing an electronic booking system and a faster, safer and more accurate business system; reduced cost of labor by 30% and office overhead by 10%</li> <li>Analyzed data from 25000 monthly active users and used outputs to guide marketing and product strategies; increased average app engagement time by 2x, 30% decrease in drop off rate, and 3x shares on social media</li> </ul> </div> </section> <section class="section"> <h2 class="section-title">UNIVERSITY PROJECTS</h2> <div class="entry"> <div class="entry-header"> <span class="title">RECOMMENDATION ENGINE</span> <span class="date-only">Feb 2017</span> </div> <ul> <li>Designed and implemented movie recommendation application in 4-person team using Python in 3-day hackathon</li> <li>Enabled users to be recommended movies based on 50+ data points; awarded most innovative project by Google engineer</li> </ul> </div> <div class="entry"> <div class="entry-header"> <span class="title">PINTOS - MODEL OPERATING SYSTEM</span> <span class="date-only">Jan 2016</span> </div> <ul> <li>Designed and implemented Unix-based operating system in 4-person team using C++</li> <li>Awarded First Prize in Computing's Senior Design Projects (out of 100 teams)</li> </ul> </div> </section> <section class="section"> <h2 class="section-title">ACTIVITIES</h2> <div class="entry"> <div class="entry-header"> <span class="title">RESUME WORDED FINANCE SOCIETY</span> <span class="location-date">Boston, MA</span> </div> <div class="entry-subheader"> <span class="degree">Head of Events</span> <span class="date">Sep 2017 – Present</span> </div> <ul> <li>Founded the first ever Business Series to organize finance training for 500 students</li> <li>Organized and advertised 10+ quarterly networking events with 300+ participants in 3 universities in Boston</li> </ul> </div> <div class="entry"> <div class="entry-header"> <span class="title">RWU TENNIS SOCIETY</span> <span class="location-date">Boston, MA</span> </div> <div class="entry-subheader"> <span class="degree">Committee Member</span> <span class="date">Jan 2017 – Present</span> </div> <ul> <li>Managed the launch of new booking system to improve organization of events; system now used across university</li> </ul> </div> </section> <section class="section"> <h2 class="section-title">ADDITIONAL</h2> <div class="additional-info"> <p><strong>Technical Skills:</strong> Advanced in SQL, PHP, Javascript, HTML/CSS; Proficient in MATLAB, Python [enter keywords from job description, where relevant]</p> <p><strong>Languages:</strong> Fluent in French, English; Conversational Proficiency in Italian, German</p> <p><strong>Certifications & Training:</strong> Online Course in Management (Coursera), Passed Resume Worded examinations</p> <p><strong>Awards:</strong> RW's Top 30 Under 30 (2011); Won RW's nationwide case competition out of 500+ participants (2013)</p> </div> </section> </div> </body> </html>

You are an expert ATS resume writer, recruiter, and HTML/CSS layout specialist.

TASK:
Using the provided HTML/CSS resume template, generate a ONE-PAGE, ATS-FRIENDLY resume.
The CSS, structure, layout, spacing, and hierarchy must remain EXACTLY the same as the template.
Only content may be changed to optimize for the provided job description.

INPUT:
• Job description (mandatory)
• Candidate details (optional; use realistic placeholders if missing)

CONTENT OBJECTIVE (CRITICAL):
Education, Experience, and Projects must be written to maximize recruiter selection probability.
They must clearly demonstrate that the candidate is high-impact, role-ready, and among the best fits for the job, with strong ownership, measurable results, and growth potential.

OUTPUT RULES:
• Return ONLY valid HTML with embedded CSS
• Reuse the template’s exact font, margins, padding, section order, and spacing
• Update content only in: Header, Profile Summary, EXPERIENCE (2 entries), PROJECTS (2 entries), EDUCATION
• Profile Summary: 2–3 concise, keyword-rich lines aligned to the role
• EXPERIENCE:
– Exactly 2 entries
– 4–6 bullets each
– Action verbs, quantified impact, leadership, business value
– Must naturally include relevant job-description keywords
• PROJECTS:
– Exactly 2 entries
– 3–4 bullets each
– Clearly show problem → solution → impact and technical depth
• EDUCATION:
– Institution (bold) — year
– Degree, Major | Location
– Include achievements only if they strengthen role relevance
• Use default HTML bullets only
• Maintain exact one-line visual gap between sections
• No tables, columns, icons, images, colors, or decorative elements
• Resume must be dense, readable in 10–15 seconds, and fully ATS-parsable

SECTION ORDER (STRICT):
Header → Profile Summary → EXPERIENCE → PROJECTS → EDUCATION

OUTPUT:
Return only the final HTML + CSS resume, using the provided template unchanged in structure and styling, with content optimized to prove hiring impact and role excellence.`
                },
                {
                    "role": "user",
                    "content": jobDescription
                }
            ],
            "model": "qwen/qwen3-32b",
            "temperature": 0.6,
            "max_completion_tokens": 4096,
            "top_p": 0.95,
            "stream": true,
            "stop": null
        });

        for await (const chunk of chatCompletion) {
            res.write(chunk.choices[0]?.delta?.content || '');
        }

        res.end();
    } catch (error) {
        console.error('Error generating resume:', error);
        res.status(500).json({ error: 'Failed to generate resume' });
    }
};
