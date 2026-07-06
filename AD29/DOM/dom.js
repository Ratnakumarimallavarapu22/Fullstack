// //selecting the elements
// let heading = document.getElementById("tittle")
// console.log(heading)
// //2nd method
// //query selector():
// //return the first matching element
// //id,class,tag
// let heading1 = document.querySelector("#tittle")
// console.log(heading1)

// let bio = document.querySelector(".bio")
// console.log(bio)
// //selecting the selector
// let head2 = document.querySelector("h2")
// console.log(head2)

// //selecting all same tags
// let paragraphs = document.querySelectorAll("p")
// console.log(paragraphs)

// //loop through  the elements
// paragraphs.forEach((item)=>{
//     console.log(item.innerText);
// });

// //manipulation:change the text
// heading.innerText = "welcome to chalapathi";

// //reading the element:
// console.log(
//     document.getElementById("tittle").innerText
// );

// //read the html
// console.log(
//     document.getElementById("tittle").innerHTML

// );

// document.getElementById("course").innerHTML="javascript"

//changing multiple elements
let paragraphs = document.querySelectorAll("p")

paragraphs.forEach((para)=>{
    para.innerText = "all";
});
//js can change css also
function changestyle(){
    let heading = document.getElementById("tittle")
    heading.style.backgroundcolor = "yellow";
    heading.style.fontsize = "40px";
    //BORDER
    heading.style.border= "2px solid black";
    heading.style.width= "300px";
};
//Task: theme switcher--black and white
// change the heading text 