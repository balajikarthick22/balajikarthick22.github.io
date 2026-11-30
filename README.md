# Balaji Karthick S – Portfolio

Plain HTML, CSS and JavaScript. No install, no build step.

## Files
| File | What it holds |
|---|---|
| `index.html` | All page text: hero, About, Education, Achievements, Certifications, Contact |
| `data.js` | **Projects, skills, tool colours, Formspree ID.** Add a new project here and the Skills panel updates itself |
| `script.js` | Scrolling, animations, typing roles (`var roles`), internship + IEEE side-panel text (`var DETAIL`) |
| `style.css` | Colours and look. Colour tokens are at the top (`:root`) |
| `images/photo.webp` | Hero photo (background already removed) |
| `images/candid.jpg` | Photo in the About panel |
| `resume.pdf` | **You add this.** Put your resume here with exactly this name |

## Edit in VS Code
1. Open the folder: File > Open Folder.
2. Install the "Live Server" extension, right-click `index.html`, choose "Open with Live Server".
3. Edit, save, and the browser refreshes.

## Things to check (marked in the page)
- `index.html`, Certifications: Cisco and NPTEL titles, dates and IDs. Search for `add course title` and `add date`.
- AWS certificate image: replace the dashed box (search `AWS certificate image goes here`) with `<img src="images/aws.png" alt="AWS certificate">`.
- Class X card: add school name or year if you want it.
- Project descriptions and tool lists in `data.js`.
- Altrosyn internship text in `script.js` (`DETAIL`).
- Project buttons all go to your GitHub profile. In `data.js` add `link:'https://github.com/balajikarthick22/REPO'` to a project, then in `script.js` change the `View on GitHub` href to `p.link||'https://github.com/balajikarthick22'`.

## Contact form (Formspree)
1. Sign up at https://formspree.io and create a form.
2. Copy the form ID (the end of `https://formspree.io/f/xxxxxxxx`).
3. In `data.js` replace `YOUR_FORM_ID` with it.

## Deploy on GitHub Pages
### Using Git (recommended, so updates are easy)
```
cd path/to/this/folder
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/balajikarthick22/balajikarthick22.github.io.git
git push -u origin main
```
First create an empty **public** repo named exactly `balajikarthick22.github.io` on github.com (do not tick "Add README").
Then: repo > Settings > Pages > Source: "Deploy from a branch" > `main` / `(root)` > Save.
Live in about a minute at **https://balajikarthick22.github.io/**

### Without Git
On the repo page click Add file > Upload files, drag in everything inside this folder (including the `images` folder), then Commit.

### Updating later
Edit, then `git add . && git commit -m "Update" && git push`.

## QR code for your resume
`portfolio-qr.png` points to https://balajikarthick22.github.io/. Test it with your phone after the site is live. If you use a different repo name or a custom domain, the address changes and the QR must be regenerated.
