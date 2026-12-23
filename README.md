# Abhinaya Kuchi | Data Analytics, AI & Data Science Portfolio

A responsive static portfolio for Abhinaya Kuchi, a B.Tech AI and Data Science student at Prathyusha Engineering College (2024–2028).

## Portfolio sections

- Home with original professional photo and downloadable résumé
- About, vision, goal, innovation and passion
- Technical skills and coding profiles
- Learning roadmap
- Internships and training, including She Builds, InternPe and VirtualWorksLab
- Eleven project case studies with available screenshots, GitHub links and live demos
- Interactive retail analytics lab with KPI cards, region/category filters, monthly and category charts, a data table and filtered CSV export
- Education, achievements and certifications
- Contact form using the existing Formspree endpoint
- Light/dark theme and a local portfolio question-and-answer assistant

### Projects

1. Blinkit Sales Analytics Dashboard
2. Student Performance Analytics Dashboard
3. Student Placement Tracker (PlaceTrack)
4. Cloud-Based Personal Carbon Footprint Tracker
5. TaskFlow – Task Management System
6. MediTrack – Intelligent Medicine Reminder & Tracking System
7. FinTrack – Personal Finance Tracker
8. SmartCart – React E-Commerce Website
9. Calculator Application
10. Snake Game
11. Real-Time Retail & E-Commerce Intelligence Platform

Projects retain existing source details, links and available images. The retail intelligence project is included from the latest résumé. The workflow diagrams summarize the project descriptions; they are not independently verified infrastructure diagrams. The résumé PDF and original photograph are unchanged.

## Preview locally in VS Code

1. Extract all files.
2. Open the folder containing index.html in VS Code.
3. Install the Live Server extension if it is not installed.
4. Right-click index.html and select Open with Live Server.
5. Explore projects, the lab, the assistant, theme switching and résumé download.

No npm installation, build step, environment variables or API keys are needed.

## Update the existing GitHub Pages repository (recommended)

Keep your existing repository — especially its hidden .git folder — and use its current deployment settings.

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

In repository Settings → Pages, select Deploy from a branch → main → /(root), then save. The published URL will be shown after deployment.

## Contact form

The existing endpoint is https://formspree.io/f/mrpkogej. No change to the Formspree account is necessary. Verify that notifications go to abhinayakuchi@gmail.com. A successful submission confirms acceptance by Formspree; confirm mailbox delivery separately. Your visitors can use the email app option if an online submission fails.

## Interactive features

The Analytics Lab uses 96 synthetic retail records. It is an interactive demonstration independent of the real project datasets. The displayed KPIs and chart values are calculated from the selected records, and CSV export uses the same filtered rows.

Ask Abhinaya is a local curated Q&A assistant (rule-based, not an LLM or RAG service). It answers questions about this portfolio and links to relevant project, skill and résumé information. It does not transmit chat messages to a remote AI service.

Theme choice is stored in the visitor's browser. No visitor tracking or external AI API is configured.

## File structure and maintenance

- index.html — entry point, metadata and contact form markup
- style.css — responsive design, theme overrides and new feature styles
- portfolio.js — original compiled React bundle with project and content updates
- extras.js — readable analytics, learning, vision, theme and Q&A functionality
- contact.js — Formspree submission, validation and status messages
- abhinaya.webp — original photograph
- Abhinaya-Kuchi-Resume.pdf — uploaded résumé
- projects/ and certificates/ — existing media
- font*.woff2, ak.svg — local fonts and brand mark
- .nojekyll — GitHub Pages static-file publishing

## Verification

The bundle was evaluated in Node with a mocked browser environment and the initial React component tree was checked. Project records, sample analytics calculations, filters, CSV export and representative assistant responses were tested. The contact code and endpoint from the working portfolio are unchanged. Verify actual visual layout, project destinations and live email delivery on your browser before final sharing.
