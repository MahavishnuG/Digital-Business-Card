/**
 * Mahavishnu G – Digital Card tracker
 * Paste into Extensions > Apps Script of your tracking Google Sheet.
 */
var SHEET_NAME = "Log";
var LEADS_SHEET = "Leads";
var NOTIFY_EMAIL = "gmahavishnu9944@gmail.com";   // new lead alert goes here ("" to turn off)

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_NAME) || setup_();
    var d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var ua = String(d.ua || "");
    var device = /iPhone|iPad/i.test(ua) ? "iPhone" : /Android/i.test(ua) ? "Android" : /Windows|Macintosh|Linux/i.test(ua) ? "Desktop" : "Other";
    if (d.type === "lead") { saveLead_(ss, d, device); return ContentService.createTextOutput("ok"); }
    sh.appendRow([
      new Date(),
      String(d.page || "personal").slice(0, 30),
      String(d.action || "").slice(0, 30),
      String(d.src || "").slice(0, 20),
      device,
      String(d.lang || "").slice(0, 10),
      ua.slice(0, 180)
    ]);
  } catch (err) {}
  return ContentService.createTextOutput("ok");
}

function clean_(v, n) {
  v = String(v || "").slice(0, n);
  return /^[=+\-@]/.test(v) ? "'" + v : v;   // stop formula injection
}

function saveLead_(ss, d, device) {
  var sh = ss.getSheetByName(LEADS_SHEET) || setup_() && ss.getSheetByName(LEADS_SHEET);
  var row = [new Date(), clean_(d.name, 60), clean_(d.phone, 16), clean_(d.email, 80), clean_(d.company, 80),
             clean_(d.interest, 30), clean_(d.pref, 15), clean_(d.city, 40), clean_(d.note, 200),
             clean_(d.src, 20), d.consent === "yes" ? "Yes" : "No", device, clean_(d.page, 30)];
  sh.appendRow(row);
  ss.getSheetByName(SHEET_NAME).appendRow([new Date(), row[12], "lead", row[9], device, "", ""]);
  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(NOTIFY_EMAIL, "New contact from your digital card: " + row[1],
      "Name: " + row[1] + "\nPhone: " + row[2] + "\nEmail: " + row[3] + "\nCompany/Role: " + row[4] +
      "\nInterested in: " + row[5] + "\nPreferred contact: " + row[6] + "\nCity: " + row[7] +
      "\nNote: " + row[8] + "\nSource: " + row[9] + "\nDevice: " + device +
      "\n\nWhatsApp: https://wa.me/" + String(row[2]).replace(/[^0-9]/g, "").replace(/^(\d{10})$/, "91$1"));
  }
}

function doGet() {
  return ContentService.createTextOutput("Digital card tracker is running");
}

/** Run once from the editor to create the sheets. */
function setup_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  sh.getRange(1, 1, 1, 7).setValues([["Time", "Page", "Action", "Source", "Device", "Language", "User agent"]])
    .setFontWeight("bold").setBackground("#0a0a0a").setFontColor("#d4af37");
  sh.setFrozenRows(1);

  var ld = ss.getSheetByName(LEADS_SHEET) || ss.insertSheet(LEADS_SHEET);
  ld.getRange(1, 1, 1, 13).setValues([["Time", "Name", "Phone", "Email", "Company / Role", "Interested in", "Preferred contact", "City", "Note", "Source", "Consent", "Device", "Page"]])
    .setFontWeight("bold").setBackground("#0a0a0a").setFontColor("#d4af37");
  ld.setFrozenRows(1);
  ld.getRange("C:C").setNumberFormat("@");

  var dash = ss.getSheetByName("Dashboard") || ss.insertSheet("Dashboard");
  dash.clear();
  dash.getRange("A1").setValue("Digital card dashboard").setFontSize(14).setFontWeight("bold");
  var rows = [
    ["Total opens",        '=COUNTIF(Log!C:C,"open")'],
    ["Contact saves",      '=COUNTIF(Log!C:C,"save")'],
    ["Save rate",          '=IFERROR(B4/B3,0)'],
    ["WhatsApp clicks",    '=COUNTIF(Log!C:C,"whatsapp")+COUNTIF(Log!C:C,"whatsapp-hi")'],
    ["LinkedIn clicks",    '=COUNTIF(Log!C:C,"linkedin")'],
    ["Resume views",       '=COUNTIF(Log!C:C,"resume")'],
    ["Opens from NFC",     '=COUNTIFS(Log!C:C,"open",Log!D:D,"nfc")'],
    ["Opens from QR",      '=COUNTIFS(Log!C:C,"open",Log!D:D,"qr")'],
    ["Opens from links",   '=COUNTIFS(Log!C:C,"open",Log!D:D,"link")+COUNTIFS(Log!C:C,"open",Log!D:D,"share")+COUNTIFS(Log!C:C,"open",Log!D:D,"direct")'],
    ["Opens today",        '=COUNTIFS(Log!C:C,"open",Log!A:A,">="&TODAY())'],
    ["Contacts collected", '=MAX(COUNTA(Leads!B:B)-1,0)'],
    ["Exchange rate",      '=IFERROR(B13/B4,0)'],
    ["Job leads",          '=COUNTIF(Leads!F:F,"Job opportunity")'],
    ["Freelance leads",    '=COUNTIF(Leads!F:F,"Freelance project")'],
    ["Collaboration leads",'=COUNTIF(Leads!F:F,"Collaboration")']
  ];
  dash.getRange(3, 1, rows.length, 2).setValues(rows);
  dash.getRange("B5").setNumberFormat("0%");
  dash.getRange("B14").setNumberFormat("0%");
  dash.setColumnWidth(1, 200);
  return sh;
}

function runSetup() { setup_(); }
