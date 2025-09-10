# 💼 Portfolio Website

A personal **portfolio website** built with **React + Vite** to showcase my frontend projects, skills, and resume.  
It features a clean, responsive design with both **Light Mode** and **Dark Mode** support.

---

## ✨ Features

- 🌗 Light / Dark theme toggle
- 🖥️ Responsive design (desktop & mobile)
- 📂 Projects showcase (To-Do App, Weather App, and more)
- 📑 Resume download button (PDF)
- 🔗 Quick links to GitHub, LinkedIn, and email

---

## 📸 Screenshots

### Light Mode

![Light Mode](./screenshots/light-mode.png)

### Dark Mode

![Dark Mode](./screenshots/dark-mode.png)

---

## 🧰 Tech Stack

- React (with Hooks)
- Vite
- CSS (custom)
- Git & GitHub
- Netlify (for deployment)

---

## ▶️ Run Locally

Clone the repo and run locally:

    git clone https://github.com/danish-hussain-dev/portfolio-website.git
    cd portfolio-website
    npm install
    npm run dev

---

## 🌐 Live Demo

--- https://danish-portfolio-website.netlify.app/

## 📁 Project Structure

    src/
      assets/
        Danish-Hussain-Resume.pdf   # resume for download
      components/
      pages/
      styles/
    screenshots/
      light-mode.png
      dark-mode.png
    index.html
    package.json

---

## 📄 Resume

A downloadable resume (PDF) is available on the website via a "Download Resume" button.  
Implementation (inside your React component):

    import cv from './assets/Danish-Hussain-Resume.pdf';

    <a href={cv} download>
      <button className="hover">Resume</button>
    </a>

---

## 📬 Contact

- GitHub: https://github.com/danish-hussain-dev
- LinkedIn: https://www.linkedin.com/in/danish-hussain-385b75209/
- Email: danishhusain969@gmail.com

---
