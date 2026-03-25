# 🍅 Pomodoro Focus

Welcome to **Pomodoro Focus**! This is a beautifully designed, retro-pixel-themed productivity application built to help users manage their time effectively using the Pomodoro Technique. 

It is designed to be lightweight, lightning-fast, and visually engaging—proving that productivity tools don't have to be boring!

## 🌟 Project Overview

**Pomodoro Focus** is a Single Page Application (SPA) built entirely with vanilla web technologies. The core objective of this project was to create a seamless, state-driven application without relying on heavy frontend frameworks like React or Vue. 

It features a custom "aesthetic" UI/UX inspired by retro 8-bit games, utilizing custom CSS animations, CSS variables for strict color theming, and the Web Audio API for synthesized notifications.

## ✨ Key Features

- **Lightning Fast SPA Navigation:** The app transitions instantly between the Welcome, Settings, and Timer screens using DOM manipulation and CSS class toggling, eliminating page reload times.
- **Customizable Intervals:** Users can select from standard productivity intervals (25/5, 30/10, 45/15, 60/20) to suit their workflow.
- **Dynamic State Management:** The app automatically tracks user progress, transitioning between "Work Time" (💻) and "Break Time" (🍪), and tracks total completed sessions (e.g., "Session 1 of 4").
- **Interactive CSS Animations:** During breaks, a visual cookie illustration smoothly transitions from whole to crumbs to sparkles, tied directly to the mathematical progress of the timer countdown.
- **Synthesized Audio Notifications:** Uses the native JavaScript `AudioContext` API to generate distinct, programmatic sound alerts:
  - *Work End:* A cheerful, ascending 3-tone chime.
  - *Break End:* A sharp, urgent double-beep to refocus.
- **Responsive & Thematic UI:** Features a strict pastel color palette, retro fonts (`Press Start 2P`, `VT323`), CSS grid backgrounds, and custom UI components (pills, cards, 3D buttons) built entirely from scratch without CSS frameworks like Tailwind or Bootstrap.

## 🛠️ Tech Stack

This project deliberately avoids heavy dependencies to showcase a strong fundamental understanding of core web technologies:

- **HTML5:** Semantic structuring and single-page layout.
- **CSS3:** Advanced styling, CSS Variables (Custom Properties) for theme management, Flexbox/Grid for layout, and `@keyframes` for animations.
- **Vanilla JavaScript (ES6+):** 
  - DOM manipulation and event handling.
  - `setInterval` based accurate timekeeping.
  - Native `AudioContext` for procedural sound generation.

## 🚀 How to Run Locally

Because this project uses vanilla HTML, CSS, and JS, no complex build steps or installations (like `npm install`) are required!

1. Clone or download this repository to your local machine.
2. Open the project folder.
3. Simply double-click the `index.html` file to open it in any modern web browser.
*(Alternatively, you can serve it via a live server extension in your code editor).*

## 🧠 Technical Highlights for Recruiters

- **State Management:** The timer logic handles complex state transitions (running vs. paused, work mode vs. break mode, session counting) cleanly within a single JavaScript closure.
- **Performance:** By utilizing the SPA architecture (hiding/showing DOM nodes instead of routing), the app achieves zero-latency navigation.
- **No External Assets for Audio:** Instead of loading `.mp3` files which cost bandwidth, the app uses JavaScript's `AudioContext` to synthesize sine and square wave frequencies on the fly.
- **Maintainable CSS:** The stylesheet is heavily organized using BEM-inspired class naming conventions and CSS Variables at the `:root` level, making it incredibly easy to re-theme the entire app by changing just a few hex codes.

---
*Stay focused, stay cute!* 🍅