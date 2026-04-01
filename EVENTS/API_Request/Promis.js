//as promise is an object
//promise ya to pua hoga ya nahi so fucntion has two part:-  RESOLVE AND REJECT

const promiseOne = new Promise(function(resolve,reject){
    //do  an async task
    //.. it can be Database call DB calls , cryptography , network

    setTimeout(function(){
        console.log("Asyn task is completed");
        resolve();
    },1000);
    });

    //consumption of promises
    //THEN is simply related to RESOLVE :- which received a CallBack funtion
    promiseOne.then(function(){//this then is connected to promise
                                // when resolve is called in promise function
        console.log("Promise consumed");
    })


    //::::::::::::::::::::::ANOTHER WAY::::::::::::::
    new Promise(function(resolve,reject){
            setTimeout(function(){
                console.log("Asyn task two");
                resolve();
            },1000)
    }).then(function(){
        console.log("Called resolve");
    })



const promiseThree = new Promise(function(resolve,reject){
        setTimeout(function(){
            resolve({username:"Riya",email:"riyaupadhyay@gmail.com"});//you can pass a array , function also whatever you want..passing an object now
        },1000)
});


promiseThree.then(function(user){
         console.log(user);
})
   

const promiseFour = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = false;
           if(!error){
               resolve({username : "Riya", password:"4783"});
           }
           else{
            reject("ERROR: Something went wrong!");
           }
    },1000);
})

//chaning
promiseFour
.then((user) => {
    console.log(user);
    return user.username;//not a variable username it is an  obj
    //this then return username and it goes to another than
})
.then((username) =>{
    console.log(username);
})
.catch(function(error){
    console.log(error);//for rejection
    //it will show something went wrong when error is true then rejection will run 
//if error is false then it will show the resolve wala part measn show username 
}).finally(() => {//it is always run
    console.log("the promise is either resolved or rejected");
})




//Not always PROMISES are handle by then and catch they are also handled by ASYN AWAIT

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


async function consumedpromiseFive(){
    try{
   const response =  await promiseFive;
   console.log(response);
    }
    catch(error){
        console.log(error);
    }
}//we use try and catch to handle is the error has been occured


consumedpromiseFive();//no error without pasiing any value bcz of asyn and await