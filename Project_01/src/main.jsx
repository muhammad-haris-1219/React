// import App from './App.jsx'
import App from './MiniProject.jsx'


// import { createRoot } from 'react-dom/client'
// import { StrictMode } from 'react'
// createRoot(document.getElementById('root')).render(
//       <App />
// )

import React from 'react'
import ReactDom from 'react-dom/client'
import CurrencyCard from './MiniProject.jsx'


// let i;
// function Abc() {
//   return (
//     <>
//       <h1>Muhammad Haris|| {i = prompt()}</h1>
//     </>
//   )
// };

// let customElement = React.createElement(
//   'a',
//   {
//     href: 'https://github.com/muhammad-haris-1219/DA-SQL-Project',
//     target: '_blank'
//   },
//   'Click Me',
//   i
// );



ReactDom.createRoot(document.getElementById('root')).render(
  // Abc()
  // customElement
  <React.StrictMode>
    <CurrencyCard/>
    {/* <App /> */}
    {/* <Abc /> */}
  </React.StrictMode>
)
