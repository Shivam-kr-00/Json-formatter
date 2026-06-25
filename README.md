# JSON Studio — Formatter & Validator

A professional-grade, browser-based **JSON Formatter & Validator** designed for developer ease and speed. Validate, format, minify, check detailed syntax errors, copy, and download JSON files in real-time.

* **Developer:** Shivam Kumar
* **Email:** [your-email@example.com](mailto:your-email@example.com)
* **Goal Project:** Internship Trial Task

---

## Core Features

1. **Raw Input Editor**: Real-time editor with scroll-synchronized line numbers, character counts, line counts, drag-and-drop file imports, file uploads, clipboard pasting, and clear buttons.
2. **Error Syntax Validator**: Detailed error banners specifying the exact line and column of syntax errors. Highlights the corresponding error line inside the gutter.
3. **Format & Minification**: Indentation spacing choices (2 spaces, 4 Spaces, tabs) and one-click JSON compression.
4. **Interactive Output Pane**: Code viewer with simulated, clean syntax highlighting for brackets, keys, strings, numbers, booleans, and null types. Includes copy and download triggers.
5. **Persistent Theme Toggle**: Seamless shifting between light and dark themes (saves developer preferences to LocalStorage).
6. **Built for Digital Heroes Button**: Special action button linking to [Digital Heroes](https://digitalheroesco.com).

---

## Project Structure

```
json-formatter/
├── dist/                  # Production builds output
├── public/                # Static public assets
├── src/
│   ├── components/
│   │   ├── EditorPanel.jsx     # Handles input editor, gutter numbers, upload logic
│   │   ├── Footer.jsx          # Credit badge and contact links
│   │   ├── Navbar.jsx          # Logo, brand, Digital Heroes link, theme switcher
│   │   ├── OutputPanel.jsx     # Spacing dropdowns, copy/download triggers, syntax highlights
│   │   ├── Toast.jsx           # Success and error slide-in notification items
│   │   └── ValidationPanel.jsx # Success states, error line/column details, debugging hints
│   ├── utils/
│   │   ├── jsonEngine.js       # Format, minify, validate checks, and error parser logic
│   │   └── theme.js            # Theme checker and CSS class toggler
│   ├── App.jsx            # Orchestrates layout state and hook triggers
│   ├── index.css          # Tailwind imports and CSS scroll gutters
│   └── main.jsx           # React app mount entry point
├── eslint.config.js       # ESLint rules configuration
├── index.html             # Google fonts, SEO tags, app template
├── package.json           # Installed node modules and scripts
├── postcss.config.js      # PostCSS tailwind compiler configurations
├── tailwind.config.js     # Tailwind template match configurations
└── vite.config.js         # Vite React plugin bundler config
```

---

## Installation & Local Development

1. **Clone the repository**:
   ```bash
   git clone <your-repository-url>
   cd json-formatter
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run local dev server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

4. **Verify ESLint code style**:
   ```bash
   npm run lint
   ```

5. **Generate production build bundle**:
   ```bash
   npm run build
   ```

---

## Vercel Deployment Instructions

Since this is a static Single Page Application built on React + Vite, it is 100% ready for deployment on **Vercel** with zero backend requirements.

### Method 1: Deploy using GitHub (Recommended)
1. Commit your codebase to a public/private GitHub repository.
2. Log in to [Vercel Dashboard](https://vercel.com).
3. Click **Add New** > **Project**.
4. Import your GitHub repository.
5. In the configuration panel:
   * **Framework Preset**: Select `Vite` (Vercel detects this automatically).
   * **Root Directory**: `./`
   * **Build Command**: `npm run build`
   * **Output Directory**: `dist`
6. Click **Deploy**. Your app will be live on a production `.vercel.app` URL in under a minute!

### Method 2: Deploy using Vercel CLI
1. Install Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Log in to your account:
   ```bash
   vercel login
   ```
3. Deploy the project:
   ```bash
   vercel
   ```
   (Accept defaults by pressing Enter. Set directory as root `./` and build path as `dist`).
4. To promote to production:
   ```bash
   vercel --prod
   ```

---

## Git Operations Guide

Use these commands to commit your work to Git:

```bash
# Initialize git repository
git init

# Add all files to staging area
git add .

# Commit changes
git commit -m "feat: initial release of production-ready JSON Formatter & Validator"

# Link to remote GitHub repository
git remote add origin <your-github-repo-url>

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## Final Submission Checklist

- [x] Paste JSON editor works correctly with live statistics.
- [x] Syntax checking details exact line & column errors.
- [x] Pretty prints with 2 spaces, 4 spaces, and tabs indents.
- [x] Minifies JSON into a single line.
- [x] Clipboard copies and `.json` file downloads succeed.
- [x] Light / Dark theme toggles smoothly.
- [x] Desktop and mobile layout responsiveness verified.
- [x] Creator Name **Shivam Kumar** displayed prominently.
- [x] Creator Email **your-email@example.com** linked.
- [x] CTA Button labelled EXACTLY **"Built for Digital Heroes"** links to `https://digitalheroesco.com`.
- [x] Code passes ESLint clean check with zero errors.
- [x] Production build bundle compiles successfully (`npm run build`).
