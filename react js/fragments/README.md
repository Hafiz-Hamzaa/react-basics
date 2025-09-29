# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

----->>> What is Fragments : Allow grouping of multiple elements without extra Node agr normalyy div kai ander wrap kro div extra node add hojai ga

----->>> map method : aik cheez o dosri cheez e convert krna map array method hai array kai data per aik aik iteration hoigi
--->> List rendered kra rahe ho to har item kai sth key bh yani id bh honi chahiye as a key prop
--->> Each child in a list should have a unique "key" prop.
--->> Key prop → React ko batata hai ke kaunsa element unique hai. Agar key na ho to React confuse ho jata hai aur unnecessary re-render karta hai → performance issue + bugs. Key dene se React efficiently sirf wahi element update karega jo change hua hai.
---->>> Conditional Rendering : Rendering Code based on certain condition -->> use if-else , ternary , logical
--->> allow for dynasim
