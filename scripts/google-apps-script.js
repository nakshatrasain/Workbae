/**
 * Workbae → Google Sheets lead receiver (Google Apps Script web app).
 *
 * Setup (≈5 minutes, see README → "Connect Google Sheets"):
 * 1. Create a Google Sheet called "Workbae Leads".
 * 2. Extensions → Apps Script. Delete the sample code, paste this whole file, Save.
 * 3. (Optional) set SECRET below to a random string and put the same value in
 *    Vercel as LEADS_WEBHOOK_SECRET.
 * 4. Deploy → New deployment → type "Web app"
 *      Execute as: Me      Who has access: Anyone
 *    Authorise when asked. Copy the Web app URL (ends in /exec).
 * 5. In Vercel → Project → Settings → Environment Variables:
 *      LEADS_WEBHOOK_URL = <that URL>
 *    Redeploy.
 * When you edit this script later: Deploy → Manage deployments → Edit → Version: New version
 * (the URL stays the same).
 */

var SECRET = ""; // optional shared secret; must match LEADS_WEBHOOK_SECRET
var SHEET_NAME = "Leads";

var COLUMNS = [
  "timestamp", "name", "phone", "interest", "teamSize", "start", "company", "email", "visitDate",
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "ref",
  "pageUrl", "referrer", "device", "clientTimestamp", "userAgent",
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (SECRET && data.secret !== SECRET) return json_({ ok: false, error: "unauthorised" });

    var sheet = getSheet_();
    var row = COLUMNS.map(function (key) {
      var v = data[key] == null ? "" : String(data[key]);
      // stop spreadsheets from interpreting user input as formulas
      if (/^[=+\-@]/.test(v) && key !== "phone") v = "'" + v;
      return v;
    });
    // keep the +91 phone as text, not a number
    row[COLUMNS.indexOf("phone")] = "'" + (data.phone || "");
    sheet.appendRow(row);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json_({ ok: true, service: "workbae-leads" });
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold");
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
