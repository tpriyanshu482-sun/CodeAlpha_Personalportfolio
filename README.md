# Priyanshu Thakur — Personal Portfolio

A modern, responsive personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript**, designed to showcase software development, AI/ML, and automation projects to recruiters and internship providers.

## Project Overview

- **Owner:** Priyanshu Thakur — B.Tech CSE (AI & ML) Student | Aspiring Software Developer | AI/ML Enthusiast
- **Location:** Ramanujganj, Chhattisgarh, India
- **Sections Included:**
  - **Home / Hero:** Animated typing effect, call-to-action buttons, social links, and profile photo placeholder.
  - **About & Learning Journey:** Educational background, career objective, verified highlights, and 4-step learning roadmap.
  - **Education:** Academic timeline (B.Tech CSE AI & ML, Class 12, Class 10).
  - **Technical Skills:** Categorized skill cards (Programming Languages, Database Management, Web Development, Automation & AI/ML, Productivity Tools).
  - **Projects:** Filterable project showcase (*Hill Cipher Encryption*, *Ocean IQ*, *Adas+*, *RAG Agent*).
  - **Certifications & Achievements:** Shankara Global Hackathon 2026 and C-CAT Certification/Activity.
  - **Experience:** Editable internship timeline template.
  - **Resume:** Interactive resume preview modal and PDF download link.
  - **Contact:** Social links and validated contact form with `mailto:` fallback.

## Technologies Used

- **HTML5** — Semantic markup and SEO meta tags
- **CSS3** — Custom properties (dark/light themes), Flexbox, CSS Grid, glassmorphism, animations, and `prefers-reduced-motion` support
- **Vanilla JavaScript (ES6+)** — Typing animation, IntersectionObserver scroll reveal, project filtering, theme persistence (`localStorage`), modal dialog, and form validation

## Folder Structure

```text
Personal protfolio/
├── index.html                    # Main portfolio page
├── style.css                     # Stylesheet (dark/light themes & responsive layout)
├── script.js                     # Interactive features & form validation
├── README.md                     # Documentation & deployment guide
└── assets/
    ├── profile-placeholder.svg   # Replace with your profile photo
    └── Priyanshu_Thakur_Resume.pdf  # (Add your actual PDF resume here)
```

## Before You Deploy: Placeholders to Replace

1. **Profile Photo:** Replace `assets/profile-placeholder.svg` (or update the `<img src="...">` in `index.html`) with your photo.
2. **Email Address:** Search for `your.email@example.com` in `index.html` and `script.js` and replace it with your real email address.
3. **PDF Resume:** Place your PDF file at `assets/Priyanshu_Thakur_Resume.pdf` so the Download Resume buttons work directly.
4. **Project GitHub Links:** Update the `View on GitHub` links in `index.html` to point to each project's specific repository URL once published.
5. **College / Internship Details:** Fill in your college name under **Education** and update the editable internship card under **Experience** when applicable.

## How to Run Locally

1. Clone or download this folder to your computer.
2. Open `index.html` directly in your browser, **or** run a local static server (recommended):

   ```bash
   # Using Python 3
   python -m http.server 8000
   ```

   Then visit `http://localhost:8000` in your browser.

## How to Deploy on GitHub Pages

1. Create a new public repository on GitHub (e.g., `portfolio` or `tpriyanshu482-sun.github.io`).
2. Initialize Git in your project folder and push your files:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/tpriyanshu482-sun/<your-repo-name>.git
   git push -u origin main
   ```

3. On GitHub, go to **Settings → Pages**.
4. Under **Source**, select **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait 1–2 minutes for GitHub Pages to build. Your live site URL will appear at the top of the **Pages** settings page.
