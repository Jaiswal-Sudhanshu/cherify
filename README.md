<div align="center">
  <br />
  <h1>🖥️ Cherify</h1>
  <p>
    <strong>A high-performance, production-grade ASCII image generation engine.</strong>
  </p>
  <p>
    <a href="https://cherify.vercel.app/"><b>View Live Deployment</b></a>
  </p>
  <br />
</div>

## 📌 Overview

**Cherify** is an advanced, client-side web application designed to transform standard images into meticulously detailed ASCII art. Engineered with a focus on absolute performance and typographical fidelity, the application leverages raw HTML5 Canvas processing to perform per-pixel luminance mapping in real-time. 

Far from a simple novelty script, Cherify is built with a scalable architecture, a polished modern aesthetic, and zero reliance on heavy CSS libraries. It natively supports export functionalities for TXT, inline-styled HTML, PNG, and SVG formats.

## 🚀 Live Demo

**Experience the engine live:** [https://cherify.vercel.app/](https://cherify.vercel.app/)

## ✨ Core Capabilities

- **Ultra-Fidelity Photorealistic Engine:** Push outputs up to 500px in resolution with font sizes as small as 2px, creating ASCII grids so dense they replicate high-definition photography.
- **Dynamic Chromatic Mapping:** Support for both classic monochromatic shading and 1:1 RGB pixel color replication.
- **Parametric Controls:** Real-time algorithmic adjustments including Contrast, Brightness, and Character Density Thresholding.
- **Instantaneous Export Layer:** Seamlessly copy output to your clipboard or download directly as `.txt`, `.html`, `.png`, or `.svg` architectures without server round-trips.
- **Curated Rendering Profiles:** Hot-swappable algorithm presets (`Standard`, `Retro Green`, `Dense`, `Cinematic`, and `Photorealistic`) allowing for instant style adaptation.
- **Premium Terminal UI:** A custom-engineered, CSS-variable-driven interface supporting instantaneous Light/Dark environment toggles over a deep slate and emerald green palette.

## 🏗️ Technical Architecture

Cherify is built utilizing a strict, type-safe stack designed for maintainability and edge-network deployments:

- **Framework:** React 18
- **Build Tool:** Vite (Optimized for ultra-fast HMR and minified bundle sizes)
- **Language:** TypeScript (Strict Mode enabled)
- **Styling:** Modular Vanilla CSS (No bloated frameworks; deep usage of CSS tokens and glassmorphism properties)
- **DOM-to-Image:** `html-to-image` dependency for pure client-side rasterization of DOM layouts.

## ⚙️ Local Development

To run the Cherify engine on your local development environment:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Jaiswal-Sudhanshu/cherify.git
   cd cherify
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Initialize the local server:**
   ```bash
   npm run dev
   ```

4. **Compile for production:**
   ```bash
   npm run build
   ```

## 👨‍💻 Engineering & Authorship

Developed and engineered by **Sudhanshu Jaiswal**.

- **GitHub:** [@Jaiswal-Sudhanshu](https://github.com/Jaiswal-Sudhanshu)
- **Production URL:** [https://cherify.vercel.app/](https://cherify.vercel.app/)

---

<div align="center">
  <sub>Built with precision. 2026.</sub>
</div>
