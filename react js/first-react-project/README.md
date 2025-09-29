# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


// ------------>>>  Designed Notes by Hamza

---------------------------->>>>>>>>>>>> Complete React & Redux Course
------------->> Introduction to React
---> What is React : React aik JS ki library hai or ye library Facebook ne bnai hai 2011 Software Engineer Jordan Walke ne .library smjo kisi ne bohat sara code functionality rkhi hoi hai bs hame usko use krna hai jese Books ki library hai bohat sari books me knowledeg hai bus hame us ko read krna hai pehle se knowledge dhoondne ki zaroorat nh hai. React sbse popular hai industry me or sb se bara faida company ka ye hota hai kai SPA(Single Page Application) bnai.

---> What is SPA : Jb ap kisi dosre page me navigate krte hai to apki website pori reload hoti hai mtlb jese dosre page me navigation hoi server per wapis request gai lekin ye SPA me aisa nh hota apki request sirf aik hi bar server per jati hai mtlb sirf bar HTML pora page hota hai website reload nh hoti or agr kahi apne kuch cheez change bh kri to sirf wohi content ya wohi part update hota hai pori refresh nh hoti website

---> Problems with JS : JS aik vanilla code hai smjo hame har aik aik cheez ko define krna parta hai React aik simpler mental model hai ab ye mental model kia mtlb dekho agr hame aik switch on krna hai to ham bs us switch ko on krdegai ye simple mental model hai but JS nh hai aisi koi bole ap nh ap pehel ye diodes connect kro phr ye wire connect kro phr apka switch on hoga React bs apko desired state deta hai us btn kai peeche kia kia wiring hai us se apko koi sarokar nh hai yehi hai simple mental model

---> Advantages of React: React me bari achii baat kai DOM ka khyl khud krta hai JS me hame pehle select krna dhoondna phr usper action lgana DOM ko update krna sb kuch khud se krna parta tha React bhai sab ne bola kai iski zimidari me luga me khud hi select kroga or DOM ko bh khud update krna mera kaam hai is se cheeze asan hojati hai time bh save hota hai or efficient bh

---> JS VS React : JS is imperative mtlb hame har aik aik step ko define krna pare ga jb jaker ham us destination tk phonche gai gai but React is Declarative bus ap apni desired UI state socho baqi uskai steps kia hogai wo mera kaam hai 

---> Introduction to Components : Components smjo aik choote chotte blocks hai jese ghr jb bnta hai to bohat sare chotte chotte blocks hote hai ham unko combine krkai aik ghr banadete hai isi trah website me bh ham small small components bandete hai or pr ham usko apne root componenet me combine krdete hai App Component hota hai root is se hamara code reusable bn jata hai organzied bh hojata hai modular bh  

------------>>> Create a React APP
----->>> What is IDE
----->>> Set up VS Code
---->>> Install Node JS : ab ap soch rahe hogai kai Node JS to backend me use hoti hai is se hamara kia faida dekho node js se ham apna server chlate hai or apni website serve krte hai bs abhi iska yehi kaam hai or react ka server chlane kai liye ham agr vite se hamne create kia hai to ham likhe gai : npm run dev ye server launch krdega or agr ham ne CRA se react app create ki to likhegai npm start
---->> Facebook ne pehle hame officialy tool dia tha CRA is se ham React kai project create krte thai but aj aik modern tool agya hai uska name vite ab ham is se react app create kregai 

---->> Why use vite modern tool : sbse bada faida Hot Reloading ka CRA me Jab tu code change karta hai, to poori app reload hoti hai ya hot reload me delay hota hai. Vite me tu sirf Button.jsx update kare, to sirf wahi update hota hai — baaki app untouched rehti hai.
Faster feedback → Faster development foran app server per 1s me open hojati hai

---------->>> Create a React App using : npm create vite@latest
------>>> Undesrtanding The Project Structure
node_modules/ Saare dependencies (like React, Vite, etc.) ka actual code — mat chuo isko manually.
src/ Tumhara main code yahan hota hai: components, pages, logic, styling — sab kuch.
src/App.jsx Tumhara main app component — saare components isi ke andar render hote hain (like a root layout).
src/main.jsx App ko HTML DOM ke andar inject karne ka kaam karta hai (ReactDOM.createRoot() yahan hota hai).
public/ (agar ho) Static files jo bina processing ke browser ko serve ki jati hain — like favicon.ico, robots.txt.
package.json/ Saare dependencies, scripts, project name/version — yeh React app ka DNA hai.
vite.config.js / Vite ka config file — yahan se plugins, paths, optimizations handle karte hain (advance level).
package lock.json / Exact dependency versions lock karta hai taake har machine me same versions install ho.

------>>> Creating a React Components
--->> File Extension
--->> What is JSX : JavaScript Xml iskai ander jo xml hai wo html ki trah to dekhta hai but ye html nh jsx hai mtlb ye sb cheeze js me hi convert hojati hai js me ham direct html nh likh skte thai but react declarative hai isko hame kuch nh btana prta bs yad rahe ye html nh hai jsx hai

----->> Class VS Functional Components : Ham Functional Componenets hi bnai gai Class nh 
---->>> Exporting Componenets : isme ham components export krte hai or APP kai ander import krte hai but APP ko kon kr rha hai import wo hai main.jsx ye app ko render kr rha hai or hamare jitne componenets hai ham App kai ander render kr raha hai
---->>> Default Export : export a single component
---->>> Named Export : allowed multile export but special syntax {}
---->> Dynamic Coomponents : JSX allowed krta hai Interactivity UI kai liye dynamic bh use krkste hai usko use krne liye {} iksa use krna hoga or ye variables , functions etc. hoskte hai
---->> Resuable Components : aik component ko bar bar reuse krskkte hai
---->> Add styling use style = {{}}