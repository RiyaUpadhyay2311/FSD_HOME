import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  //useState it returns the array [1, not a value its a function]
  let [counter, setCounter] = useState(15)

  // let counter = 25;

//Interview Question
  let addValue =()=>{
     if(counter >=0){
        // counter = counter+1;
        // counter = counter+1;
        // counter = counter+1;
        // counter = counter+1; 
        // if i done this the counter will inc with only one bcz the setCounter will done the work in a batches
        //  same kaam ho rha isliye ek baar hi ek jaisa hi treat krre
        //..Agar sch mein aisa krna ho to

        //setCOunter have a call back fn

        setCounter(preCounter => preCounter+1)
         setCounter(preCounter => preCounter+1)
          setCounter(preCounter => preCounter+1)

        setCounter(counter)
     }
  }








//Sahi vala:-
  // let addValue =()=>{
  //    if(counter >=0){
  //       counter = counter+1;
  //       setCounter(counter)
  //    }
  // }
  let decValue = ()=>{
    if(counter >0){
     counter = counter - 1;
        setCounter(counter)
    }
  }

  return (
    <>
    <h1>Riya in Counter</h1>
    <h2>Counter Value : {counter}</h2><br></br>
    <button onClick={addValue}>Add Value</button><br></br>
    <button onClick={decValue}>Decrease Value</button><br></br>
    </>
  )
}

export default App
