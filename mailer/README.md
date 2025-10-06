# Excalibur '25 Mass Mailer - Setup and Usage Guide

## 🚀 Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Environment Variables**
   ```bash
   cp .env.template .env
   # Edit .env file with your Gmail credentials
   ```

3. **Prepare Your Email List**
   - Create a CSV file with emails in the first column
   - Update the path in `index.js` if needed

4. **Run the Mailer**
   ```bash
   # Test run (no emails sent)
   node index.js --dry-run
   
   # Send emails
   node index.js
   ```

## 📧 Gmail App Password Setup

1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Navigate to **Security** → **2-Step Verification** (enable if not already)
3. Go to **Security** → **App passwords**
4. Create a new app password for "Mail"
5. Copy the 16-character password to your `.env` file

## ⚙️ Customization

All customization is done in `index.js`:

### Email Content
- `subject`: Email subject line
- `from`: Sender name and email
- `htmlPath`: Path to HTML template
- `cssPath`: Path to CSS styling
- `attachmentsPath`: Path to attachments JSON

### Mailing Settings
- `batchSize`: Emails per batch (default: 10)
- `delayBetweenEmails`: Delay between emails in ms (default: 2000)
- `delayBetweenBatches`: Delay between batches in ms (default: 5000)
- `maxBatches`: Maximum batches to send (0 = unlimited)
- `dryRun`: Test mode without sending emails

## 🎯 Command Line Options

```bash
node index.js --help              # Show help
node index.js --config            # Show current configuration
node index.js --dry-run           # Test without sending emails
node index.js --batch-size 5      # Set batch size to 5
node index.js --max-batches 3     # Send only 3 batches
```

## 📁 File Structure

```
mailer/
├── index.js                      # Main file - customize here
├── package.json                  # Dependencies
├── .env.template                 # Environment template
├── .env                          # Your environment variables (create this)
├── src/
│   ├── config.js                 # Mailer configuration
│   └── emailLoader.js            # CSV email loader
└── Content/
    ├── excalibur.html            # Email HTML template
    ├── excalibur.css             # Email styling
    ├── attachment_excalibur.json # Attachments configuration
    └── Excalibur'25.2.pdf        # Event guide PDF
```

## 🔧 Troubleshooting

### Common Issues

1. **Authentication Error**
   - Ensure 2-Step Verification is enabled
   - Use App Password, not regular password
   - Check EMAIL_USER and EMAIL_PASS in .env

2. **File Not Found Error**
   - Verify paths in EMAIL_CONFIG
   - Ensure CSV file exists
   - Check attachment file paths

3. **Rate Limiting**
   - Increase delay between emails
   - Reduce batch size
   - Use smaller batches

### Tips for Success

- Start with a small test batch
- Use dry run mode first
- Monitor Gmail's sending limits
- Keep delays reasonable (1-3 seconds between emails)
- Use descriptive subject lines
- Test email rendering in different clients

## 📊 Features

- ✅ Batch processing to avoid rate limits
- ✅ CSV email loading with validation
- ✅ Progress tracking and reporting
- ✅ Dry run mode for testing
- ✅ Rich HTML email templates
- ✅ CSS styling support
- ✅ File attachments
- ✅ Error handling and retry logic
- ✅ Command line interface
- ✅ Customizable delays and batch sizes

## 🛡️ Security Best Practices

- Never commit `.env` file to version control
- Use app passwords, not regular passwords
- Regularly rotate your app passwords
- Keep your email list secure
- Monitor for suspicious activity

## 📄 License

MIT License - Feel free to modify and distribute.

## 🆘 Support

For issues or questions:
1. Check this README
2. Review error messages carefully
3. Test with dry run mode
4. Verify your Gmail app password setup