import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 const [color, setColor] = useState('olive');

  return (
  

   <div className="w-full h-screen duration-150" style ={{backgroundColor: color}}> 

   <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
   <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
    <button onClick={() => setColor("red")} 
    className="outline-none px-4 py-1 rounded-full text-white shodow-lg" style={{backgroundColor:"red"}}>Red</button>
        <button onClick={() => setColor("Yellow")} 
        className="outline-none px-4 py-1 rounded-full text-white shodow-lg" style={{backgroundColor:"Yellow"}}>Yellow</button>

    <button onClick={() => setColor("Pink")}
     className="outline-none px-4 py-1 rounded-full text-white shodow-lg" style={{backgroundColor:"Pink"}}>Pink</button>
    <button onClick={() => setColor("White")}
    className="outline-none px-4 py-1 rounded-full text-white shodow-lg" style={{backgroundColor:"White"}}>White</button>
    <button onClick={() => setColor("purple")}
    className="outline-none px-4 py-1 rounded-full text-white shodow-lg" style={{backgroundColor:"Purple"}}>Purple</button>

   </div>
     </div>
     </div>
  //  pixel on x axis


 
  )
}

export default App
