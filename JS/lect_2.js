//old:- var and  new :- let and const
// var is fucntion scoped:- means var apne parent function mein kahi bhi use ho skta, apne pass wale parent funciton ke
//var adds itself to the window object

// function abcd(){
//     for(var i=1;i<12;i++){
//         console.log(i);
//     }
//     console.log(i);//print 12
// }
// abcd();


// :::::::::::::::LET:::::::::::::::::
// let is braces scoped
//let does not add itself to window
// function abcd(){
//     for(let i=1;i<12;i++){
//         console.log(i);
//     }
//     // console.log(i);//not allowed
// }
// abcd();



// js language meinkuch chejein nahi hai pr phir bhi hum
// use kr skte hai jo hume browser se milti hai
// aise features jo js ka part nahi hai unhe phir bhi hum use kr skte unhe 
// hum dhoon skte hai ek particular object mein jiska naam hai window
// window is an object  which contain the features of browser that can be used by js
// alert,prompt,console,scroll

//stack means what things will start at whcih time
//heap :- all data and intermediate data have to store some where for this we use heap memory 



// ::::::::::::EXECUTION CONTEXT::::::::::::

// IT MEANS JAB BHI HUM FUCNTION CHALAYENGE FUCNTION 
// APNA EK KHUDKA IMAGINARY CONTAINER BANA LEGA JISME USKE TEEN CHEEJEIN HONGI:-
// 1. variables
// 2. fucntion inside  that aprent fucntion
// 3. lexical environment of that fucntion
// ye jo hai imaginary ise hi hum execution context kehte hai


// :::::::::::lexical environment::::::::::::::::::::::

// function abcd(){
//     var a= 12;
//     function def(){
//          var b=23;
//     }
//     }
//     abcd() //can not use b this is told by lexical environment


// ::::::::;EXECUTION CONTEXT:::::::::::::::
// it is a container where fucntion's code is executed and it is always created when a fucntion is called


// :::::::::::::::::;HOW TO COPY REFERENCE VALUE::::::::::::::
// var a=[1,2,4,5,6];
// var b=[...a];//spread operator

// b.pop();
// console.log(a);
// console.log(b);

// //objects copy 
// var obj ={name: "riya"};
// var copyobj={...obj};
// console.log(obj);
// console.log(copyobj);





// :::::::::TRUTHY OR FALSY:::::::::::
// js mein kuch bhi likho wo mainly do mei se ek mein belong krti hai
// wo hai truthy and falsy

//falsy:-0, false, undefiend, null,NaN, documnet,all
//truthy other than this  all 

// ::::::::::::::::::FOR-IN FOR-EACH FOR-ALL  DO-WHLE::::::::::
//FOR EACH IS ALWAY FOR ARRAY
// var a=[1,2,4,6,7,98];
// a.forEach(function(val){
//    console.log(val+2);
// });




//FOREAH KBHI BY DEFAULT AAPKE ARRAY MEIN CHANGE NAHI KRTA
// WO AAPKO CHANGES KRKE DETA HAI ARRAY KI TEMPORARY COPY PR JISKE WJH SE ARRAY HUMEHSHA SAME HOTA HAI

// var a=[2,3,4,5,6,7,8,9];
// a. forEach( function(val){
//     console.log(val+2);
// })
// console.log(a);


//:::::::::OBJECTS PE LOOPING KRNE KO FOR-IN USE KRTE:::::::::::::
// var obj ={
//     name: "riya",
//     age : 22,
//     city: "Noida"}

//     for(var key in obj){
//         console.log(key);//only keys
//         console.log(obj[key]);
//     }


//callback function

// jab bhi koi code baad mein chalta hain jo aapne likha hua hain, 
// aise code ka js ko pta nahi hota ki wo complete ho chuka 
// isliyte js ko b tana pdta hai ki wo complete ho chuka

// setTimeout(function(){
//        console.log("hello baad mein aana");//ASYNCHRONOUS JS 
// },2000)//2000ms baad functon ko chalao ye call back fucntion hai




// :::::::::::::::::::::FISRT CLASS FUNCTION:::::::::::::::
// FUNTION USED AS A VALUE,.treated as value
// function abcd(a){
//     a();
// }
// abcd(function(){console.log("hello");})



// var arr =[1,3,5.78,4,2];
// console.log(typeof arr);//it is an object not a n array

// //JS CONVERT IT AS OBJECT::-
// arr ={
//     0:1,
//     1:3....
// }


//we can not put any value on negative index but in this we can bcz it is not an array it is an object


// it will convert it as a object of array



