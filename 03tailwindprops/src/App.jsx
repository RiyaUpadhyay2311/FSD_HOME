import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Crads from './Crads'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='bg-green-700 text-black p-2 rounded-xl w-80 mb-4'>
        Tailwind test
      </h1>

     <Crads text="Card 1" bnt_text ='Click me'/>
     <Crads text="Card 2" bnt_text='Submit me'/>
    </>
  )
}

export default App
