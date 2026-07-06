// //ES6 concept:
// //`` ---template literal `${}

// //old method
// var name = "ratna";
// console.log("hello",+name)

// //with ES6
// const name = "ratna";
// console.log(`hello ${name1}`)

// // //let vs var
// var name = "rahul";
// var name = "sanjay";
// var name = "banana";
// console.log(name)


// //var redeclares the variable
// //which can lead to bugs

// //let:when the value needs to be changes
// let age = 20;
// //let age = 21; cannot be redeclared
// age = 22;
// console.log(age)

// //const:when dont
// //want  to change value
// const pi = 3.14;
// //pi = 3.15;
// //const pi = 3.17;cant redeclare

// //object with const
// const student={
//     name:"ratna",
// };
// student.name = "rat";
// console.log(student)

// //Arrow functions:
// function greet(name){
//     return "hello"+name
// };

// //calling:
// greet("ratna")

// //new school
// const greet =(name) =>{
//     return "hello"+name
// };
// console.log(greet("ratna"));
// //single line short funct
// const greet1 =name =>`hello ${name}`;



// const addition =(a,b) =>{
//     return a+b
// }
// console.log(addition(10,20))
// //task:create an arrow func
// //to calculate simple interest

// //why arrow functions in react
// const app = () =>{
//     return<h1>hello</h1>
// }

// //default parameters
function greet3(name){
    console.log(`hello ${name}`)
};
 greet3();

const greet4 = (name="ratna") =>{
    console.log("hello"+name)
};
 greet4();

//destructuring:allows  extracting values from arrays
//or objects into variables

 let colors = ["red","blue","yellow","pink"]
 let first = colors[0];

 console.log(first)
  let second = colors[1];

 console.log(second)
// //dessturcturing:
 let[first1,second1] = colors;
 console.log(first1)
console.log(second1)

 let numbers = [10,20,30,40,50]
 let x= 10
 let z = 30
// //skip the value
 let [r,,k] = numbers ;
 console.log(r);
console.log(k);
// let[first2,...remaining] = numbers;
// console.log(first2);
// console.log(remaining);

// // //object 
// // let faculty ={
// //     name8 = "ratna"
// //     branch2:"cse"
// //     f_id:102
  
// // };
// // //let name5 = faculty.name;

// // //des
// // let {name8,branch2} = faculty;
// // console.log(name8);
// console.log(branch2);

// //remaining the variables
// let {name8:facultyname} = faculty;
// console.log(facultyname)
// console.log(faculty)


// //default values
// let {name8:facultyname1,city="hyd"}
// console.log(city)

// //nested objects destructuring
// let student ={
//     first_name:"jolly",
//     address:{
//         city1:"hyderbad",
//         state:"ts"
//     }
// };
// let{
//     address:{city1}
// } = student;
// console.log(city1)




//advance ES6 concepts
//spread operator(....):
//expand an array or object into individual
//elements or properties
// used for :
// 1.copy arrays
// 2.merge arrays
// 3.copy objects
// 4.merge objects
//5.pass array elements  as function arguments

//syntax:....array name, ....object

//example:
let nums = [10,20,30,40]
//spread expands array into individual
//values
console.log(...nums)

//Example2:
let arr1 =[10,20,30,40]
let arr2 = [...arr1];
arr2.push(60);
console.log(arr1);
console.log(arr2);

//example3:
let frontend =["html","css"]
let backend = ["node","express"]
let fullstack = [...frontend,...backend]
console.log(fullstack)


//spread objects:
let frnds ={
    f_name:"julie",
    age:23
};
let copy = {
    ...frnds
};
console.log(copy)

//merging the objects
let personal ={
    firstname:"rat"
};
let address ={
    current_city:"hyde"
};
let merged ={
    ...personal,
    ...address
};
console.log(merged)


//spread parameters:(....)
//spread -->expands the values
//rest -->collects the value

//syntax:
//function demo(...values){}
function sum_demo(...numbers){
    let total = 0
    for(let num of numbers){
        total +=num;
    }
    return total;
};

console.log(sum_demo(10,20,30))
console.log(sum_demo(10,20,30,40,50))

function student(name,...marks){
    console.log(name);
    console.log(marks);
};
student_marks("rahul",80,40)


//enhanced object literals
//object creation will shorter
//without ES6

let f_name = "ratna";
let l_name = "kumari";
//self.name = name
let employee ={
    f_name:f_name,
    l_name:l_name
};
console.log(employee)
//with ES6
let company={
    f_name,
    l_name
};
console.log(company)