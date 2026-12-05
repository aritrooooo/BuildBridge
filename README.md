# BuildBridge

**Real-world micro-internship & capstone sandbox**

BuildBridge connects local startups and small businesses with university student teams. Businesses post small, low-risk technical tasks (a landing page, a dataset clean-up, a spreadsheet automation). Students solve them in teams inside a simulated agile workspace and finish with a verified case study they can link on their resume.

Team: **MohaShunyo**

> **Round 1 submission:** this is a static front-end mockup. There is no backend, no database and no AI code, and every name and number on the pages is sample data.

## Features shown in the mockup

| View | What it shows |
|---|---|
| **Task board** | Tasks posted by local businesses, a level filter (Beginner / Intermediate / Advanced), and a business-side scoping helper for new tasks |
| **My team** | A team matched by complementary roles (Frontend, Backend, UI/UX, Data) and overlapping free time, plus a team charter and starter kit |
| **Workspace** | A clickable Kanban board, a sprint timer, a pull request checklist and a "who did what" contribution view |
| **Portfolio** | A verified case study page with project stats, client feedback and a verification QR placeholder |
| **Mentors & faculty** | Milestone reviews, a course dashboard, learning support and a community gallery |

## Project structure

```
.
├── index.html   # page structure and all five views
├── style.css    # styling and animations
├── script.js    # tab switching, filters, Kanban board, timer, checklist
└── README.md
```

## Run it locally

No build step or dependencies. Keep the three files in the same folder and open `index.html` in a browser.

To serve it on a local address instead, run this in the project folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy with GitHub Pages

1. Push the files to a GitHub repository, with `index.html` at the root.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your main branch and the `/ (root)` folder, then save.
4. After a minute or two the site is live at `https://<your-username>.github.io/<repository-name>/`.

The site also works on Netlify or Vercel by dropping the folder in.

## Built with

- HTML, CSS and vanilla JavaScript
- No frameworks, libraries or external requests

## Notes

- Buttons marked "preview only" show a short message instead of doing anything real.
- Page animations are turned off automatically for visitors who have "reduce motion" enabled in their system settings.
