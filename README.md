# HTML Practical File

**Student Name:** Gitansh Chopra
**Roll Number:** 2610998549

A practical file website containing 8 practicals for the HTML / CSS / Bootstrap lab course. The homepage lists all practicals; each practical page shows the aim, a **Run Output** button and the complete, copyable source code.

## Practicals

| No. | Lab | Practical | Opens |
|-----|-----|-----------|-------|
| 1 | 1–2 | Client–Server Architecture and HTTP Requests & Responses (Theory) | `practical1.pdf` |
| 2 | 3–6 | Basic Blog Webpage using Semantic HTML | `practical2.html` |
| 3 | 7–10 | Contact Form, Product Table, Favicon and Meta Tags | `practical3.html` |
| 4 | 11–12 | Internal and External CSS, Selectors and Specificity | `practical4.html` |
| 5 | 13–16 | CSS Text Formatting, Box Model and Units | `practical5.html` |
| 6 | 17–20 | Responsive Navigation Bar using Flexbox and Media Queries | `practical6.html` |
| 7 | 21–26 | Hover Effects, Pseudo-elements and CSS Animation | `practical7.html` |
| 8 | 27–30 | Bootstrap Grid, Utility Classes and GitHub Pages Deployment | `practical8.html` |

## Folder Structure

```
html-practical-file/
├── index.html            Homepage (default page)
├── practical1.pdf        Practical 1 theory (PDF)
├── practical2.html       Code viewer pages for Practicals 2 to 8
├── ...
├── practical8.html
├── assets/
│   ├── css/style.css     Shared styles
│   ├── js/main.js        Syntax highlighting and Copy button
│   └── img/logo.svg      College logo (replace with your own)
├── programs/             The runnable programs (opened by "Run Output")
│   ├── practical2/       blog.html, about.html, images/blog-banner.svg
│   ├── practical3/       contact.html, favicon.svg
│   ├── practical4/       index.html, styles.css
│   ├── practical5/       index.html
│   ├── practical6/       index.html
│   ├── practical7/       index.html
│   └── practical8/       index.html
└── README.md
```

## How to Open Locally

1. Extract the ZIP file.
2. Double-click `index.html` to open it in any browser.
3. Click a practical card. Use **Run Output** to see the program running, or **Copy code** to copy the source.

All links use relative paths, so no server is needed. Practical 8 loads Bootstrap from a CDN, so it needs an internet connection.

## Running a Program on its Own

Every folder inside `programs/` is complete. Open the main file (`blog.html`, `contact.html` or `index.html`) directly in a browser. Keep the files of one practical together in the same folder (for example `styles.css` next to `index.html` in Practical 4).

## Publishing on GitHub Pages

1. Create a new public repository on GitHub.
2. Upload everything inside this folder so that `index.html` is at the root of the repository.
3. Go to **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and the `/ (root)` folder, then click **Save**.
5. After a minute or two the site is live at `https://<your-username>.github.io/<repository-name>/` and opens `index.html` first.

## Editing College Details

Open `index.html`, find the line `Your College / University Name` and replace it with your college name. Replace `assets/img/logo.svg` with your own logo, keeping the same file name (for a PNG logo, also change the `src` in `index.html`).
