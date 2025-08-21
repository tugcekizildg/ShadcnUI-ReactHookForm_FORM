# Form UI with Shadcn UI, React Hook Form & Zod

A modern and accessible form interface built with **[Shadcn UI](https://ui.shadcn.com/)**, **[React Hook Form](https://react-hook-form.com/)**, and **[Zod](https://zod.dev/)**.  
This project demonstrates form validation, error handling, and reusable UI components for scalable applications.

---

## 🚀 Features

- ⚡ Built with **React + TypeScript**
- 🎨 UI components styled with **Shadcn UI**
- ✅ Form handling powered by **React Hook Form**
- 🔒 Schema validation with **Zod**
- 🌙 Supports light & dark theme (via `next-themes`)

---

## 🛠️ Tech Stack

- **Framework:** React Vite
- **UI Library:** Shadcn UI
- **Form Handling:** React Hook Form
- **Validation:** Zod
- **Styling:** Tailwind CSS
- **Toaster:** Sonner

## 📸 Screenshots

### 🖥️ Desktop View

<p align="center">
  <img src="./ReactHookFormDesktopSc.png" alt="Form UI Desktop" width="700"/>
</p>

---

### 📱 Mobile View

<p align="center">
  <img src="./ReactHookFormMobileSc.png" alt="Form UI Mobile" width="300"/>
</p>

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x';
import reactDom from 'eslint-plugin-react-dom';

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
