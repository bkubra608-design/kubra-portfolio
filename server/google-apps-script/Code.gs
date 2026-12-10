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
  lock.tryLock(10000);

  try {
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = doc.getActiveSheet();

    var data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      data = e.parameter;
    }

    var timestamp = new Date();
    var name = data.name || '';
    var email = data.email || '';
    var subject = data.subject || '';
    var message = data.message || '';
    var ip = data.ip || 'unknown';

    sheet.appendRow([timestamp, name, email, subject, message, ip]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success', row: sheet.getLastRow() }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'active', message: 'Kubra Batool Contact Webhook is running.' }))
    .setMimeType(ContentService.MimeType.JSON);
}
