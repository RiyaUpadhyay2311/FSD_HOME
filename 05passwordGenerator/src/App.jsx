import { useState ,useCallback,useEffect,useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
   //length tracker
   const[length, setLength] = useState(8)//default value 8

   //forNumber checkbos
   const[numberAllowed, setNumberAllowed] =useState(false)

   //character
   const[charAllowed, setCharAllowed] = useState(false)


   //for input password generatoe
   const[password, setPassword] =useState("")//as we are generating the password so not use any default

   //useref hook
   const passwordRef = useRef(null)//default value

   const passwordGenerator = useCallback( ()=>{
     let pass = "";
     let str="ABCDEFGHIJKLMNOPQRSTabcdefghijklmnopqrstuvwxyz"
     if(numberAllowed) str+= "0123456789"
     if(charAllowed) str+="@#$%&*(){}[]+=_"
     for(let i =0;i<length;i++){
               let char = Math.floor(Math.random()* str.length + 1);
              pass += str.charAt(char);
     } 

     setPassword(pass);//this is the funtion
     //useCallback(fun,dependecies)


   },[length,numberAllowed,charAllowed,setPassword]//these are the dependencies
   )
    

   //useRef for Copy button

   const copyPasswordToClipboard = useCallback(() =>{
    passwordRef.current?.select()//copy pe click krne ke baad ligth blue color se text copy hona dikhta hai, ? for agr password null hua to
    passwordRef.current?.setSelectionRange(0,3)//range mein hi copy content
    window.navigator.clipboard.writeText(password)
   } , [password])









   useEffect(()=>{
    passwordGenerator()
   },[length,numberAllowed,charAllowed,passwordGenerator])





  return (
    <> 
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-700'>
      
 
    <h1 className='text-white text-center my-3 '>Password generator</h1>
    <div className =" flex shadow rounded-lg overflow-hidden mb-4">
    <div className='className="flex shadow rounded"'></div>


    <input
    type=" text"
    value={password}
    className="outline-none w-full py-1 px-3"
    placeholder='Password'
    readOnly
    ref = {passwordRef}
    ></input>
    <button 
    onClick={copyPasswordToClipboard}
    className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink=0'>copy</button>
       </div>
       {/* for sliding */}
       <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input
          type="range"
           min={6}
           max={100}
           value={length}
           className='cursor-pointer'
           onChange={(e)=> {setLength(e.target.value)}}
          />
          <label >length : {length}</label>
        </div>
         <div className='flex items-center gap-x-1'>
          <input
          type="checkbox"
           defaultChecked={numberAllowed}
           id="numberInput"
           onChange={()=> {setNumberAllowed((prev) => !prev);

           }}
          />
          <label htmlFor='numberInput'>Number</label>
          
        </div>
        <div className='flex items-center gap-x-1'>
          <input
          type="checkbox"
           defaultChecked={charAllowed}
           id="characterInput"
           onChange={()=> {setCharAllowed((prev) => !prev);

           }}
          />
          <label htmlFor='characterInput'>Characters</label>
          
        </div>
        
       </div>
</div>

    </>
  )
}

export default App
