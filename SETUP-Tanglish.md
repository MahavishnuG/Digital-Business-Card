# Mahavishnu G – Digital Card: Setup Guide

## Step 1: Netlify-la upload pannunga (5 mins)
1. app.netlify.com → **Add new site → Deploy manually**
2. **site** folder-a (index.html, photo.jpg, og.jpg, mahavishnu-g.vcf, _headers, robots.txt, sitemap.xml) drag & drop pannunga
3. **Site configuration → Change site name** → `mahavishnug` type pannunga
   → Link: `https://mahavishnug.netlify.app`
   - Andha name already eduthirundha vera name choose pannunga, appuram index.html, robots.txt, sitemap.xml, mahavishnu-g.vcf-la `mahavishnug.netlify.app`-a pudhu name-aa maathunga

## Step 2: Tracking Sheet (10 mins)
1. Personal Gmail-la pudhu Google Sheet → name: **Digital Card Tracker**
2. **Extensions → Apps Script** → `Code.gs` content-a paste pannunga → Save
3. Function dropdown-la **runSetup** select → **Run** → permission allow pannunga
   → "Log" + "Dashboard" tabs create aagum
4. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   → Deploy → **Web app URL** copy pannunga
5. index.html-la `var SCRIPT_URL = "";` → quotes-kulla andha URL paste pannunga
6. Netlify-la thirumba drag & drop (Deploys → drag folder)
7. Test: phone-la card open panni Save tap → Sheet "Log"-la rows varanum

## Step 3: Test checklist
- [ ] Android-la Save contact → contact + photo save aagudha
- [ ] iPhone-la Save contact → "Create New Contact" varudha
- [ ] WhatsApp button → correct message
- [ ] Resume button → Drive file open aagudha (Drive share: Anyone with the link)
- [ ] Download QR → PNG varudha → scan panni check

## Step 4: NFC
NFC Tools app → Write → Add record → URL →
`https://mahavishnug.netlify.app/?src=nfc` → Write → test → password lock

## Step 5: Google search-la vara
1. search.google.com/search-console → **Add property → URL prefix** → unga site URL
2. Verify: **HTML tag** method → meta tag copy → index.html `<head>`-la paste → redeploy → Verify
3. **Sitemaps** → `sitemap.xml` submit
4. **URL inspection** → unga URL → **Request indexing**
5. LinkedIn (Contact info → Website), GitHub bio, Instagram bio-la unga card link podunga

## Update pannradhu
- **Resume:** Drive → file → Manage versions → upload new (link maaraadhu)
- **Card text:** index.html-la `<!-- EDIT: ... -->` sections maathunga → redeploy
- **Phone/email maarina:** index.html + mahavishnu-g.vcf rendulayum maathanum (Claude kitta kettaa pudhu vcf ready panni tharum)
- **Own domain vaangina:** `mahavishnug.netlify.app`-a ellaa files-layum pudhu domain-aa maathunga + Netlify → Domain management → Add domain

## Exchange contact (visitor details collect) – Apps Script update
Code.gs maarina ovvoru dharamum:
1. Apps Script-la pazhaiya code ellam delete → pudhu `Code.gs` paste → Save
2. **runSetup** → Run (pudhu "Leads" tab + dashboard counts create aagum). Email permission kettaa Allow pannunga
3. **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**
   → URL maaraadhu, index.html thirumba maatha vendaam
   ⚠️ "New deployment" pannaadheenga, pudhu URL varum
4. Pudhu lead vandhaa gmahavishnu9944@gmail.com-ku email alert varum (Code.gs-la NOTIFY_EMAIL = "" pannina off aagum)
