# Tushar Kanti Ray — Personal Portfolio

[![Live Demo](https://img.shields.io/badge/Demo-Live%20Site-brightgreen?style=flat-square)](https://tushar-k-ray.github.io/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

A clean, responsive, and minimalist developer portfolio website for **Tushar Kanti Ray**, Computer Science and Engineering student at Assam University. Designed with a modern editorial aesthetic, a terminal-inspired hero card, and built with zero build tools or dependencies using vanilla HTML, CSS, and JavaScript.

🌐 **Live Site:** [https://tushar-k-ray.github.io/](https://tushar-k-ray.github.io/)

---

## Preview

![Tushar Kanti Ray portfolio website preview](docs/preview.png)

---

## 🌟 Key Features

- **⚡ Zero Build Tools / Pure Vanilla:** Fast, lightweight, and loads instantly without any package managers, bundlers, or heavy frameworks.
- **📱 Responsive & Accessible:** Fluid layout optimized for all screen sizes (desktop, tablet, mobile) with accessible mobile navigation toggle (`aria-expanded`).
- **💻 Terminal-Themed Hero:** Code-styled terminal component showcasing technical background, education, and interests.
- **🎨 Editorial & Modern Design:** Typography powered by *Manrope* and *DM Mono*, paired with a subtle earthy color scheme and smooth scrolling navigation.
- **📂 Structured Content Sections:**
  - **About:** Background, learning journey, and education status.
  - **Skills / Toolkit:** Core languages, algorithms, web technologies, and developer tooling.
  - **Projects:** Featured work with direct links, technology tags, and repository references.
  - **Contact:** One-click email and direct links to GitHub and LinkedIn.

---

## 🛠️ Built With

- **HTML5:** Semantic markup structure (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- **CSS3:** Modern CSS Grid, Flexbox, custom CSS variables, media queries, and smooth scrolling.
- **JavaScript (ES6+):** Lightweight DOM manipulation for mobile navigation toggle and dynamic year in the footer.
- **Typography:** [Manrope](https://fonts.google.com/specimen/Manrope) & [DM Mono](https://fonts.google.com/specimen/DM+Mono) via Google Fonts.

---

## 📁 Project Structure

```text
tushar-portfolio/
├── index.html        # Main HTML structure and semantic markup
├── style.css         # Custom styling, responsive layouts, and typography
├── script.js         # Mobile navigation toggle, project filter, and resume modal
├── favicon.svg       # Site favicon
├── LICENSE           # MIT License
└── README.md         # Project documentation and setup guide
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/tushar-k-ray/tushar-k-ray.github.io.git
cd tushar-k-ray.github.io
```

### 2. Run Locally

Because the project is built with vanilla web technologies, no installation (`npm install`) or build step is required.

- **Option A (Direct):** Double-click `index.html` or open it directly in your browser:
  ```bash
  # Linux
  xdg-open index.html

  # macOS
  open index.html
  ```

- **Option B (Local Dev Server):** Run a lightweight local HTTP server:
  ```bash
  # Using Python 3
  python3 -m http.server 8000
  ```
  Then visit `http://localhost:8000` in your web browser.

---

## 🚢 Deployment

This site is configured for **GitHub Pages**:

1. Push your changes to the `main` branch:
   ```bash
   git add .
   git commit -m "Update portfolio content"
   git push origin main
   ```
2. In the repository settings on GitHub, navigate to **Settings → Pages**.
3. Under **Build and deployment**, ensure **Source** is set to **Deploy from a branch** with branch `main` and folder `/ (root)`.
4. Your site will automatically be published at [https://tushar-k-ray.github.io/](https://tushar-k-ray.github.io/).

---

## ✏️ Customization

To personalize this portfolio for yourself:

1. **Information & Links:** Edit [`index.html`](file:///home/tushar/Project/tushar-portfolio/index.html) to update your name, bio, education, skills, project links, and social URLs.
2. **Styling & Colors:** Modify CSS variables in `:root` inside [`style.css`](file:///home/tushar/Project/tushar-portfolio/style.css):
   ```css
   :root {
     --bg: #f7f8f6;
     --ink: #18221e;
     --muted: #68736d;
     --line: #dce2dc;
     --green: #b9f36a;
     --dark: #18231e;
   }
   ```
3. **Interactivity:** Adjust [`script.js`](file:///home/tushar/Project/tushar-portfolio/script.js) for additional custom behaviors or animations.

---

## 📬 Contact & Connect

- **Email:** [tusharray01@gmail.com](mailto:tusharray01@gmail.com)
- **GitHub:** [@tushar-k-ray](https://github.com/tushar-k-ray)
- **LinkedIn:** [Tushar Kanti Ray](https://www.linkedin.com/in/tushar-kanti-ray-361210335/)

---

## 📄 License

This project is open-source and free to use under the [MIT License](https://opensource.org/licenses/MIT).
