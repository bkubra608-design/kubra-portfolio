/**
 * Google Apps Script for Kubra Batool Portfolio
 * Dispatches contact submissions directly into a Google Sheet
 * 
 * Setup Instructions:
 * 1. Open Google Sheets and create a new sheet named "Portfolio Leads"
 * 2. Set Row 1 headers: Timestamp | Name | Email | Subject | Message | IP
 * 3. Go to Extensions > Apps Script
 * 4. Paste this code and save
 * 5. Deploy > New deployment > Select type: Web app
 *    - Description: Portfolio Contact Webhook
 *    - Execute as: Me (your Google account)
 *    - Who has access: Anyone
 * 6. Copy the generated Web App URL and paste it into server/.env as GOOGLE_SCRIPT_WEBHOOK_URL
 */


function doPost(e) {
  var lock = LockService.getScriptLock();
  var locked = false;

  try {
    lock.waitLock(10000);
    locked = true;

    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = spreadsheet.getSheetByName('contact data');

    if (!sheet) {
      throw new Error('Sheet1 tab not found.');
    }

    var data = JSON.parse(e.postData.contents);

    var timestamp = new Date();

    sheet.appendRow([
      timestamp,
      data.name || '',
      data.email || '',
      data.subject || '',
      data.message || '',
      data.ip || 'unknown'
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({
        result: 'success',
        row: sheet.getLastRow()
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        result: 'error',
        error: err.message
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } finally {
    if (locked) {
      lock.releaseLock();
    }
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'active',
      message: 'Kubra Batool Contact API is running.'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

