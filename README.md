# MetroPass Redesign — UX Case Study & WCAG 2.2 Accessibility Audit

An interactive UX case study and accessibility audit website documenting the redesign of the **MetroPass** mobile transit ticketing application. This project features user research, a 5-participant usability study simulation, a detailed WCAG 2.2 audit with code-remediation comparisons, and a live toggleable Before/After mobile prototype simulator.

👉 **View the Live Project:** Double-click `index.html` or host locally to interact with the simulations.

---

## 📖 Table of Contents
1. [Project Overview](#-project-overview)
2. [User Research & Insights](#-user-research--insights)
3. [Usability Testing & Rainbow Sheet](#-usability-testing--rainbow-sheet)
4. [WCAG 2.2 Accessibility Audit](#-wcag-22-accessibility-audit)
5. [Before vs. After Interactive Prototype](#-before-vs-after-interactive-prototype)
6. [Key Metrics & Reflections](#-key-metrics--reflections)
7. [Installation & Local Run](#-installation--local-run)

---

## 🔍 Project Overview
- **The Challenge**: The original MetroPass mobile web checkout suffered from high abandonment rates, low text contrast, and severe keyboard/screen-reader accessibility blocks.
- **Goal**: Restructure the ticket-buying flow to meet WCAG 2.2 Level AA guidelines, expand touch targets for motor accessibility, and reduce cognitive friction for rushed commuters.
- **My Role**: UX Researcher, Accessibility Auditor, Frontend Engineer.
- **Duration**: 2 Weeks.
- **Stack**: HTML5, Vanilla CSS Grid/Flexbox, JavaScript.

---

## 👥 User Research & Insights
We modeled our research around two primary personas representing core commuter types:
* **Sarah Lin (28, Commuter)**: Focuses on quick, high-speed ticket purchases. Friction point: Multi-step checkout fields and bloated layouts.
* **Arthur Pendelton (67, Accessibility-Reliant)**: Relies on screen zoom and keyboard cues. Friction point: Low color contrast and lack of visible focus highlights.

---

## 📊 Usability Testing & Rainbow Sheet
We simulated usability testing with 5 participants, measuring performance against three key ticket-purchase tasks:
* **Completion Rate**: 40% (Original design)
* **Average SUS Score**: 39.8/100 (Unacceptable UX)
* **Average Time-on-Task**: 4.9 minutes

The findings are synthesized in an **interactive Rainbow Sheet table** within the app showing failure rates across focus visible outlines, keyboard trap triggers, and invalid validation schemes.

---

## ♿ WCAG 2.2 Accessibility Audit
A comprehensive audit identified four primary WCAG violations, remediated directly in the source code:
1. **WCAG 1.4.3 Contrast (Minimum - Level AA)**: Changed ticket selection details contrast ratio from **1.8:1** (using `#475569` on `#1E293B`) to **6.8:1** (using `#F8FAFC`).
2. **WCAG 2.1.1 Keyboard (Level A)**: Replaced non-interactive `<div>` checkout buttons with native `<button>` tags to allow tab-focus and keyboard triggers.
3. **WCAG 2.4.7 Focus Visible (Level AA)**: Restored keyboard focus rings using the CSS `:focus-visible` pseudo-class.
4. **WCAG 3.3.1 Error Identification (Level A)**: Connected error text dynamically to forms using `aria-invalid` and `aria-describedby` attributes.

---

## 📱 Before vs. After Interactive Prototype
Experience the difference inside the built-in **phone simulator**:
- **Before App**: Shows the confusing options, low contrast texts, and tiny buttons (26px height), triggering simulated checkout failures.
- **After App**: Features a 3-step progress bar, 48px touch targets, clear input validation, and a successful barcode confirmation screen.

---

## 🛠️ Installation & Local Run
To run this project locally:

1. Clone this repository:
   ```bash
   git clone https://github.com/zaidi-cj/ux-case-study-transit.git
   cd ux-case-study-transit
   ```
2. Open the file directly:
   - Double-click `index.html` in your file explorer.
3. Or, host it using a simple local server:
   - **Python**: `python -m http.server 8080`
   - **Node.js**: `npx http-server -p 8080`
   - Then open `http://localhost:8080` in your browser.
