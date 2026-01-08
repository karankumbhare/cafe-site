import { google } from 'googleapis';

// Configure auth client
const getGoogleSheetsClient = () => {
  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  return google.sheets({ version: 'v4', auth });
};

// Function to append contact form data
export async function appendContactFormData({ name, email, message, phone }) {
  try {
    const sheets = getGoogleSheetsClient();
    const timestamp = new Date().toISOString();
    
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: 'Contact Form!A:E',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [
          [timestamp, name, email, phone || 'N/A', message]
        ],
      },
    });
    
    return {
      success: true,
      data: response.data
    };
  } catch (error) {
    console.error('Error appending contact form data:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

// Function to append newsletter subscription
export async function appendNewsletterData({ email }) {
  try {
    const sheets = getGoogleSheetsClient();
    const timestamp = new Date().toISOString();
    
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: 'Newsletter!A:B',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [
          [timestamp, email]
        ],
      },
    });
    
    return {
      success: true,
      data: response.data
    };
  } catch (error) {
    console.error('Error appending newsletter data:', error);
    return {
      success: false,
      error: error.message
    };
  }
}
