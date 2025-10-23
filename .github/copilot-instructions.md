<!-- .github/copilot-instructions.md - guidance for AI coding agents -->
# Copilot instructions for personal-site (Vite + React)

This project is a small React + Vite personal site. The instructions below capture the key facts an AI coding agent needs to be productive editing, adding features, and running the project locally.

1. Project entry points
   - Dev server: `npm run dev` (runs `vite`). See `package.json`.
   - Production build: `npm run build` (runs `vite build`).
   - Preview: `npm run preview` (serves built output).
   - App entry: `src/main.jsx` mounts React into the element with id "root" in `index.html`.
   - Main UI: `src/App.jsx` is the primary component and an example of project structure.

2. Key files and what they imply
   - `package.json` — lightweight dependency set (React 19, Vite) and scripts; no test runner configured.
   - `vite.config.js` — standard Vite setup with `@vitejs/plugin-react`; HMR and JSX support provided by the plugin.
   - `eslint.config.js` — ESLint is configured for `.js`/`.jsx` with React hooks rules and a custom rule: unused vars that start with capital letters are ignored. Follow this pattern when adding new files.
   - `src/index.css` and `src/App.css` — app-level styles; the project uses global CSS files rather than CSS modules or styled-components.

3. Conventions and patterns to follow
   - Files use ESM (`type: "module"` in `package.json`) and React 19 APIs (`createRoot` from `react-dom/client`). Use modern imports/exports.
   - JSX files use `.jsx` extension (not `.js`). Keep that naming when adding components.
   - Assets: SVGs are placed under `src/assets` (see `src/App.jsx` importing `./assets/react.svg`); absolute root imports like `/vite.svg` are used for public assets.
   - Styling: the app uses global CSS files. New styles should go into existing `src/*.css` unless a new component needs its own small stylesheet.

4. Typical developer workflows (commands)
   - Start dev server (HMR): `npm run dev`
   - Build for production: `npm run build`
   - Quick lint: `npm run lint`

5. Helpful examples from the codebase (copy/paste friendly)
   - Mount point (do not change): `index.html` -> `<div id="root"></div>`
   - Root render (do not change): `src/main.jsx`

6. When changing project behavior follow these checks
   - Update `package.json` scripts if you add new dev tasks (keep semver for dependencies).
   - If introducing TypeScript or tests, add appropriate devDependencies and update ESLint (`eslint.config.js`) to include type-aware rules.

7. Integration points & external dependencies
   - No backend or API integrations exist in this repo; changes should be front-end only unless a new backend is intentionally added.
   - Vite plugin `@vitejs/plugin-react` provides JSX transform and Fast Refresh. The `vite` package is overridden to `rolldown-vite` via `package.json` (see `overrides`). Be cautious when updating Vite — the override is intentional.

8. Things to avoid / gotchas observed
   - Tests are not configured. Avoid adding test-only code without a test runner or config.
   - The repo uses `type: "module"` and modern Node tooling; avoid CommonJS `require()` in new files.

9. Small tasks you may be asked to do (examples)
   - Add a new React component: create `src/components/MyComp.jsx`, import its stylesheet if needed, and export default.
   - Add a new asset: put images in `src/assets` and import them relatively (e.g., `import logo from './assets/logo.svg'`).
   - Update styles: modify `src/App.css` or add a new CSS file and import it in the component.

If anything above is unclear or you'd like more details (tests, CI, or branching conventions), tell me what area to expand and I will iterate.
