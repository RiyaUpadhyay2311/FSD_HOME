// function abcd(){ // fucniton declaration
//     console.log("hey riya");
// }

// abcd();

// let fnc = function(){//it is fucniton expression
//     //variable ka naam hi fucntion ka naam hai
//     console.log("hey");
// };

// fnc();

// :::::::::::::::FAT ARROW FUCNTION:::::::::::

//  let f=()=>{
//     console.log("hello honey");
// };
//you can't used fat arrow in objects because :- THIS keyword looses its value
// f();

// ::::::::::;PAARMETERS AND ARGUEMNTS::::::::
// function print(v1){
//     console.log(`${v1} nach rha hai`);
// }
// print("ghoda");
// print("gadha");
// print("billa");
// print("kutta");
// print("suar");

// function add(v1,v2){//parameters:- accepting something
//     console.log(v1+v2);
// }

// add(3,5);//arguments:- passing

// :::::::::;DEFAULT  REST   SPREAD PARAMETERS:::::::::

// function add(v1,v2){
//     console.log(v1+v2);
// }

// add();
//gives no error because we are not giving the values so they are undefined
//if i pass console.log mein v1+v2:- undefined + undefined== NaN

// :::::::::::::thats why we use default:- means if someone not give the value::::::::::::

// function add(v1=0,v2=0){
//     console.log(v1+v2);
// }
// add();



// ::::::::::::::REST AND SPREAD ::::::::::::

// function abcd(...val){
//     console.log(val);
// }
// abcd(1,2,3,4,5,6,7,8,9,10);//jab arguments kai saare ho to humein utne hi parameter banaane padenge, issey bchne ke liye hum rest/spread ka use krte hai ...val

// agr ... fucniton ke parametr ke space mein lage to wo REST hai and the val should be array
//age wo arrays ya objects main lage to wo SPREAD hai

// :::::::::::::;RETURN AND EARLY RETURN:::::::::::::

// :::return:- jaha se aaya hai wah pe daal dungi
// function abcd(v){
//     return 12+v;
// }

// let val=abcd(23);//value of abcd= 12
// console.log(val);






// :::::::::::::::FIRST CLASS FUNCTIONS::::::::::::
// ::::::::::::::MEANS FUNCTION CAN BE TREATED AS VALUES:::::::


// let abcd = function(){}


// //can be accepted as arguments
// function abcd(val){
//     val();
// }
// abcd(function(){
//     console.log("hey honey")
//     })

// :::::::::::::;HIGHER ORDER FUCNTION ::::::::::::;

// aise fucntion jo ki return kare ek func
// ya phir accept kare ek function

// function abcd(val){
//     val();
// }
// abcd(function(){
    
// })

// function abcd(){
//     return function(){
        
//     }
// }
// abcd()();//fisrt for abcd and second is for fucntion 


// ::::::::::::::::PURE AND IMPURE FUNCTION:::::::::::


// aisa fucntion jo ki bahar ki value se answer na badle ya phir ki jo ki bahar ki value ko na badle wo hai pure function

// function abcd (){
//   console.log(); //value does not changes 
// }

// function hu(){
//     a++;//value changes
// }


// :::::::::::CLOSURE:::::::::::::
// EK FUNCTION JO ki return kare ek aur fucntion aur return hone wla afucntion hmesha use karega parent function ka koi variable

// function abcd(){
//     let a= 30;
//     return function(){
//         console.log(a);
//     }
// }

//lexical scoping:- physical position scope
// function abcd(){
//     let a=12;
//     return function(){
//      let b=90;
//         function ghj(){
//             let c=45;
//         }
        
//     }
// }
//a can be access by any of the funtion and b can be access by its child fucntion


// ::::::::::::::IIFE:::::::::::::
// (function (){
    
// })();//fucntion naam mat dena pure ko curly braces se cover kro and then turnt call krdo;
// :::::::::IMMEDIATELY INVOKED FUCNTIONS ENPRESSION:::::::::
//used for creating private varibales;;;;;;
//used by getter and setter





// ::::::::::::::::::::;HOISTING DIFFERENCES BETWEEN DECLARATION AND EXPRESSION:::::::::::::::::::

// abcd();


// function abcd(){
//     console.log("hey");
// }

// but if you store the function in a variable then it will give error
// v();
// let v=function(){
//     console.log("hey");
// }



// :::::::::::::PRACTISE QUESTIONSSSSSS:::::::::::::::::::::::::
// 1.convert in arrow function

// function multiply(a,b){
//     return a*b;
// }

// let l= (a,b)=>{
//     return a*b;
// }

// console.log(l(3,4));

// QUES. use rest and return the total

// function abcd(...val){
//     let total =0;
//   val.forEach(function(val){
//         total+=val
//     });
//     return total;
// }
// console.log(abcd(1,2,3,4,5,6,7,8));


// QUES. what it will return 

// function f(){
//     return ;
// }


// console.log(f());
// return undefined


// QUEST.call a fucntion inside a fucntion


// function abcd(val){
//     val();
// }

// abcd(function(){
//     console.log("hey");
// });


// ::::::::::::BMI CALCULATOR:::::::::::::::
// function bmi(weight,height){
//     return weight/(height*height);
// }
// console.log(Math.round(bmi(69,1.7)));//round off 23.87 to 24

// console.log(bmi(69,1.7).toFixed(2))//upto two decimal



// ::::::::::CREATE A REUSABLEDISCOUNT CALCULATOR:::::::::
// function discountCalculator(discount){
//     return function(price){
//         return price - (price * (discount/100));
//     };
// }

// let discounter = discountCalculator(10);
// console.log(discounter(200));


// function counter(){
//     let count=0;
//     return function(){
//         count++;
//         return count;
//     }
// }

// let c = counter();
// console.log(c());
// console.log(c());
// console.log(c());
// console.log(c());






















































