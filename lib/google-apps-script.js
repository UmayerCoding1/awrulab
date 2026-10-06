/**
 * Google Apps Script Code
 *
 * To set up Google Sheets integration:
 *
 * 1. Create a Google Sheet with columns: name, email, company, status, date
 * 2. Go to Extensions > Apps Script
 * 3. Paste the code below
 * 4. Click Deploy > New Deployment
 * 5. Select "Web app"
 * 6. Set "Execute as" to "Me" and "Who has access" to "Anyone"
 * 7. Copy the Web App URL
 * 8. Add it to your .env file as: GOOGLE_SHEETS_WEB_APP_URL=your_url_here
 */

function doPost(e) {
    try {
        const data = JSON.parse(e.postData.contents)
        const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet()
        const timestamp = new Date().toISOString().split('T')[0]

        sheet.appendRow([
            data.name || '',
            data.email || '',
            data.company || '',
            data.status || 'Pending',
            timestamp,
        ])

        return ContentService.createTextOutput(
            JSON.stringify({ result: 'success', message: 'Row added' })
        ).setMimeType(ContentService.MimeType.JSON)
    } catch (error) {
        return ContentService.createTextOutput(
            JSON.stringify({ result: 'error', message: error.toString() })
        ).setMimeType(ContentService.MimeType.JSON)
    }
}

function doGet() {
    return ContentService.createTextOutput('Email Verification API is running')
}
