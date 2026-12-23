# Abhinaya Kuchi | Data Analytics, AI & Data Science Portfolio

A responsive static portfolio for Abhinaya Kuchi, a B.Tech AI and Data Science student at Prathyusha Engineering College (2024â€“2028).

## Portfolio sections

- Home with original professional photo and downloadable rÃ©sumÃ©
- About, vision, goal, innovation and passion
- Technical skills and coding profiles
- Learning roadmap
- Internships and training, including She Builds, InternPe and VirtualWorksLab
- Eleven project case studies with available screenshots, GitHub links and live demos
- Interactive retail analytics lab with KPI cards, region/category filters, monthly and category charts, a data table and filtered CSV export
- Education, achievements and certifications
- Contact form using the existing Formspree endpoint
- Light/dark theme and a local portfolio question-and-answer assistant
- Five technical blog articles with search and category filters
- Optional consent-controlled Google Analytics 4 integration (disabled until configured)

### Projects

1. Blinkit Sales Analytics Dashboard
2. Student Performance Analytics Dashboard
3. Student Placement Tracker (PlaceTrack)
4. Cloud-Based Personal Carbon Footprint Tracker
5. TaskFlow â€“ Task Management System
6. MediTrack â€“ Intelligent Medicine Reminder & Tracking System
7. FinTrack â€“ Personal Finance Tracker
8. SmartCart â€“ React E-Commerce Website
9. Calculator Application
10. Snake Game
11. Real-Time Retail & E-Commerce Intelligence Platform

Projects retain existing source details, links and available images. The retail intelligence project is included from the latest rÃ©sumÃ©. The workflow diagrams summarize the project descriptions; they are not independently verified infrastructure diagrams. The rÃ©sumÃ© PDF and original photograph are unchanged.

## Preview locally in VS Code

1. Extract all files.
2. Open the folder containing index.html in VS Code.
3. Install the Live Server extension if it is not installed.
4. Right-click index.html and select Open with Live Server.
5. Explore projects, the lab, the assistant, theme switching and rÃ©sumÃ© download.

No npm installation, build step, environment variables or API keys are needed.

## Update the existing GitHub Pages repository (recommended)

Keep your existing repository â€” especially its hidden .git folder â€” and use its current deployment settings.

1. In your current working VS Code repository, verify the folder with `git rev-parse --show-toplevel` and `git remote -v`.
2. Extract this ZIP into a separate temporary folder.
3. Copy **all files and folders inside the extracted folder** into your existing local portfolio project folder. Accept replacement of matching files. Keep the .git folder and any unrelated files. The new extras.js file must be included.
4. Test the updated page with Live Server.
5. In the existing project terminal, run:

```sh
git status
git add .
git commit -m "Enhance portfolio with analytics lab and project case studies"
git push
```

The existing GitHub Pages URL stays the same. Wait for the Pages deployment in GitHub Actions, then refresh your site with Ctrl+F5.

If the push is rejected because the remote has new commits, inspect those commits before merging or overwriting. No force push is needed for a normal update.

## Fresh GitHub repository (only if you need one)

Create an empty public repository, then execute the following in the extracted folder, using the HTTPS URL of your new repository.

```sh
git init
git add .
git commit -m "Publish portfolio"
git branch -M main
git remote add origin YOUR_REPOSITORY_HTTPS_URL
git push -u origin main
```

In repository Settings â†’ Pages, select Deploy from a branch â†’ main â†’ /(root), then save. The published URL will be shown after deployment.

## Contact form

The existing endpoint is https://formspree.io/f/mrpkogej. No change to the Formspree account is necessary. Verify that notifications go to abhinayakuchi@gmail.com. A successful submission confirms acceptance by Formspree; confirm mailbox delivery separately. Your visitors can use the email app option if an online submission fails.

## Interactive features

The Analytics Lab uses 96 synthetic retail records. It is an interactive demonstration independent of the real project datasets. The displayed KPIs and chart values are calculated from the selected records, and CSV export uses the same filtered rows.

Ask Abhinaya is a local curated Q&A assistant (rule-based, not an LLM or RAG service). It answers questions about this portfolio and links to relevant project, skill and rÃ©sumÃ© information. It does not transmit chat messages to a remote AI service.

Theme choice is stored in the visitor's browser. No visitor tracking is active by default and no external AI API is configured.

## File structure and maintenance

- index.html â€” entry point, metadata and contact form markup
- style.css â€” responsive design, theme overrides and new feature styles
- portfolio.js â€” original compiled React bundle with project and content updates
- extras.js â€” readable analytics, learning, vision, theme and Q&A functionality
- contact.js â€” Formspree submission, validation and status messages
- abhinaya.webp â€” original photograph
-  â€” uploaded rÃ©sumÃ©
- projects/ and certificates/ â€” existing media
- font*.woff2, ak.svg â€” local fonts and brand mark
- blog/ â€” five standalone technical articles
- blog-data.js, blog-list.js, blog-page.js, blog.css â€” search, layout and article features
- analytics-config.js, analytics.js â€” optional analytics configuration and consent controls
- .nojekyll â€” GitHub Pages static-file publishing

## Verification

The bundle was evaluated in Node with a mocked browser environment and the initial React component tree was checked. Project records, sample analytics calculations, filters, CSV export and representative assistant responses were tested. The contact code and endpoint from the working portfolio are unchanged. Verify actual visual layout, project destinations and live email delivery on your browser before final sharing.

## Technical blog

The five articles live in blog/. Each has an individual static reading page, original article text, example code or workflow, related articles and project links where available. The site homepage has a searchable blog section with category filters. No CMS or new framework is required.

## Visitor analytics setup (Google Analytics 4)

Analytics is disabled in this package until you configure your own measurement ID. No fake statistics or third-party credentials are included. A live report is available privately in your Google Analytics account after opted-in traffic starts arriving.

1. Sign in at https://analytics.google.com/ with your Gmail account.
2. In Admin, create an Analytics account/property for your portfolio if needed. Choose Web as the data stream type. Set the Website URL to your live GitHub Pages URL (for example, https://abhinayakuchi-source.github.io/portfolio-v2/) and name the stream Abhinaya Portfolio.
3. Open the Web data stream, and copy its Measurement ID beginning with G-. Before publishing, turn off Enhanced measurement in the Web stream so it does not duplicate the manually tracked events or collect additional automatic interaction events.
4. Open analytics-config.js in VS Code and paste the ID between the existing quotes. Save. Example format only:

```js
window.PORTFOLIO_GA_MEASUREMENT_ID = "G-..."; // replace with your actual ID
```

5. Commit/push the updated file with the rest of the portfolio. No Google account password, API secret or credentials belong in your repository.
6. Open the published portfolio and click Allow analytics in the preference card. Visit a blog article, use the rÃ©sumÃ© link or project link, and download an analytics lab CSV. Open GA4 Reports â†’ Realtime to verify that events arrive. Normal reports may take longer to populate. Use Reports for users, pages, traffic acquisition and general device/geographic reporting.
7. Look for manual events resume_download, project_link_click, blog_article_open and lab_csv_download. Counts include consenting visitors whose browsers permit analytics, so they may differ from total actual activity. A click indicates intent to download/open rather than a verified completed operation.

Analytics is optional. No Google script loads until a visitor allows analytics. Visitors can reopen Privacy & analytics in the footer to decline future analytics. Contact form field contents and Q&A input are not manually collected by this integration. Data collection is limited to page visits and the named interaction events. Configuration and live traffic have to be verified in your own GA4 account. The privacy controls are implementation features; confirm that your published site's privacy notice and account configuration meet your applicable obligations.

