const promiseFive = new Promise(function(resolve,reject){
          setTimeout(function(){
        let error = true;
           if(!error){
               resolve({username : "JavaSript", password:"4783"});
           }
           else{
            reject("ERROR: JS went wrong!");
           }
    },1000);
})


// async function getAllUsers(){
//     try{
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')//it only need is a url

//          const data =  await response.json();
//          console.log(data);

//     }
//     catch(error){
//         console.log("E:",error);
//     }
// }

// getAllUsers();










fetch('https://jsonplaceholder.typicode.com/users')
.then((response) =>{
    return response.json();
})
.then((data)=>console.log(data))
.catch((error) => console.log(error))