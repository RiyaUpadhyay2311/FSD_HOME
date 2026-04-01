//how an element inside a fucntion is seen by React:::
//how react transpile the html inside a funtion, react tries to make the element in the form of tree
function customRender(reactElement,container){
    //creation of domElement
    /*
    const domElement = document.createElement
    (reactElement.type)
     domElement.innerHTML = reactElement.children
     domElement.setAttribute('href',reactElement.props.href)
     domElement.setAttribute('target',reactElement.props.target)

     //injecting 
     container.appendChild(domElement)
     */

     const domElement = document.createElement(reactElement.type)
     //asking for its child
     domElement.textContent = reactElement.children
     for(const prop in reactElement.props){
        domElement.setAttribute(prop, reactElement.props[prop])
     }
     

     container.appendChild(domElement)
}

const reactElement = {
    type : 'a',//paragraph aur 'a' anchor div kis type ka elemenet hai

    //properties an object
    props : {
           href: "http://google.com",
           target : '_blank'      
    },

    children : 'Click me to visit'

}
const mainContainer = document.querySelector('#root');
customRender(reactElement, mainContainer);


//we want a method that render the reactElement to the root meand reactElement connect to mainContainer

//rendername(kya render krna , kaha pe render krna)

