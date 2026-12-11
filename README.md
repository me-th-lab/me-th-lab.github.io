# Marine Ecology Technology Hub website

A one-page lab website hosted for free on GitHub Pages. You never need to touch code:
**all text, people, data sets and emails live in one file, `lab-info.js`.**

---

## Part 1: Put the site online (one time, about 10 minutes)

1. **Unzip** `lab-site.zip` on your computer.
2. **Sign in** at github.com with your existing account.
3. **(Recommended) Make a lab organization** so the site belongs to the lab, not to you personally:
   click your profile picture → **Your organizations** → **New organization** → choose **Free**.
   Name it something like `marine-ecology-technology-hub`. You can add Kyle and others as owners later.
4. **Create the repository:** inside the organization, click **New repository**.
   - Repository name: `marine-ecology-technology-hub.github.io` (use your organization's name + `.github.io`)
   - Choose **Public**
   - Click **Create repository**
5. **Upload the files:** on the new empty repository page, click **uploading an existing file**.
   Open the unzipped folder, select **everything inside it** (including the `images` folder), and drag it onto the page.
   Click **Commit changes**.
   > The `.nojekyll` file is hidden on Mac. It's optional, so don't worry if it doesn't upload.
6. **Turn on the website:** go to **Settings** → **Pages** (left sidebar).
   Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and **/ (root)**, then **Save**.
7. Wait 1–2 minutes and visit **https://marine-ecology-technology-hub.github.io** (your organization name + `.github.io`).

---

## Part 2: Update the site (anytime)

### Change text, people, data sets or emails
1. In the repository, click **`lab-info.js`**, then the **pencil icon** (Edit).
2. Change only the text inside the "quote marks". Instructions are at the top of the file.
3. Click **Commit changes**. The site updates in about a minute.

### Add a headshot
1. Click the **`images`** folder → **`people`** folder → **Add file** → **Upload files**. Upload the photo (e.g. `emelly.jpg`) and commit.
2. In `lab-info.js`, type the file name in that person's `photo: ""` line, e.g. `photo: "emelly.jpg",`.

Square photos look best. If a photo name is misspelled, the gray placeholder shows instead, so nothing breaks.

### Add the logo
Upload it into the `images` folder, then type its name in `logo: ""` near the top of `lab-info.js` (e.g. `logo: "logo.png",`). It appears in the top bar and above the lab name.

### If something goes wrong
If a yellow message appears at the top of the site after an edit, a comma or quote mark was removed by accident.
Open `lab-info.js` → click **History** (top right) → open the previous version to compare, or simply undo your last change.

---

## Files (for reference)
| File | What it is | Edit it? |
|---|---|---|
| `lab-info.js` | All the words, people, data sets, emails, logo | **Yes, this is the only one** |
| `images/` | Drone photos, logo; `images/people/` for headshots | Upload photos here |
| `index.html`, `site.js`, `style.css` | Page layout and design | No |
