// This file provides a way of loading emails from CSV in batches to avoid memory issues
import fs from 'fs';
import { createReadStream } from 'fs';
import { createInterface } from 'readline';

class EmailBatchLoader {
    constructor(csvPath, batchSize = 10) {
        this.csvPath = csvPath;
        this.batchSize = batchSize;
        this.currentIndex = 0;
        this.emails = [];
        this.totalEmails = 0;
        this.isLoaded = false;
    }

    /**
     * Load all emails from CSV file
     */
    async loadEmails() {
        if (this.isLoaded) return;

        try {
            const fileStream = createReadStream(this.csvPath);
            const rl = createInterface({
                input: fileStream,
                crlfDelay: Infinity
            });

            let isFirstLine = true;
            for await (const line of rl) {
                // Skip header line
                if (isFirstLine) {
                    isFirstLine = false;
                    continue;
                }

                const trimmedLine = line.trim();
                if (trimmedLine) {
                    // Assuming email is in the first column
                    const email = trimmedLine.split(',')[0].trim().replace(/"/g, '');
                    if (this.isValidEmail(email)) {
                        this.emails.push(email);
                    }
                }
            }

            this.totalEmails = this.emails.length;
            this.isLoaded = true;
            console.log(`✅ Loaded ${this.totalEmails} emails from CSV`);
        } catch (error) {
            throw new Error(`Failed to load emails from CSV: ${error.message}`);
        }
    }

    /**
     * Get the next batch of emails
     * @returns {string[]} Array of email addresses for the current batch
     */
    getNextBatch() {
        if (!this.isLoaded) {
            throw new Error('Emails not loaded. Call loadEmails() first.');
        }

        if (this.currentIndex >= this.totalEmails) {
            return []; // No more emails
        }

        const endIndex = Math.min(this.currentIndex + this.batchSize, this.totalEmails);
        const batch = this.emails.slice(this.currentIndex, endIndex);
        
        console.log(`📧 Getting batch ${Math.floor(this.currentIndex / this.batchSize) + 1}: emails ${this.currentIndex + 1}-${endIndex} of ${this.totalEmails}`);
        
        this.currentIndex = endIndex;
        return batch;
    }

    /**
     * Check if there are more emails to process
     * @returns {boolean}
     */
    hasMoreEmails() {
        return this.currentIndex < this.totalEmails;
    }

    /**
     * Reset the loader to start from beginning
     */
    reset() {
        this.currentIndex = 0;
    }

    /**
     * Get total number of emails loaded
     * @returns {number}
     */
    getTotalCount() {
        return this.totalEmails;
    }

    /**
     * Get current progress
     * @returns {object}
     */
    getProgress() {
        return {
            processed: this.currentIndex,
            total: this.totalEmails,
            remaining: this.totalEmails - this.currentIndex,
            percentComplete: Math.round((this.currentIndex / this.totalEmails) * 100)
        };
    }

    /**
     * Validate email format
     * @param {string} email 
     * @returns {boolean}
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

export default EmailBatchLoader;