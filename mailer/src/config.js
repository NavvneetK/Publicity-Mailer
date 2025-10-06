// This is to create the reusable configuration of mailer
import uMailer from "uncanny-mailer";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from 'url';

dotenv.config();

// Get the current directory (for ESM)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Send email using uncanny-mailer
 * @param {Object} options - Email options
 * @param {string|string[]} options.to - Recipient email(s)
 * @param {string} options.subject - Email subject
 * @param {string} options.htmlPath - Path to HTML template
 * @param {string} options.cssPath - Path to CSS file
 * @param {string} options.attachmentsPath - Path to attachments JSON
 * @param {string} options.from - Sender information
 */
export async function sendEmail({ to, subject, htmlPath, cssPath, attachmentsPath, from }) {
    // Validate required environment variables
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        throw new Error('EMAIL_USER and EMAIL_PASS environment variables are required');
    }

    const mail = {
        options: {
            htmlPath: htmlPath,
            cssPath: cssPath,
            attachmentsPath: attachmentsPath,
            from: from,
            to: to,
            subject: subject,
        },
        config: {
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        },
    };

    try {
        await uMailer(mail);
        console.log(`✅ Email sent successfully to: ${Array.isArray(to) ? to.join(', ') : to}`);
        return true;
    } catch (error) {
        console.error(`❌ Failed to send email to ${Array.isArray(to) ? to.join(', ') : to}:`, error.message);
        throw error;
    }
}

/**
 * Send emails to a batch of recipients with delay
 * @param {string[]} recipients - Array of recipient emails
 * @param {Object} emailConfig - Email configuration
 * @param {number} delayMs - Delay between emails in milliseconds
 */
export async function sendBatchEmails(recipients, emailConfig, delayMs = 1000) {
    const results = {
        successful: [],
        failed: [],
        total: recipients.length
    };

    console.log(`📮 Starting to send ${recipients.length} emails with ${delayMs}ms delay between each...`);

    for (let i = 0; i < recipients.length; i++) {
        const recipient = recipients[i];
        
        try {
            await sendEmail({
                ...emailConfig,
                to: recipient
            });
            results.successful.push(recipient);
            
            // Add delay between emails to avoid rate limiting
            if (i < recipients.length - 1 && delayMs > 0) {
                console.log(`⏳ Waiting ${delayMs}ms before sending next email...`);
                await new Promise(resolve => setTimeout(resolve, delayMs));
            }
        } catch (error) {
            results.failed.push({ email: recipient, error: error.message });
        }
    }

    console.log(`\n📊 Batch Summary:`);
    console.log(`✅ Successful: ${results.successful.length}`);
    console.log(`❌ Failed: ${results.failed.length}`);
    console.log(`📈 Success Rate: ${Math.round((results.successful.length / results.total) * 100)}%`);

    if (results.failed.length > 0) {
        console.log(`\n❌ Failed emails:`);
        results.failed.forEach(({ email, error }) => {
            console.log(`  - ${email}: ${error}`);
        });
    }

    return results;
}

/**
 * Validate email configuration
 * @param {Object} config - Email configuration to validate
 */
export function validateEmailConfig(config) {
    const required = ['htmlPath', 'subject', 'from'];
    const missing = required.filter(key => !config[key]);
    
    if (missing.length > 0) {
        throw new Error(`Missing required email configuration: ${missing.join(', ')}`);
    }

    // Check if files exist
    if (config.htmlPath && !require('fs').existsSync(config.htmlPath)) {
        throw new Error(`HTML template file not found: ${config.htmlPath}`);
    }

    if (config.cssPath && !require('fs').existsSync(config.cssPath)) {
        throw new Error(`CSS file not found: ${config.cssPath}`);
    }

    if (config.attachmentsPath && !require('fs').existsSync(config.attachmentsPath)) {
        throw new Error(`Attachments file not found: ${config.attachmentsPath}`);
    }

    return true;
}
