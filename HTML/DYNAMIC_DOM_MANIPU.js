// :::::::::::::::::::::::::::::CREATE ELEMENT:::::::::::::::::::

// create element and then append/prepend kro jaha bhi elemnet chahiye 
//append:- script ke baadprepend :- script ke pehle

// let h1 = document.createElement("h1");
// h1.textContent = "hello hii bye bye";
// document.querySelector("body").prepend(h1);
// h1.remove();

// let h1 = document.createElement("h1");
// h1.textContent = "fir na aana";
// document.querySelector("div").append(h1);


// let h1 = document.querySelector("h1");
// console.dir(h1);

// // js se css change

// // h1.style.color = 'pink';
// // h1.style.backgroundColor="black";
// // h1.style.fontFamily= "Gilroy";


// //providing h1 a class name

// h1.classList.add("hulu");//adding a classlist


// //if it has bydeafult class name in it and we have to remove
// // h1.classList.remove("hulu");

// h1.classList.toggle("hulu")//if it have then it will remove if it does not have then it will give it the className








// :::::::::::::::::::TASK:::::::::::::::::

// let h = document.getElementById("h1");
// console.dir(h);

// h.textContent = "Welcome to naudhan";


// let para = document.getElementById("p");
// console.dir(para);



//SELECT ALL LI BY LOOOP

// let lis = document.querySelectorAll("li");
// // lis.forEach(function(val)
// //     console.log(val);//print alice
// //      console.log(val.textContent);
// // });

// for(let i=0;i<lis.length;i++){
//     console.log(lis[i].textContent);
// }



//WHAT IS THE DIFF BETWEEN innerText, textContent, ineerHTML

// textContent is same as innertext 

//when should you use textcontext instead of innertext


//Select apar and replace it by <b>Updated</b> by JS


// let para = document.querySelector("p");

// para.innerHTML = "<b>Updated</b> by JS";//innerHTML not testCntent because it is a tag not just text

// console.dir(para);




//HOW DID YOU GET THE SRC OF AN IMAGE

// let img = document.querySelector("img");

// console.log(img.src);//one way

// //another by attribute

// console.log(img.getAttribute("src"));



//WHAT DOES setAttribute DO???
// document.querySelector("img").setAttribute("src","give the new value of source of image");


//HOW TO CHANGE THE href OF A LINK

// let anchor = document.querySelector("a");
// //updating 
// anchor.href = "https jvvsfjmd";




// // Remove the sttribute from button
// let btn = document.querySelector("button");

// btn.removeAttribute("disabled");



//WHAT DOES createElement DO??
//whatever you will pass it will create a tag for you and it returns a html node 


// let h = document.createElement("h1");
// console.dir(h);



//DIFF B/W appendChild() and prepend()
//appenChild will append at the last and prepend will add the element at fisrt

//removeChild()
// document.querySelector("div").removeChild(pass the element node)



// CREATE THE LIST AND PASS IT TO THE END OF A <UL>

// let ul = document.querySelector("ul");

// let li = document.querySelector("li");

// li.textContent = "apple 6";

// ul.appendChild(li);




//ADD A HIHGLIGHT CLASS TO EVERY EVEN ITEM IN A LIST


// let li = document.querySelectorAll("ul li:nth-child(2n)");
// li.forEach(function(val){
// val.classList.add("highlight");

// });



//SET THE FONT SIZE OF ALL <P> ELEMEENTS TO 18PX USING STYLE

// let p = document.querySelectorAll("p");
// p.forEach(function(val){
//     val.style.fontSize = "38px";
// });


// :::::::::::::::TASK OVER:::::::::::::::::::;







//DIFFERENCE BETWEEN innerText, textContent and innerHTML
// textContent is very faster as compare to tectContent and innerHTml is always used for making html tags only



//classList vs style property

//You can change css by two ways:-
//1. val.style.fontSize = "38px"
//2. make a class and use classList.add();//PREFFERED




