/* ============================================================
   MPS Silks, KGF — shared site configuration
   Loaded by every page (root pages: "config.js", subfolders: "../config.js")
   ============================================================ */

// ── Store floors (exact names, in order) ─────────────────────
// Used by the VM Checklist pages. Keep in sync with the FLOORS
// constant at the top of backend\vm-checklist\Code.gs.
var MPS_FLOORS = [
  "Basement",
  "Ground Floor",
  "1st Floor",
  "2nd Floor"
];

// ── API web-app URLs ─────────────────────────────────────────
// PASTE the deployed Apps Script /exec URLs here (Google setup step).
// While a value still starts with "PASTE_", pages show
// "App not connected yet" and make NO network calls.
var CRM_API_URL  = "https://script.google.com/macros/s/AKfycbxkeSVYCiPQPExfLtRwBbVBp0XWdeqi_rOvJjQpXqJ5yWvjQKKycy7PxS0bkaw26Bqn/exec";
var VM_API_URL   = "https://script.google.com/macros/s/AKfycbzwVGJR0APzeDnpjhwh3l6ZQ_htC4m0S8q5A9Mo3yhV-vCCKbmdBVbLkp8Tmndcr-3H/exec";
var CASH_API_URL = "https://script.google.com/macros/s/AKfycbxRDSj1tP4-SfIGFBAZtB0I2pgkFxHYwp1cA66qBDjnulm0NCWjmL3Fx3LTkOY_azlNtQ/exec";

// Google Drive folder where VM photos are uploaded (must match the
// folderId in backend\vm-checklist\Code.gs handlePhotoCore).
// Used by vm-mrm-report.html ("Open Drive" button — hidden while placeholder).
var MPS_PHOTO_FOLDER_URL = "https://drive.google.com/drive/folders/1auBJ8YTTO_M_Q0qIdRDWbrGkVd5o0zwt";

// ── PINs and passwords ───────────────────────────────────────
// Replace each value with your own. While a value still starts
// with "SET_NEW_", the matching page stays LOCKED.
// (The TV PIN is NOT stored in config.js — dashboard.html and
// tv.html send it to the server, which checks it against the
// tv_pin row in the CRM sheet.)
// (The cash-settlement entry PIN is NOT stored in config.js —
// cash-settlement\index.html and form.html send it to the
// server, which checks it against cell B7 of the MASTER tab.)
var MPS_REPORT_PASSWORD = "SET_NEW_REPORT_PASSWORD"; // mrm-report.html, vm-mrm-report.html

// ── Helpers ──────────────────────────────────────────────────
// True while a value is still one of the placeholders above.
function mpsIsPlaceholder(v){
  return typeof v !== "string" || v === "" ||
         v.indexOf("PASTE_") === 0 || v.indexOf("SET_NEW_") === 0;
}

// Show the fixed "App not connected yet" banner (only once).
function mpsNotConnected(){
  try{
    if(!document.body){
      // Called from a <head> script — wait for the body to exist.
      document.addEventListener("DOMContentLoaded", mpsNotConnected);
      return;
    }
    if(document.getElementById("mpsNotConn")) return;
    var d = document.createElement("div");
    d.id = "mpsNotConn";
    d.style.cssText = "position:fixed;bottom:0;left:0;right:0;" +
      "background:#8A7046;color:#FFFFFF;border-top:2px solid #C6A96F;" +
      "padding:12px 16px;font-family:'DM Sans',system-ui,sans-serif;" +
      "font-size:14px;font-weight:600;text-align:center;" +
      "z-index:99999;box-shadow:0 -2px 10px rgba(0,0,0,.35)";
    d.textContent = "App not connected yet";
    document.body.appendChild(d);
  }catch(e){}
}
