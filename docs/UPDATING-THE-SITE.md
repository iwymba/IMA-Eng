# Updating the IMA English website

You can change **batch dates, fees and student stories from a Google Sheet**, and every enquiry from the website can be **saved to the same sheet**. You don't need to edit any code.

Setup happens once, takes about 20 minutes, and is usually done by whoever looks after the website. After that, the teacher only edits the sheet.

> Changes in the sheet appear on the website within about **5–10 minutes**.
> Nothing is connected yet? The website still works. It uses the values in `src/lib/site.ts` and sends every enquiry by WhatsApp.

---

## 1. Create the Google Sheet

Create one Google Sheet (for example *"IMA English website"*) with these tabs. The **first row of each tab must contain these exact column names**. You can add more columns if you like; the site ignores extra ones.

### Tab `Batches`

| id | course | start_date | days | time | status | seats_left | fee | early_bird_fee | early_bird_until | note |
|---|---|---|---|---|---|---|---|---|---|---|
| online-feb | online | 2027-02-02 | Tuesday & Thursday | 6:00 PM – 8:00 PM | open | 12 | | LKR 12,000 | 2027-01-20 | Free seminar on 28 Jan, 8 PM |
| malabe-feb | physical | 2027-02-07 | Sunday | 2:00 PM – 5:00 PM | full | | | | | |

*(These rows are examples only. Use your real dates and fees.)*

- **course** must be `online` or `physical`.
- **start_date** and **early_bird_until** should be `YYYY-MM-DD`. To stop Google Sheets from changing them, select the column and choose **Format → Number → Plain text**. `7/2/2027` also works and is read as day/month, so it means 7 February.
- **status** can be one of:
  - `open`: visitors can register.
  - `full`: the site shows *Full · waiting list* and visitors can join the waiting list.
  - `closed`: the batch is hidden.
- **seats_left** is optional. At 5 or fewer, the card shows *"Only N seats left"*.
- **fee** is optional and only needed if this batch costs something different from the normal course fee.
- **early_bird_fee** and **early_bird_until**: an early-bird price shows until that date, then the normal fee shows.
- A batch **disappears automatically after its start date**. You never need to delete old rows.
- **id** is any short unique name. If you leave it empty, one is made from the course and date.

### Tab `Fees`

| course | fee | note |
|---|---|---|
| online | LKR 15,000 | full 3-month course |
| physical | | |
| seminar | Free | |
| schools | | |

*(Example values. Write each fee exactly as it should appear on the website.)*

- **course** is `online`, `physical`, `seminar` or `schools`.
- If **fee** is left empty, that course shows **"Ask for fees"**.
- As soon as an online or physical fee is filled in, the FAQ answer about fees updates by itself.

### Tab `Testimonials`

| name | role | quote | course | show |
|---|---|---|---|---|
| First name + initial | e.g. University student, Kandy | Their own words… | Online Spoken English | yes |

- **Only use real words from real students or parents, with their permission.**
- To hide a row without deleting it, set **show** to `no`.
- The *Student stories* section stays hidden until at least one testimonial exists.

### Tab `Enquiries`

Leave this tab empty. Step 3 fills it automatically.

---

## 2. Connect the Batches, Fees and Testimonials tabs

1. In the sheet, open **File → Share → Publish to web**.
2. Under *Link*, choose the **Batches** tab (not "Entire document") and **Comma-separated values (.csv)**. Click **Publish** and copy the link.
3. Repeat for **Fees** and **Testimonials**.
4. Give the three links to the website settings, as described in section 5:

```
SHEET_BATCHES_CSV_URL=https://docs.google.com/spreadsheets/d/e/…/pub?gid=…&single=true&output=csv
SHEET_FEES_CSV_URL=…
SHEET_TESTIMONIALS_CSV_URL=…
```

> ⚠️ Anyone with a published link can read that tab. **Never publish the `Enquiries` tab.** It holds students' names and phone numbers.

If the sheet can't be reached, the website falls back to the values in `src/lib/site.ts`, so it never breaks.

---

## 3. Save enquiries to the sheet

The enquiry form always opens WhatsApp. When this step is done, each enquiry is **also saved as a new row in the `Enquiries` tab**. The form also gets a **"Send without WhatsApp"** button for visitors who don't use WhatsApp.

1. In the sheet, open **Extensions → Apps Script**, delete what is there, and paste the code below.
2. Change `SECRET` to a long random text, for example 30 or more random letters and numbers. Keep it private.
3. Optionally, put an email address in `NOTIFY_EMAIL` to get an email for every enquiry.
4. Click **Deploy → New deployment**. For the type, choose **Web app**. Set *Execute as*: **Me**, and *Who has access*: **Anyone**. Click **Deploy** and allow the permissions it asks for.
5. Copy the **Web app URL**, which ends in `/exec`, and add both values to the website settings (section 5):

