import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Riya from './chai'

// function App() {
//   return (
//     <h1>React with vite </h1>
//   )
// }


function App() {
  const username = "riya upadhyay"
   return (
    <>
    <Riya/>
    <h1>Many tags in one element {username}</h1>
    <h2>HELLO MANY TAGS</h2>
    </>
      
      
  )
 }
export default App
