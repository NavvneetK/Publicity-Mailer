// Excalibur '25 Mass Mailer - Personalized Edition
// Sends personalized Round 1 Shortlist emails using uncanny-mailer
import juice from "juice";
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
import csv from 'csv-parser';
import dotenv from 'dotenv';
import { sendEmail, validateEmailConfig } from './src/config.js';

dotenv.config();

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ============================================
// 🎯 USER CUSTOMIZATION SECTION
// ============================================

const EMAIL_CONFIG = {
    subject: "🎉 Excalibur '25 - Round 1 Shortlisting Announcement!",
    from: '"Excalibur \'25 Organizing Committee" <technobyte@nitkkr.ac.in>',
    htmlPath: path.resolve(__dirname, "Content/excalibur.html"),
    cssPath: path.resolve(__dirname, "Content/excalibur.css"),
    csvPath: path.resolve(__dirname, "../RollSheets/emails.csv"),
    cc: "12212070@nitkkr.ac.in", // ✅ CC Email here
};

const MAILING_SETTINGS = {
    delayBetweenEmails: 500, // 0.5 sec delay between individual emails
    dryRun: false,            // Set true to test without actually sending
};

// ============================================
// 🚀 MAIN EXECUTION FUNCTION
// ============================================

async function main() {
    console.log("🎯 Excalibur '25 Round 1 Shortlist Mailer");
    console.log("==========================================\n");

    try {
        validateEmailConfig(EMAIL_CONFIG);
        console.log("✅ Email configuration validated\n");

        // Load base HTML template
        // const baseHTML = fs.readFileSync(EMAIL_CONFIG.htmlPath, "utf-8");


const baseHTML = fs.readFileSync(EMAIL_CONFIG.htmlPath, "utf-8");
const css = fs.readFileSync(EMAIL_CONFIG.cssPath, "utf-8");

// Inline the CSS into the HTML
const inlinedHTML = juice.inlineContent(baseHTML, css);

        // Load CSV data
        const participants = await loadCSV(EMAIL_CONFIG.csvPath);
        console.log(`📋 Loaded ${participants.length} participants from CSV\n`);

        let sentCount = 0;
        let failCount = 0;

        for (const p of participants) {
            const {
                email,
                team_name,
                team_leader,
                mentor_name,
                mentor_contact,
                mentor_email,
            } = p;

            // Skip invalid rows
            if (!email) continue;

            // Personalize HTML
            const personalizedHTML = inlinedHTML
                .replace(/{TEAM_NAME}/g, team_name || "Your Team")
                .replace(/{TEAM_LEADER_NAME}/g, team_leader || "Team Leader")
                .replace(/{MENTOR_NAME}/g, mentor_name || "Mentor")
                .replace(/{MENTOR_CONTACT}/g, mentor_contact || "Contact")
                .replace(/{MENTOR_EMAIL}/g, mentor_email || "#");

            if (MAILING_SETTINGS.dryRun) {
                console.log(`🧪 [DRY RUN] Would send to: ${email}`);
                continue;
            }

            try {
                await sendEmail({
                    to: email,
                    subject: EMAIL_CONFIG.subject,
                    html: personalizedHTML, // ✅ use the personalized string
                    cssPath: EMAIL_CONFIG.cssPath,
                    from: EMAIL_CONFIG.from,
                    cc: EMAIL_CONFIG.cc,
                });


                sentCount++;
                console.log(`✅ Sent to ${team_leader} (${team_name}) <${email}>`);
            } catch (err) {
                failCount++;
                console.error(`❌ Failed to send to ${email}: ${err.message}`);
            }

            // Delay between sends to prevent Gmail throttling
            if (MAILING_SETTINGS.delayBetweenEmails > 0) {
                await new Promise(r => setTimeout(r, MAILING_SETTINGS.delayBetweenEmails));
            }
        }

        console.log("\n📊 Summary:");
        console.log("==========================================");
        console.log(`✅ Sent Successfully: ${sentCount}`);
        console.log(`❌ Failed: ${failCount}`);
        console.log(`📧 Total Processed: ${sentCount + failCount}`);
        console.log("==========================================");
        console.log("🎉 Excalibur '25 Mailer Completed Successfully!");
    } catch (error) {
        console.error("💥 Error in main execution:", error.message);
        console.error(error.stack);
    }
}

// ============================================
// 📦 CSV LOADER FUNCTION
// ============================================

function loadCSV(csvPath) {
    return new Promise((resolve, reject) => {
        const results = [];
        fs.createReadStream(csvPath)
            .pipe(csv())
            .on("data", (data) => results.push(data))
            .on("end", () => resolve(results))
            .on("error", reject);
    });
}

// ============================================
// 🏁 EXECUTE SCRIPT
// ============================================

main();
