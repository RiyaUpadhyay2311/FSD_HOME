//browser mein page pe koi bhi harkat hui event raise ho jayega
//event ka mtlb hai koi action hua
//event listeners ka mtlb hai action k areaction dena



//SELECT THE ELEMENT WHERE YOU WANT TO ADD
// ADDEVENTLISTeNERS() IT WANTS TWO THING  FISRT THE EVENT SECOND ONE THE FUNCTION

// h1.addEventListener(event,function(){

// })


// let p = document.querySelector("p");

// p.addEventListener("click",function(){//for double click = dblclick
//     p.style.color="red";
// });

// //remove the event handling

// p.removeEventListener('click',click)//(event,function name)


// let p = document.querySelector("p");

// function double(){
//     p.style.color  = "red";
// }

// p.addEventListener("dblclick",double);
// p.removeEventListener("dblclick",double);



// function hover(){
//     p.style.color = "yellow";
// }

// p.addEventListener("mouserover",hover);


//  p.addEventListener("mouseover", function() {
//       p.style.transform = "translateY(-20px)"; // move up
//     });



// Common events : click,input,change,submit,mouseover,keyup



//::::::::::::::::::INPUT::::::::::::::::::::::
// let inp = document.querySelector("input");

// inp.addEventListener("input",function(val){
//     // console.log("typed");
//     // console.log(val.data);//but it will print null also 
//     if(val.data !== null){
//         console.log(val.data);
//     }

// });



// :::::::::::::::::::::::CHANGE::::::::::::::


//change event tb chlta hai jb aapka koi input select ya textarea mein koi change ho jaye
//selected device jo likha hai agr meine slect kr liya to likhke aye ki device selected


// let sel = document.querySelector("select");
// let device = document.querySelector("#device");



// sel.addEventListener("change",function(val){
//     // console.log(val.target.value);//it is seen by inspect
//     // device.textContent = "Device Selected";
//     // device.textContent = val.target.value + " " + "Selected";
//     device.textContent = `${val.target.value} Device Selected`;
//  });



//::::::::::::::::::::::WE ARE WRTITING ON THE WINDOW NOT ON INPUT FIELD::::::::::::::::::::::::::::::::

// let h1 = document.querySelector("h1");
// window.addEventListener("keydown",function(val){
//     // console.log(val.key);
    
//     if(val.key === " "){
//         h1.textContent = "SPC";
//     }
//     else{
//         h1.textContent = val.key;
//     }
// });


//:::::::::::::::::::::::::SUBMIT::::::::::::::::::::::
//jo meine index.html mein form bnaya hai use mna krna hai ki wo submit ke baad reload na hoye


let form = document.querySelector("form");
let inputs = document.querySelectorAll("input");//if i want ki input bhi rahe submit ke baad
let main  = document.querySelector("#main");
form.addEventListener("submit",function(val){
    val.preventDefault();//this is used for not reloading

    // console.log(inputs[0].value,inputs[1].value,inputs[2].value,inputs[3].value,inputs[4].value);
    



    //:::::::::::::::::::::CREATING ALL ELEMENTS:::::::::::::::::


    let card = document.createElement("div");
    card.classList.add("card");

    let profile = document.createElement("div");
    profile.classList.add("profile");



   
    // console.log(card);

    let img = document.createElement("img");
    // img.setAttribute("src","https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=");
    //want tha ki mein jo bhi form mein bharu wo aaye
    img.setAttribute("src",inputs[0].value);


    let h3 = document.createElement("h3");
    // h3.textContent = "Riya upadhyay";
     h3.textContent = inputs[1].value;


    let h5 = document.createElement("h5");
    // h5.textContent="hello";
     h5.textContent = inputs[2].value;



    let p = document.createElement("p");
    // p.textContent ="htt";
      p.textContent = inputs[3].value;    

   //after sub,ission it would be blank

   inputs.forEach(function(inp){
        if(inp.type != "submit"){
            inp.value="";
        }
   });

    //::::::::::::::::::::NOW WE HAVE CREATE ALL THE ELEMENTS NOW WE HAVE TO CONNECT THEM

    profile.appendChild(img);
    card.appendChild(profile);

    card.appendChild(h3);
    card.appendChild(h5);
    card.appendChild(p);//remove the ard from html:- comment out



   main.appendChild(card);

});

