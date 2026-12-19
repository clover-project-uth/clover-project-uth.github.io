# Clover Project Website

Public static website of **Clover Project** (Student team, Dept. of Electrical and Computer Engineering, University of Thessaly).

- **Live URL:** `https://clover-project-uth.github.io`
- **Stack:** Pure static HTML, CSS, and small vanilla JavaScript. Self-hosted **Inter** font (Latin + Greek woff2). Zero build step, zero paid tools, zero cookies or tracking.

---

## Project files

| File / Folder | Purpose |
|---|---|
| `index.html` | Page layout and structure |
| `styles.css` | Brand colors, layout, responsive desktop/mobile styles |
| `i18n.js` | All English (`en`) and Greek (`el`) website text + Google Form link |
| `team-data.js` | Team member cards (names, roles, photos, social links, project tags) |
| `projects-data.js` | Published projects (auto-shows the Projects section & nav button once 1+ project is added) |
| `main.js` | Bilingual switch, smooth nav pill, scroll/reticle motion, and card rendering |
| `assets/` | Logo exports, SNFCC mark, `assets/team/` for member photos, `assets/projects/` for project photos |
| `fonts/` | Self-hosted Inter Variable woff2 subsets (Latin, Latin-Ext, Greek) |

---

## How to edit content

### 1. Edit English or Greek text (or change the Google Form link)
1. Open `i18n.js`.
2. Update `CLOVER_CONFIG.googleFormUrl` to change the application form link (also update the fallback `href` on `#join-form-cta` in `index.html`).
3. Edit strings inside `CLOVER_COPY.en` (English, default) and keep `CLOVER_COPY.el` (Greek) equal in meaning.
4. Keep visible text free of em dashes (use periods, commas, colons, or parentheses).

### 2. Add, edit, or remove a team member (with adjustable photo framing)
1. *(Optional)* Upload the member's portrait into `assets/team/` (for example `assets/team/name.jpg`).
2. Open `team-data.js` and copy one member block inside `window.CLOVER_TEAM`:
   ```js
   {
     name: { en: "Full Name", el: "Ονοματεπώνυμο" },
     role: { en: "Role · Dept. of ECE", el: "Ρόλος · ΤΗΜΜΥ" },
     initials: "FN",
     photo: "./assets/team/name.jpg", // Leave "" to show initials
     photoPosition: "50% 25%",        // Adjust crop: "X% Y%" (lower Y% focuses higher on the face)
     photoZoom: 1,                    // Adjust zoom: 1 = normal, 1.15 = 15% closer
     projects: [],                    // Optional: [{ en: "Project Name", el: "Όνομα Έργου" }]
     links: {
       linkedin: "",
       email: "",
       github: "",
       instagram: ""
     }
   }
   ```
3. Leave any unused social link as `""` and its icon will hide automatically. Only list people who have consented to be named publicly.

### 3. Publish a project
1. *(Optional)* Upload a real project photo into `assets/projects/`.
2. Open `projects-data.js` and add a project object inside `window.CLOVER_PROJECTS` (a ready template is commented right inside the file).
3. As soon as `window.CLOVER_PROJECTS` has at least one entry, both the **Projects** section and the **Projects** navigation button appear automatically.

*(Tip: after editing `styles.css`, `i18n.js`, `team-data.js`, `projects-data.js`, or `main.js`, bump the `?v=` number in `index.html`, e.g. `?v=13` -> `?v=14`, so returning visitors get the fresh version right away.)*

---

## How to preview locally & redeploy

### Preview on your computer
From inside this folder, run:
```bash
python -m http.server 4173 --bind 127.0.0.1
```
Open `http://127.0.0.1:4173/` in your browser.

### Redeploy to `https://clover-project-uth.github.io`
**Option A (Quickest — right in GitHub in your browser):**
1. Go to `https://github.com/clover-project-uth/clover-project-uth.github.io`.
2. Open the file you want to edit (for example `team-data.js` or `i18n.js`).
3. Click the **pencil icon (Edit this file)**, make your change, and click **Commit changes**.
4. GitHub Pages automatically updates the live site within ~1 to 2 minutes.

**Option B (From your computer with Git):**
```bash
git add .
git commit -m "Describe your change"
git push
```
