import React from 'react'
import ReactDOM from 'react-dom/client'
import { createRoot } from 'react-dom/client';
import './index.css'
import App from './App';
import { StrictMode } from 'react'
//custom react

// const anotherElement = (
//   <a href ="https://google.com" target ="_blank">Visit Google</a>
// )



// /// ..As in CUSTOM_REACT humne kuch bhi kr liya obj ka naam type proops but yaha nahi kr skte hume 
// //React ke hisab se krna pdega

// //..By using react.createElement
// /*{
// expected your tag
// object:- properties 
// direct text
// }*/ 

// const ReactElement = React.createElement(
//       'a',
//       {href : 'https://google.com',target:'_blank'},
//       'click me to visit google by vite'
// )





// ReactDOM.createRoot(document.querySelector('#root')).render(
//     ReactElement
// )


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
