# Bhuputra Agri Services

Digital agriculture website: barren land development, crop guidance, live weather, crop market and farmer advisory.

Built with React, TypeScript, Vite and Tailwind CSS.

## Run on your computer
Needs Node.js 22.12 or newer.

    npm install
    npm run dev

## Publish on GitHub Pages
1. Create a new repository on GitHub.
2. Push this folder to its `main` branch (include the hidden `.github` folder):

       git init
       git add .
       git commit -m "First version"
       git branch -M main
       git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
       git push -u origin main

3. In the repository: **Settings → Pages → Source → GitHub Actions**.
4. Open the **Actions** tab and wait for the green tick. If the first run failed, re-run it.

Your site: `https://YOUR-USERNAME.github.io/YOUR-REPO/`

## Good to know
- Admin edits, crop listings and saved enquiries stay in each visitor's own browser.
- Contact and land assessment forms send their details through WhatsApp.
- Email and address are placeholders: edit `src/lib/data.ts`.
