# Abhinaya Kuchi · Portfolio

This static portfolio includes project previews, certificates, a résumé and a contact form. It runs without npm or a build step.

## Preview on Windows

1. Extract the entire ZIP into a fresh folder outside your old repository.
2. Open the folder containing index.html in VS Code. Keep all folders and fonts together.
3. Install Live Server by Ritwick Dey in Extensions. Right-click index.html and choose Open with Live Server.
4. Alternatively, if Python is installed, run `py -m http.server 5500` in this folder and open http://localhost:5500/ in your browser.
5. Check your photo, résumé, project links and certificates before making them public.

## Publish once

Create an empty public repository called portfolio-v2 at https://github.com/new. Leave README, license and .gitignore unchecked. If your username or repository differs, use the HTTPS URL shown by GitHub instead. Install Git from https://git-scm.com/downloads if needed, then restart VS Code.

Open Terminal → New Terminal in the folder containing index.html and run each line separately.

```sh
git init
git add .
git commit -m "Publish Abhinaya portfolio"
git branch -M main
git remote add origin https://github.com/abhinayakuchi-source/portfolio-v2.git
git push -u origin main
```

Sign in to GitHub if prompted. If Git asks for your identity, set git config user.name and git config user.email to your preferred Git author details and repeat the commit before continuing.

In the new repository, choose Settings → Pages → Deploy from a branch → main → /(root) → Save. Wait for deployment and select Visit site. If you see a 404, check Actions for the Pages build and confirm index.html is directly visible in the repository root.

## Verify the form

The form uses https://formspree.io/f/mrpkogej. Sign in to Formspree and confirm that this form has abhinayakuchi@gmail.com configured to receive notifications. Submit a test from the published site, verify its entry in the Formspree Submissions tab and check your Gmail inbox and Spam. A success notice indicates the service accepted the message. Inbox delivery must be verified separately.

If an error occurs, the form preserves entered values. Confirm the endpoint, verified account, sending limits and notification settings in Formspree. Use email app opens a draft that visitors must send themselves.

Formspree processes the sender’s details and message. Never put a Gmail password or a private API key in this project.

## Update an existing repository

If the portfolio is already published, copy the new index.html, contact.js and style.css into the folder that contains your existing Git repository. Replace the same three files, then run the update commands below. Keep all other files and the .git directory. The full ZIP is also suitable for a fresh installation.

## Update later

Edit the form in index.html, its behavior in contact.js and styling in style.css. The existing React application in portfolio.js is a compiled bundle. Keep a backup before changing it. To replace the résumé, use the same PDF filename. Keep all asset names case-sensitive.

```sh
git add .
git commit -m "Update portfolio"
git push
```

After confirming the new URL and delivery, update any links on LinkedIn and your résumé. Keep an old repository backup before deleting anything.
