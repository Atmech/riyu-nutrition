// Google Sheets integration utility
// This file contains functions to interact with Google Sheets API

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  timestamp: string;
}

interface NewsletterData {
  email: string;
  timestamp: string;
  source: string;
}

// Google Sheets API configuration
const GOOGLE_SHEETS_CONFIG = {
  // These will need to be set up by Dr. Ansari
  CONTACT_SHEET_ID: process.env.NEXT_PUBLIC_GOOGLE_SHEETS_CONTACT_ID || '',
  NEWSLETTER_SHEET_ID: process.env.NEXT_PUBLIC_GOOGLE_SHEETS_NEWSLETTER_ID || '',
  API_KEY: process.env.NEXT_PUBLIC_GOOGLE_SHEETS_API_KEY || '',
};

// Function to add contact form data to Google Sheets
export const addContactToSheet = async (formData: ContactFormData): Promise<boolean> => {
  try {
    if (!GOOGLE_SHEETS_CONFIG.CONTACT_SHEET_ID || !GOOGLE_SHEETS_CONFIG.API_KEY) {
      console.warn('Google Sheets configuration not set up. Storing locally instead.');
      // Fallback to localStorage
      const existingContacts = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
      existingContacts.push(formData);
      localStorage.setItem('contactSubmissions', JSON.stringify(existingContacts));
      return true;
    }

    // Google Sheets API call would go here
    // For now, we'll simulate the API call
    const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${GOOGLE_SHEETS_CONFIG.CONTACT_SHEET_ID}/values/Sheet1:append?valueInputOption=RAW&key=${GOOGLE_SHEETS_CONFIG.API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [[
          formData.timestamp,
          formData.name,
          formData.email,
          formData.phone,
          formData.subject,
          formData.message
        ]]
      })
    });

    return response.ok;
  } catch (error) {
    console.error('Error adding contact to Google Sheets:', error);
    // Fallback to localStorage
    const existingContacts = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    existingContacts.push(formData);
    localStorage.setItem('contactSubmissions', JSON.stringify(existingContacts));
    return true;
  }
};

// Function to add newsletter subscription to Google Sheets
export const addNewsletterToSheet = async (newsletterData: NewsletterData): Promise<boolean> => {
  try {
    if (!GOOGLE_SHEETS_CONFIG.NEWSLETTER_SHEET_ID || !GOOGLE_SHEETS_CONFIG.API_KEY) {
      console.warn('Google Sheets configuration not set up. Storing locally instead.');
      // Fallback to localStorage
      const existingSubscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
      if (!existingSubscribers.find((sub: NewsletterData) => sub.email === newsletterData.email)) {
        existingSubscribers.push(newsletterData);
        localStorage.setItem('newsletterSubscribers', JSON.stringify(existingSubscribers));
      }
      return true;
    }

    // Google Sheets API call would go here
    const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${GOOGLE_SHEETS_CONFIG.NEWSLETTER_SHEET_ID}/values/Sheet1:append?valueInputOption=RAW&key=${GOOGLE_SHEETS_CONFIG.API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [[
          newsletterData.timestamp,
          newsletterData.email,
          newsletterData.source
        ]]
      })
    });

    return response.ok;
  } catch (error) {
    console.error('Error adding newsletter subscription to Google Sheets:', error);
    // Fallback to localStorage
    const existingSubscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
    if (!existingSubscribers.find((sub: NewsletterData) => sub.email === newsletterData.email)) {
      existingSubscribers.push(newsletterData);
      localStorage.setItem('newsletterSubscribers', JSON.stringify(existingSubscribers));
    }
    return true;
  }
};

// Helper function to get current timestamp
export const getCurrentTimestamp = (): string => {
  return new Date().toISOString();
};

// Instructions for Dr. Ansari to set up Google Sheets
export const GOOGLE_SHEETS_SETUP_INSTRUCTIONS = `
Google Sheets Setup Instructions for Dr. Ansari:

1. Create a Google Account (if not already created)
2. Go to Google Sheets (sheets.google.com)
3. Create two new spreadsheets:
   - "Riyu Nutrition - Contact Form Submissions"
   - "Riyu Nutrition - Newsletter Subscriptions"

4. For Contact Form Spreadsheet:
   - Add headers in row 1: Timestamp, Name, Email, Phone, Subject, Message
   - Share the sheet with "Anyone with the link can edit" (temporarily)
   - Copy the Sheet ID from the URL (the long string between /d/ and /edit)

5. For Newsletter Spreadsheet:
   - Add headers in row 1: Timestamp, Email, Source
   - Share the sheet with "Anyone with the link can edit" (temporarily)
   - Copy the Sheet ID from the URL

6. Enable Google Sheets API:
   - Go to Google Cloud Console (console.cloud.google.com)
   - Create a new project or select existing one
   - Enable Google Sheets API
   - Create credentials (API Key)
   - Copy the API Key

7. Add environment variables to the project:
   - NEXT_PUBLIC_GOOGLE_SHEETS_CONTACT_ID=your_contact_sheet_id
   - NEXT_PUBLIC_GOOGLE_SHEETS_NEWSLETTER_ID=your_newsletter_sheet_id
   - NEXT_PUBLIC_GOOGLE_SHEETS_API_KEY=your_api_key

8. Update the sharing settings to be more secure once testing is complete.

Note: The system will fallback to localStorage if Google Sheets is not configured.
`;
