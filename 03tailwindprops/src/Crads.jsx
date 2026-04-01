import React from 'react'

function Crads({text,bnt_text="hell"}) {// default value
    console.log(text);
    
   
  return (
    <div>
       <div className="flex flex-col items-center gap-6 p-7 md:flex-row md:gap-8 rounded-2xl mb-3">
        
      
        <div>
          <img
            className="size-48 shadow-xl rounded-md"
            alt=""
           
            src="https://images.pexels.com/photos/29937354/pexels-photo-29937354.jpeg"
          />

        <button>{bnt_text}</button>
        </div>
        <br></br>

        {/* Text Section */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="text-2xl font-medium">Class Warfare</span>
          <span className="font-medium text-sky-500">{text}</span>

          <span className="flex gap-2 font-medium text-gray-600 dark:text-gray-400">
            <span>No. 4</span>
            <span>·</span>
            <span>2025</span>
          </span>
        </div>
      </div>
    </div>
  )
}

export default Crads
