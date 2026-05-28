# Vishwas N Nellikoppa - Full Stack Web Developer Portfolio

A sleek, high-contrast, premium dark mode developer portfolio website built using **React**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**. Featuring a custom HTML5 canvas kinetic particle constellation network, a highly interactive custom spring-based cursor tracking system, and responsive, premium dark glassmorphic layouts.

## 🚀 Key Features

*   **Matte Pitch-Black Theme**: Designed with an absolute black (`#000000`) canvas context to deliver maximum visual contrast, allowing modern typography and interactive UI accents to pop.
*   **Kinetic Particle Network**: Full-screen HTML5 Canvas constellation simulator featuring autonomous particle drift, real-time custom mouse attraction/swirl force field interactions, and custom translucent connection lines.
*   **Interactive Custom Cursor System**: A dual-element cursor (Emerald Green inner dot and Cyan-Blue outer ring) with smooth spring-physics trail tracking. Automatically transforms into an ultra-faint ghost ring on button/link hovers and morphs into a capsule with a `"VIEW"` tag on project card hovers.
*   **Structured Project Cards**: Projects (CampusMart, AI Receptionist, MicroInternship) organized around the STAR methodology to emphasize backend pipelines, machine learning models, and automation workflows.
*   **Glassmorphic Sections**: Handcrafted grid cards using semi-transparent pure black layouts (`bg-black/50`) accented with subtle borders (`border-white/10`) and backdrop-blur styling.

---

## 🛠️ Performance & UX Optimizations

1.  **GPU Hardware Acceleration**: Integrated CSS hardware acceleration (`transform: translate3d(0, 0, 0)`, `will-change: transform`, and `backface-visibility: hidden`) across the custom cursor elements and the particle canvas for sub-pixel smooth rendering.
2.  **RequestAnimationFrame (rAF) Throttling**: The mouse listener throttles cursor state updates using `requestAnimationFrame` to target exactly 60 FPS, reducing unnecessary re-render cycles.
3.  **Particle Connection Optimization**: Decreased the maximum connection threshold (`maxDistance`) to `75px`, significantly lowering draw/line calculation overhead on the CPU.
4.  **Pointer-Events Transparency**: Explicitly set `pointer-events: none` on the background canvas and custom cursor layers so they never intercept, delay, or block native click events on links and buttons.

---

## 📂 Project Structure

```text
portfolio/
├── public/
│   ├── favicon.svg          # Portfolio favicon
│   └── icons.svg            # Custom SVG vectors
├── src/
│   ├── assets/              # Static media assets
│   ├── App.css              # Custom React local overrides
│   ├── App.jsx              # Core React components, canvas logic, and cursor physics
│   ├── index.css            # Global CSS, typography, scrollbars, and GPU classes
│   └── main.jsx             # React DOM entry point
├── eslint.config.js         # ESLint configuration
├── index.html               # Main entry HTML template
├── package.json             # NPM dependencies & task runners
└── vite.config.js           # Vite compiler & Tailwind CSS v4 compiler setup
```

---

## ⚙️ Development & Local Setup

### Prerequisites
*   [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
*   [NPM](https://www.npmjs.com/) (v9.0.0 or higher)

### Setup & Run
1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/Vishuu11/portfolio.git
    cd portfolio
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open `http://localhost:5173/` in your browser.

4.  **Compile Production Build**:
    ```bash
    npm run build
    ```
    Yields optimized production static files inside the `dist/` directory.
