# Mahavishnu G — Digital Business Card

A premium black-and-gold digital visiting card with one-tap contact saving, contact exchange (lead capture), and a Google Sheets analytics backend. Shared by NFC tap, QR code or link.

**Live:** https://mahavishnug.netlify.app

<p align="center">
  <img src="docs/preview-card.png" width="280" alt="Card screen">
  &nbsp;&nbsp;
  <img src="docs/preview-exchange.png" width="280" alt="Exchange contact form">
</p>

## Features

- **Save contact in one tap** — downloads a vCard (with photo) straight into the phone's contacts
- **Exchange contact** — after saving, visitors can share their name, number, interest and preferred contact method (with consent)
- **Instant lead alerts** — every shared contact lands in Google Sheets and triggers an email with a WhatsApp link
- **Analytics dashboard** — opens, saves, save rate, button clicks and traffic source (NFC / QR / link) in a Google Sheet
- **WhatsApp deep link** — opens the WhatsApp app directly with a ready message
- **Full profile** — about, skills, experience, projects, certifications, education, resume download
- **Share** — built-in QR code (downloadable as a 1200px PNG) and native share sheet
- **SEO ready** — Person and WebSite structured data, Open Graph image, sitemap, favicons; indexed on Google Search
- **Premium UI** — animated gold foil, glitter, glow, brand-coloured icons; respects *reduce motion*

## Tech stack

| Layer | Tool |
|---|---|
| Front end | Single static HTML page (HTML, CSS, vanilla JS) |
| Hosting | Netlify |
| Backend | Google Apps Script web app |
| Database / dashboard | Google Sheets |
| Sharing | NFC (NTAG213), QR code, link |

## Project structure

```
site/              Static site deployed to Netlify
  index.html       The card (all content, styles and scripts)
  mahavishnu-g.vcf Contact file with embedded photo
  _headers         Netlify headers (vCard content type)
  robots.txt, sitemap.xml, favicons, og.jpg, photo.jpg
apps-script/
  Code.gs          Tracker + lead capture + dashboard setup
docs/
  SETUP-Tanglish.md  Step-by-step setup and update guide
netlify.toml       Tells Netlify to publish the site/ folder
```

## How it works

```
NFC tap / QR scan / link (?src=nfc|qr|link)
        ↓
Card page → Save contact (vCard) → Exchange contact form
        ↓                                  ↓
Events (open, save, clicks)          Lead (name, phone, interest…)
        ↓                                  ↓
     Google Apps Script web app  →  Google Sheet (Log, Leads, Dashboard)
                                           ↓
                                     Email alert
```

## Setup

1. **Deploy:** connect this repo to Netlify (publish directory `site`, set by `netlify.toml`), or drag the `site` folder into Netlify.
2. **Backend:** create a Google Sheet → Extensions → Apps Script → paste `apps-script/Code.gs` → run `runSetup` → Deploy as a web app (Execute as *Me*, access *Anyone*).
3. **Connect:** paste the web app URL into `SCRIPT_URL` in `site/index.html`.
4. **NFC:** write `https://<your-site>/?src=nfc` to an NTAG213 tag with the NFC Tools app.

Full guide: [docs/SETUP-Tanglish.md](docs/SETUP-Tanglish.md)

## Privacy

Visitor details are collected only through the exchange form, only with an explicit consent tick, and are stored in the owner's private Google Sheet — never in this repository.

## Author

**Mahavishnu G** — Data & Business Analyst · Prompt Engineer & AI Builder
[LinkedIn](https://www.linkedin.com/in/Gmahavishnu771) · [GitHub](https://github.com/MahavishnuG)
