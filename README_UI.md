# JAY-bot UI Kit

This folder contains a TypeScript + Tailwind based UI kit for a professional AI chatbot front-end.

Quick start (install Tailwind + dependencies):

```bash
npm install -D tailwindcss postcss autoprefixer
npm install framer-motion react-icons
npx tailwindcss init
```

Add to your `index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Then import `src/ui/AppUI.tsx` into your app to preview the UI components.

Notes:
- Components use Framer Motion for simple animations.
- ThemeProvider toggles `dark` class on `document.documentElement` for Tailwind dark mode support.
