# GitHub Deployment Guide

## Step 1: Create GitHub Repository

1. GitHub.com par jao
2. "New repository" click karo
3. Repository name dalo (e.g., `lms-subscription-system`)
4. Public ya Private select karo
5. "Create repository" click karo

## Step 2: Push Code to GitHub

Terminal mein ye commands run karo:

```bash
# GitHub repository URL add karo (apna repository name use karo)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Branch name 'main' set karo
git branch -M main

# Code push karo
git push -u origin main
```

## Step 3: GitHub Pages Setup

1. GitHub repository par jao
2. **Settings** tab click karo
3. Left sidebar se **Pages** select karo
4. **Source** dropdown se **GitHub Actions** select karo
5. Save karo

## Step 4: Enable GitHub Actions

1. Repository mein **Actions** tab par jao
2. "Deploy to GitHub Pages" workflow enable karo
3. Code push karne par automatically deploy hoga

## Alternative: Manual Deploy (Simple Method)

Agar GitHub Actions use nahi karna, to:

1. **Settings** → **Pages**
2. **Source**: "Deploy from a branch" select karo
3. **Branch**: `main` select karo
4. **Folder**: `/ (root)` select karo
5. Save karo

Phir manually build karo:

```bash
npm run build
```

Aur `dist` folder ko `gh-pages` branch par push karo.

## Important Notes

- Repository name agar `my-react-app` hai, to `vite.config.js` mein base path update karo
- First deployment mein 1-2 minutes lag sakte hain
- Live URL: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`
