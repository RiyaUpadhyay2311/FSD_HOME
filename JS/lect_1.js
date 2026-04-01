//words and keyword

// :::::::::::VAR,LET,CONST:::::::

// var r = "hello";
// var h = "my";
// console.log(r);
// // const:-value dosent chang
// const S = "lol";
// let m = "riya";


// :::::::::::hoisting:::::::: we can use variable without declaring it
// variable and fucntions are hoisted which emans the deaclaration is moved on the top of code

// console.log(b);//we din not get an error we get a value called undefined
// var b = 7;//this line eqauls to var b;and then b=7;
// fist this
// var b;
// than this
// console.log(b);
// than this
// b=7




// :::::::::UNDEFINED AND NOT-DEFINED::::::
// UNDEFINED:- EXISTANCE BUT DONOT HAVE VALUE;
// eg:- console.log(b);//b is there
// var b=8;
// NOT-DEFINED:- NOT EXIXTANCE
// eg:- console.log(b);//b is not there




// ::::::::types in JS::::::

//PRIMITIVES AND REFERENCE


// primitives= number,string,null,undefined,boolean
// reference={},[],() aisi koi bhi value jisko copy krne pe real copy nahi hota,
// balki us main value ka reference pass ho jata hai use hum referenec value kehte hai
// jiska copy krne pe real copy ho jaye wo primitive hota h


//primitive
// var a= 12;
// var b=a;

// b+=2;
// console.log(a);//12
// console.log(b);//14


//reference
// var c=[12,13];
// var b=c;
// b.pop();
// console.log(b);
// console.log(a);



// ::::::::::conditinal:::::::
// is-else, else-if

// loops :- repeat



// for(startTransition;encodeURI;change){}

// for(var i=0;i<11;i++){
//     console.log(i);
// }

// for(var i=25;i<51;i++){
//     console.log(i)
// }


// while(true ya false)
// var i=12;
// while(i<20){
// console.log(i);
// i++;
// }

// :::::::::::FUNCTIONS::::::::::::::::::::;
// fucntion:- fucniton are used mainly for three purposes:-
// 1. when you don't want immediately run the code, you wnat it in future
// 2. when you want to reuse your code
// 3. when you want to run your code with diff data


// function abcd(){
//     console.log("hello guys");
// }

// abcd();


// function abcd(a,b,c,d){//paramters
//     console.log(a,b,c,d);
// }
// abcd(23,56,45,29);//real values at the time of cuntion running= parameters


// :::::::::::ARRAY:::::::::
// var a=[23,56];
// a.push(8);
// console.log(a);
// a.pop();
// console.log(a);
// a.unshift(90);//for adding at beginning
// console.log(a);
// a.shift();//for deleting first value of array
// console.log(a);
// a.splice(1,2);//for deleting from an index splice(from where index , to )
// console.log(a);


// :::::::OBJECTS::::::::::::
// EK SE JYADA BANDE KI BAAT THI TO--ARRAY
// EK BAND EKE BAARE MEIN SAARI BAAT THI TO-- OBJECTS
//OBJECT:- ek bande ki details ko hold karna, in a key value pair


// blank Object

// var a={};
