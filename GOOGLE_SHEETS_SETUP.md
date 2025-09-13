# Google Sheets Integration Setup Guide

This guide will help Dr. Ansari set up Google Sheets integration to automatically store contact form submissions and newsletter subscriptions.

## Prerequisites
- Google Account
- Access to Google Sheets
- Access to Google Cloud Console

## Step-by-Step Setup

### 1. Create Google Sheets

1. Go to [Google Sheets](https://sheets.google.com)
2. Create two new spreadsheets:

#### Contact Form Spreadsheet
- Name: `Riyu Nutrition - Contact Form Submissions`
- Add headers in row 1: `Timestamp`, `Name`, `Email`, `Phone`, `Subject`, `Message`
- Copy the Sheet ID from the URL (the long string between `/d/` and `/edit`)

#### Newsletter Spreadsheet
- Name: `Riyu Nutrition - Newsletter Subscriptions`
- Add headers in row 1: `Timestamp`, `Email`, `Source`
- Copy the Sheet ID from the URL

### 2. Set Up Google Sheets API

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select an existing one
3. Enable the Google Sheets API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Click "Enable"
4. Create credentials:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy the API Key
   - (Optional) Restrict the API key to Google Sheets API for security

### 3. Configure Sheet Permissions

1. For each spreadsheet:
   - Click "Share" button
   - Set permissions to "Anyone with the link can edit" (temporarily for setup)
   - Copy the shareable link

### 4. Add Environment Variables

Create a `.env.local` file in the project root with:

```env
NEXT_PUBLIC_GOOGLE_SHEETS_CONTACT_ID=your_contact_sheet_id_here
NEXT_PUBLIC_GOOGLE_SHEETS_NEWSLETTER_ID=your_newsletter_sheet_id_here
NEXT_PUBLIC_GOOGLE_SHEETS_API_KEY=your_api_key_here
```

### 5. Test the Integration

1. Restart your development server
2. Submit a contact form
3. Subscribe to the newsletter
4. Check your Google Sheets to see if data appears

### 6. Secure Your Sheets (Recommended)

Once testing is complete:

1. Change sheet permissions to "Restricted" and add specific email addresses
2. Or use a service account for more secure access
3. Consider setting up automated backups

## Troubleshooting

### Common Issues

1. **"API key not valid"**: Check that the API key is correct and Google Sheets API is enabled
2. **"Sheet not found"**: Verify the Sheet IDs are correct
3. **"Permission denied"**: Check sheet sharing permissions
4. **Data not appearing**: Check browser console for error messages

### Fallback System

If Google Sheets integration fails, the system automatically falls back to storing data in the browser's localStorage. This ensures the website continues to function even without proper Google Sheets setup.

## Data Structure

### Contact Form Data
- Timestamp: When the form was submitted
- Name: Full name from contact form
- Email: Email address
- Phone: Phone number
- Subject: Subject line
- Message: Contact message

### Newsletter Data
- Timestamp: When the subscription was made
- Email: Subscriber's email address
- Source: Where the subscription came from (e.g., "website_newsletter")

## Security Notes

- The current setup uses public API keys for simplicity
- For production, consider using a backend service to handle Google Sheets integration
- Regularly review and rotate API keys
- Monitor API usage in Google Cloud Console

## Support

If you encounter any issues during setup, please contact the development team for assistance.
