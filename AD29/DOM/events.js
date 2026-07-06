//Event Listeners
//selecting of elements
let button = document.querySelector("btn")
// console.log(button)
let form = document.getElementId("loginform");
let course = document.getElementById("course");
let picker = document.etElementById("colorpicker");
let input = document.getElementById("input");
let count = document.getElementById("count");

//DOM manipulation
function showmessage(){
    alert("Hello")
};

function login(event){
   //help you stop page reload
   event.preventDefault();
   alert("Form Submitted")
};
//Event listeners
//external event
form.adEventListeners("submit",login)
button.adEventListeners("click",showmessage)
    
    //change event
    course.addeventListener("change",function(){
        let current_value = course.value;
        console.log(current_value)
});

//color picker
picker.addeventListener("change",function(){
    document.body.style.backgroundcolor=picker.value;
});

//keyup:enent-->ehen the key released
Input.addeventListener("keyup",function(){
    console.log(input.value)
    Count.innerText=input.value.length;    
});

//Task:Lightbulb example
//with two buttons switch on and off
//Event object:
button.addEventListener("click",function(event){
    console.log(event.target)
    console.log(event.type)
    console.log(event)

});


//properties:
//1.Target --- element that  triggered Event
//2.type --->Event name
//3.value -->current input value
//4.preventdefault() --->stops the reloading

