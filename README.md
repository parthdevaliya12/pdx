# Parth Devaliya — Personal Developer Portfolio

A personal developer portfolio for **Parth Devaliya** (MCA student & Full Stack Developer) built with **React**, **Tailwind CSS v4**, and **Vite**, preserving the clean structure and responsive sidebar layout of the MyResume template.

---

## Tech Stack

- **Frontend:** React 19, JSX
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + custom CSS variables (`src/index.css`)
- **Build Tool:** Vite 6
- **Animations & Icons:** AOS (`aos`), `typed.js`, Bootstrap Icons (`bootstrap-icons`)
- **Contact Form:** Web3Forms (`https://api.web3forms.com/submit`) with client-side validation

---

## Features & Sections

- **Fixed Sidebar Navigation (`Navbar.jsx`)**: Desktop icon pills with hover label expansion, mobile slide-out drawer toggle, smooth scrolling, and active section scrollspy.
- **Hero (`Hero.jsx`)**: Full-screen hero banner (`/IMG20261111110341.jpg`) with `Typed.js` role cycling (`Full Stack Developer`, `Software Developer`, `MERN Stack Developer`) and social links.
- **About & Stats (`About.jsx`, `Stats.jsx`)**: Biography, academic overview, personal details, and intersection-triggered animated counters (`3+ Production Apps`, `9.2 Current MCA CGPA`, `10+ Technologies`, `100% Commitment`).
- **Skills (`Skills.jsx`)**: Category filtering (`All Tech`, `Frontend`, `Backend & DB`, `Workflow & Cloud`) with animated progress bars displaying real experience descriptors.
- **Education (`Resume.jsx`)**: Chronological academic timeline covering **MCA** (Kadi Sarva Vishwavidyalaya) and **BCA** (Saurashtra University).
- **Portfolio (`Portfolio.jsx`)**: Category filter tabs (`All`, `Full-Stack`, `AI & FinTech`, `E-Commerce`), hover overlays, keyboard-navigable Lightbox image preview, and a Project Details modal with live demo & GitHub links (`Prose`, `SpendIQ`, `Nexiq`, `Esvio`, `TeleMart`, `AirWell`).
- **Certifications (`Certifications.jsx`)**: 14 verified certifications (AWS Forage, Deloitte Forage, Quantium Forage, IBM SkillsBuild, HackerRank, Infosys Springboard, be10X, MindLuster, LearnTube.ai, Learn More Pro, StackDot / StackCode) with clickable certificate image previews.
- **Contact & Footer (`Contact.jsx`, `Footer.jsx`, `ScrollToTop.jsx`)**: Location & availability info cards, one-click email copy, validated Web3Forms contact form, footer social links, and scroll-to-top button.

---

## Project Structure

```text
MyResume/
├── public/
│   ├── IMG20261111110341.jpg        # Hero background image
│   └── logo.png                     # Favicon / personal monogram
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── profile-img.jpg      # About section avatar
│   │       ├── projects/            # Project screenshots (Prose, SpendIQ, Nexiq, Esvio, TeleMart, AirWell)
│   │       └── *.jpeg               # Certificate images
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ScrollToTop.jsx
│   │   └── SectionTitle.jsx
│   ├── data/
│   │   ├── certifications.js
│   │   ├── education.js
│   │   ├── personal.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Hero.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Resume.jsx
│   │   ├── Skills.jsx
│   │   └── Stats.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended) and npm

### Installation & Development

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:5173)
npm run dev
```

### Production Build

```bash
# Build optimized production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Customization

- **Personal details, social links & stats:** Edit [src/data/personal.js](src/data/personal.js)
- **Education entries:** Edit [src/data/education.js](src/data/education.js)
- **Skills & categories:** Edit [src/data/skills.js](src/data/skills.js)
- **Projects & screenshots:** Edit [src/data/projects.js](src/data/projects.js)
- **Certifications & certificate images:** Edit [src/data/certifications.js](src/data/certifications.js)
- **Theme colors & fonts:** Update `--accent-color`, `--heading-font`, `--display-font`, and `--default-font` in [src/index.css](src/index.css) (and Google Fonts `<link>` in [index.html](index.html))

---

## Contact

- **Portfolio:** [parthdevaliya.vercel.app](https://parthdevaliya.vercel.app)
- **GitHub:** [github.com/parthdevaliya12](https://github.com/parthdevaliya12)
- **LinkedIn:** [linkedin.com/in/parthdevaliya12](https://linkedin.com/in/parthdevaliya12)
- **Email:** parthdevaliya.official@gmail.com
