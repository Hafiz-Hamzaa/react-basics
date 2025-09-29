# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

--->>> Props
-->> 🔑 Props Definition (aur easy words me):
“Props ek mechanism hai jisme parent component child ko data bhejta hai attributes ke zariye, aur child usko function ke parameters (props object) se receive karke render karta hai.”

🔹 CSS Modules solution
CSS Modules har component ki CSS ko local banata hai.
Tum Card.module.css banate ho → aur usko import styles from './Card.module.css' karte ho.
Ab tum className={styles.card} likhoge → React khud ek unique class name bana dega jaise: