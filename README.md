**NextByte Studio Frontend Web Development Internship:**

Official repository for my 7-week Frontend Web Development Internship at **NextByte Studio**. The project evolved from a multi-page layout into an accessible, responsive capstone portfolio deployed directly on **GitHub Pages**.

**Live Demo:**
- **GitHub Pages:** https://muhammadsamar1042.github.io/nextbyte-frontend-internship/
- **Repository:** https://github.com/muhammadsamar1042/nextbyte-frontend-internship

**Project Structure:**
- `index.html` — Home page with hero CTA, `banner.jpg` workspace preview, and capability cards
- `about.html` — Background, internship focus, and technical stack overview
- `services.html` — Interactive project highlights with keyboard-friendly controls
- `contact.html` — Client-side contact/application form demo (`localStorage` only; no secrets or private data)
- `style.css` — Shared stylesheet with responsive layout, `:focus-visible` states, overflow protection, and cosmic black-hole backdrop
- `script.js` — Defensive DOM logic for project highlights, image fallback, and form demo validation
- `banner.jpg` — Root-level workspace preview image

**Week 5: Multi-Page Architecture:**
- Built connected pages with shared navigation, cards, and footer styling.
- Verified relative links and root-level asset paths for local and static hosting.

**Week 6: Accessibility & Quality Assurance:**
- Added skip-to-content links, descriptive `alt` text, `aria-label` landmarks, `aria-current="page"`, and visible `:focus-visible` outlines.
- Enforced heading hierarchy (`h1` -> `h2` -> `h3`), prevented horizontal overflow, and added defensive DOM/image fallback handling.

**Quality Checklist:**
- [x] Meaningful `alt` text, navigation labels, skip link, and `aria-current="page"` verified
- [x] Keyboard-friendly controls (`Tab` / `Enter`) and visible `:focus-visible` states implemented
- [x] Heading order checked across pages with zero console errors or broken internal links
- [x] Horizontal layout overflow prevented across desktop and mobile viewports

**Week 7: Capstone Build:**
- Delivered a responsive multi-page portfolio (`index.html`, `about.html`, `services.html`, `contact.html`) reusing Weeks 1–6 quality standards.
- Added clear calls to action and a client-side application/contact form demo without backend storage, API keys, or private data.
- Deployed directly via GitHub Pages (`main` branch, `/ (root)`) and linked the verified live URL above.

**How to Run:**
Clone or download the full repository so all files remain together in the root folder, then open `index.html` in a browser or visit the live GitHub Pages URL.

**Intern:** **Muhammad Samar**  
**Company:** **NextByte Studio**
**Repository:** **https://github.com/muhammadsamar1042/nextbyte-frontend-internship**
