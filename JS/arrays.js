// //  ::::::::::::::::CREATION OF AN ARRAY:::::::::::::::::
 
//  let arr=[10,23,65,23];
// // console.log(arr[3]);


// // let arr = new Array();

// // ::::modifying:::::

// arr[2]=12;

// for(let i=0;i<arr.length;i++){
//     console.log(arr[i]);
// }

// //or just

// console.log(arr);


// arr.push(7000);
// console.log(arr);


// arr.pop();
// console.log(arr);

// arr.shift();//delete the value from top
// console.log(arr);


// arr.unshift(7000);//add in first position
// console.log(arr);

// arr.splice(2,1);//splice(from where,how many)
// console.log(arr);

// let newArr=arr.slice(0,3);//does not change in original array always return a new array so you have to stored it in a new array
// console.log(newArr);



// let arr =[1,2,4,6,8,4];
// arr.reverse();
// console.log(arr);
// arr.sort(function(a,b){
//     return a-b;//ascending order
// })
// console.log(arr);
// arr.sort(function(a,b){
//     return b-a;//descending order
// })
// console.log(arr);


// ::::::::::::::::::SORT,MAP, FILTER ALL WILL TAKE A FUNCITON::::::::::::::

//forEach will iterate on every element of array where map will return some value

// arr.forEach(function(val){
//     console.log(val);//har ek ke liye function chalao
// })

// :::::::::::::::::::::::MAP::::::::::::::::::

//map sirf tb use krna hai jb aapko ek naya array bnana hai pichle aray ke data ke basis pe
//map dikhte se hi man mein ek blank array bna liya kro 
// aur iske andr ka function jo jo return krega wo us  array mein daalte jana
// let newArr = arr.map(function(){
//    return 12;
// })
// console.log(newArr);

// ::::::::::::::::::filters::::::::::

// let newArr=arr.filter(function(val){
//     if (val>4)return true;//wahi value jayengi or return mt bhi krao
// })
// console.log(newArr);



// :::::::::;REDUCE:::::;;;;
// ARRAY TO A SINGLE VALUE


// let newArr = arr.reduce(function(accumulator,val){
//     return accumulator + val;
// },0);//accumulator bydefault value =0
// console.log(newArr);


// :::::::::::::::::::FIND::::::::::::::::::


// let arr1 = arr.find(function(val){
//     return val == 1;
// })


// console.log(arr1);


// :::::::::::::::::::::::SOME:::::::::::::::

// let s = arr.some(function(val){
//     return val > 5;
// })

// console.log(s);//true or false


// ::::::;EVERY::::::::::

// let a = arr.every(function(val){//each element in array should be greater than 5 if not give false
//     return val > 4;
// })
// console.log(a);





// :::::::::::::::::DESTRUCTING,SPREAD OPERATOR::::::::::::



//DESTRUCTURING
// let arr2 =[10,20,34,59,908];

// let [a,b] = arr2 ;//automatically a= 1,b=2

// let [a,b, ,d] = arr2;

// console.log(a,b,d);



//SPREAD OPERATOR

// // wahi reference wala chakkar 
// let arr3  = [...arr2];

// console.log(arr2);



// :::::::::::::::::::::::::::::::OBJECTSSSSSSSSSSSSSSSSSS:::::::::::::::::::::::::::::



// if you want all info about a single person: - then make object
// if you want info about all person name as riya :- then make an array

// let obj ={
//   name:"riya",
//   id:34,
//   dish:"south indian",

// };

// console.log(obj.name);//can be acce with dot operator

// // ::::::::::or by sqaure backets:::::::::::

// console.log(obj['id']);

// let a= "name";
// obj.a;//not possile because iska mtlb hai ki a naam k variable andr jake dhundho
// obj[a]//it is the right one now a is converted in name



// const user={
//     name :"riya",
//     address :{
//         city:"ind",
//         pin:221308,
//         location: {
//             lat:23.9,
//             lng : 77.4,
//         },
//     },
// };

// console.log(user.address.location.lng);

// let {lat,lng} = user.address.location;//not you can use these two variable




// let obj ={
//     name :"riya",
//     age : 22,
//     email:"riyaupa@gmial.com",
// };

// for(let key in obj){
//     // console.log(key);
//     console.log(key,":",obj[key]);
// }

// console.log(Object.keys(obj));//all keys are in array


// console.log(Object.entries(obj));//array of array

// let obj2 ={...obj};
//if the objects are nested then only the upper one are copied 
// and the keys which are another obj in the paernt objects they start referensing


///SO FOR REAL COPY