```
ENQUIRY_WEBHOOK_URL=https://script.google.com/macros/s/…/exec
ENQUIRY_WEBHOOK_SECRET=the same random text as SECRET in the script
```

```js
// IMA English website → "Enquiries" tab
const SECRET = "CHANGE-ME-to-a-long-random-text";
const NOTIFY_EMAIL = ""; // optional, e.g. "you@example.com"

const COLUMNS = [
  ["receivedAt", "Received"],
  ["type", "Type"],
  ["name", "Name"],
  ["phone", "Phone"],
  ["interest", "Course"],
  ["batch", "Batch"],
  ["role", "I am a"],
  ["level", "Level"],
  ["message", "Message"],
  ["source", "Came from"],
  ["page", "Page"],
];

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false });
  }
  if (data.secret !== SECRET) return reply({ ok: false });

  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName("Enquiries") || book.insertSheet("Enquiries");
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map((c) => c[1]));
    sheet.setFrozenRows(1);
  }
  sheet.appendRow(COLUMNS.map(([key]) => (key === "receivedAt" ? new Date(data.receivedAt) : data[key] || "")));

  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(
      NOTIFY_EMAIL,
      `New ${data.type || "enquiry"}: ${data.name}`,
      COLUMNS.map(([key, label]) => `${label}: ${data[key] || "-"}`).join("\n"),
    );
  }
  return reply({ ok: true });
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
```

> If you change the script later, use **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. Otherwise the website keeps using the old code.

The **Type** column shows `registration` (picked a batch), `waiting list` or `enquiry`. The **Came from** column shows where the visitor arrived from (see section 4).

---

## 4. Visitor statistics (Google Analytics)

1. Go to <https://analytics.google.com>, create a **GA4 property**, then **Admin → Data streams → Add stream → Web** with the website's address.
2. Copy the **Measurement ID** (`G-XXXXXXXXXX`) and add it to the website settings:

```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Besides page views, the site records these events:

| Event | When |
|---|---|
| `whatsapp_click` | any WhatsApp button (with which section it was in) |
| `call_click` | any phone-number link |
| `register_click` / `waitlist_click` | the buttons on an upcoming batch |
| `enquiry_submit` | the enquiry form was sent (by WhatsApp or directly) |

To see **where visitors come from**, open **Reports → Acquisition → Traffic acquisition**.

### Track your social media posts

Add a short tag to the website link in each post, so you can see which platform and which post brought visitors and enquiries:

```
https://your-domain.lk/?utm_source=facebook&utm_medium=social&utm_campaign=feb-batch
https://your-domain.lk/?utm_source=tiktok&utm_medium=social&utm_campaign=feb-batch
https://your-domain.lk/courses/online-spoken-english?utm_source=instagram&utm_medium=social&utm_campaign=feb-batch
```

Each enquiry saved in the sheet carries this too, in the *Came from* column, for example `facebook / feb-batch`.

> Google Analytics uses cookies. Mention this in a short privacy note on the site or your pages.

---

## 5. Where the settings go

**On Vercel:** go to **Project → Settings → Environment Variables**, add each name and value, then **redeploy** (Deployments → ⋯ → Redeploy). Settings only take effect after a redeploy.

**On your own computer:** put them in a file named `.env.local` in the project folder (see `.env.example`), then restart `npm run dev`.

| Setting | What it does |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The real address, e.g. `https://imaenglish.lk`. Used for Google, the sitemap and link previews. |
| `NEXT_PUBLIC_GA_ID` | Turns on Google Analytics |
| `SHEET_BATCHES_CSV_URL` | Batches tab, published as CSV |
| `SHEET_FEES_CSV_URL` | Fees tab, published as CSV |
| `SHEET_TESTIMONIALS_CSV_URL` | Testimonials tab, published as CSV |
| `ENQUIRY_WEBHOOK_URL` | Apps Script web-app URL that saves enquiries |
| `ENQUIRY_WEBHOOK_SECRET` | Same text as `SECRET` in the script |

---

## Course pages

Each course has its own page that can be shared and found on Google:

- `/courses/online-spoken-english`
- `/courses/physical-class-malabe`
- `/courses/free-introductory-seminar`
- `/courses/ol-seminars-school-workshops`

Their text comes from the `programs` list in `src/lib/site.ts`. The fee and batches come from the sheet.
