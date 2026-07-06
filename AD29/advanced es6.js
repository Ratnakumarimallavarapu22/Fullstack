const { captureOwnerStack } = require("react");

let student ={
    greet:function(){
        console.log("hello");
    }
};
student.greet()
//with es6
let student1 = {
    greet(){
        console.log("hello")
    }
};
student1.greet()
//compared property names
let key = "course";
let student2 = {
    [key]:"mern"
};
console.log(student2);

//optional chaining(?.)
//oc safely access nested properties
//without optional chaining
let faculty1 ={
    name:"ramesh"
};
//prevents the error when property is not available
console.log(faculty1.address?.city);

//nested example:
let employee ={
    personal:{
        name:"rahul"

    }
};
console.log(employee.personal?.location)

//optional chaining with arrays
let colors = ["red","green"];
console.log(colors[0])
console.log(colors?.[5])

//opc with functions
let student3 ={
    greet(){
        console.log("hello")
    }
};
//student3greet?.()

//nullish coalescing(??)
//provides a default value "only"
//when the left value is
//null or undefined
//syntax: value??



//example:
let username = null;
console.log(username??"guest")

let city ;
console.log(city??"somewhere on the earth")

//     ||       ||

//let age = 0;
//console.log(age||18) //18

let score = null;
let result = score?? 36;
console.log(result);

//react example:
//const username1 = user?.name??"guest";

const employee1 ={
    id:101,
    name:"seema"
};
console.log(employee1.address?.city??"not available")
//traditional methods
let arr = [10,20,30,40]
for(let i = 0;i<arr.length;i++){
    console.log(arr[i]);
};
//new method
arr.forEach((num) =>{
    console.log(num)
});
//callback functions:
//is a function as an argument
//to another function
function greet(name){
    console.log("hello"+name);

};
//higher order function
function process(callback){
    //calling callback
    callback("ratna")

}
process(greet)

//call back using arrow function
function process(callback){
    callback()
};
process(()=>{
    console.log("welcome students")
})

//higher order function:
// accept another function as an argument
//or
//returns another function

function calculate(operation,a,b){
    return operation(a,b)

}
function add(a,b){
    return a+b;

}
console.log(calculate(add,10,20));



function calculate(operation, a, b) {
    return operation(a, b);
}

function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mul(a, b) {
    return a * b;
}

function div(a, b) {
    return a / b;
}

console.log("Addition:", calculate(add, 10, 20));
console.log("Subtraction:", calculate(sub, 10, 20));
console.log("Multiplication:", calculate(mul, 10, 20));
console.log("Division:", calculate(div, 10, 20));


//for each -->used for iterations
//syntax:array.foreach(function(element))
//});
let numbers = [10,20,30,40]
numbers.forEach(function(num){
    console.log(num)
});
//arrow function:
numbers.forEach((num,index)=>{
    console.log(index,num)
})

//map():map(function,iterables)->python
//create a new array
//original array remains unchanged
let nums = [10,20,30];
let doubled = nums.map((num)=>{
    return num*2
});
console.log(doubled)

//
//let names = ["rahul","priya","vishnu"]
//use map to make all the names to uppercase
let names = ["rahul","priya","vishnu"];
let upper = names.map((name)=>{
    return name.toUpperCase()
});

//filter returns the elements satisfying the condition
let number = [10,20,30,40,50]
let even = number.filter(num =>
    num%2==0);
console.log(even)




//reduce():reduces the array into a single unit
let nums1 = [10,20,30];
let sum = nums1.reduce((total,num)=>{
    return total+num;
},0)
console.log(sum)


//find():returns first matching element
let value = nums1.find(num =>num>25);
console.log(value);

let students =[
    {id:1,name:"dinesh"},
    {id:2,name:"rahul"},
];
let students20 = students.find(s =>s.id==2)
console.log(students20)

//some():returns true if any element satisfies
console.log(nums1.some(num =>num>25))   //true

//every():returns true 
//if all elements satisfy the condition
console.log(nums1.every(num =>num>5));

//variable scopes:
//function scope:
function teacher(){
    var hello = 10;
    let age1 = 33;
    console.log(age1)
    console.log(hello)
}
teacher()
//console.log(age1)
//console.log(hello)

//blockscope:
//anything inside the {} is a block scope
if(true){
    
    var country = "india";//can be accessed
    //-function scope only
    let city = "hyderabad";
    const frnd = "priya";
}
console.log(country)
console.log(city)
//console.log(frnd)


if(true){
    var a = 10;
    let b = 20;
    const c = 30;
}
console.log(a)
//console.log(b)
//console.log(c)


//closures:is created when an
//inner function rembers variables from its outer function even after
//outer function
function outer(){
    let count = 0;
    function inner(){
        count++;
        console.log(count);
    }
    return inner;
}
const counter = outer();
counter();
counter();
counter();

// //lexical environment:
// //is created whenever a function is created
// //stores:variables,functions,references to

// let x = 10;
// function outer1(){
//     let y = 20;
//     function inner1(){
//         console.log(x);
//         console.log(y);

//     }
//     inner1();

// }
// outer1();

// //every function knows where it is created that is called lexical environment

//how to javascript executes the code


                //  javascript file\
                //         |
                //  execution context created
                //         |
                //     code executes
                //         |
                // functions added to callstack
                //         |
                //   stack becomes empty
                //         |
                //     programends
//execution context created:
//environment where js node 
//--->every program:
//global execution context
//every function call creates
//function execution context

example:
let a = 10;
function greet1(){
    console.log("hello")
};
greet1()

        // global execution context
        //           |
        //       greet1()
        //           |
        // function execution context
        //           |
        //        removed    
               
        // 1st phase:memory creation phase
        // js allocates memory
        // var a;
        // function greet(){}
        //        |
        // 2nd phase:execution phase
        // value are assigned 
        // and functions are executed
        //        |
        // #call stack:keeps a track of functions
        // LIFO-last in first out
