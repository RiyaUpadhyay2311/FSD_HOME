// :::::::::::::::::::::::::DOCUMENT OBJECT MODEL::::::::::::::::::::::::


// dom manipulation
// html se element selct krna 
// text badalna
// css badalna 
// attribute
// event listeners

//kisiko change krne se pehle use select kaise kare
//in css you can select by 
// h1{ 
//     }

//ClassNam in JS :-
//           1. document.getElemntById
            // 2.  document.querySelector
            // 3.  document.getElementsByClassName
            // 4.  document.querySelectAll



// :::::::::::::::::::::::START___CODE:::::::::::::::::::::::::



// let a = document.getElementById("abcd");//in html h1 :-id is abcd
// // console.log(a);//it is given as tag in console so used the next one
// console.dir(a);


// //if class is given

// let c = document.getElementsBye("abcd");
// // console.log(c);
// console.dir(c);//structure is type of array because ek naam ke kai honge class wale




// let d = document.querySelector("h1");//always select the first one h1 in html
// console.dir(d);

//MANIPULATING TEXT
// let h1 = document.querySelector("h1");
// console.dir(h1);//find ou tin console ki kaha kaha pe h1 mein likhi hui likhi hai :-HEY KAISE HO ye 
// //ye mujhe mili hai innerHTML aur innertext mein au rbhi kai mein...in console
// //wo sare key value pairs mein hai to wo objects hai:- so i can access them with dot operator

// h1.innerText="hello riya what's going??";//innertext ya kisiko bhi change karne se mera kaam ho ajyega 



// :::::::::::innerText, textContent , innerHTML::::::::::

//innertext and textConeten are same they both chnage the text 
// but innerHTML does not chage the text it will provide the html
// let h1 = document.querySelector("h1");
// h1.innerHTML = "<i>hii</>";//hii in italic


// ::::::::::::::::::::::ATTRIBUTE MANIPULATION::::::::::::::::::

//             getAttribute, setAttribute, removeAttribute


// let a = document.querySelector("a");
// console.dir(a);//if i dont give any url in href then our page url is shown in console in href

// // a.href="https://www.google.com";
// //another way

// a.setAttribute("href","https://www.google.com");

//let img =document.querySelector("img");

// img.setAttribute("src","https://images.unsplash.com/photo-1758213755328-c4b3912bf5cb?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")






