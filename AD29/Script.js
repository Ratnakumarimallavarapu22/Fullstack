// //string length
// let str = "Hello";

// // length print
// console.log(str.length);

// // Immutable (correct way)
// str = "H" + str.slice(1);

// console.log(str);

// // Traverse using for loop
// for (let i = 0; i < str.length; i++) {
//     console.log(str[i]);
// }

// // for...of loop
// for (let ch of str) {
//     console.log(ch);
// }

// //string methods
// let firstName = "Raju"
// console.log(firstName.toUpperCase());

// console.log(firstName.toLowerCase());

// let hello = "Bye";
// console.log(hello.trim());
// //includes()
// let course = "Javascript";
// console.log(course.includes("script"))

// //startwith
// console.log(firstName.startsWith("R"))
// //Ends with
// console.log(firstName.startsWith("u"))

// //Index of
// console.log(firstName.indexOf("R"))

// //lasi index of
// console.log(firstName.lastIndexOf("a"))

// //Replace()
// let str1 = "I love Java"
// console.log(str1.replace("Java","Python"))
// console.log(str1)

// //Replaceall
// let str2 = "cat dog cat"
// console.log(str2.replaceAll("cat","lion"));


// //slice
// console.log(course.slice(course.slice(0,3)));

// //sub string:
// let str3 = "programming"
// console.log(str3.substring(3,8));


// //split():
// let str4 = "HTML, CSS, JS ,REACT"
// console.log(str4.split(","))

// //charAt:
// console.log(str4.charAt(4))

// //concat():
// let first ="Ratna";
// let last = "kumari";

// let fullname = first + " " + last;

// console.log(fullname);



//functions:It is a reusable block of code
//which perform some action

//Python Example
// def function_name(parameters):
//     statements

// function_name(arguments)

//JS function Example

//define the function
function greet(){
    //code to execute
    console.log("welcome students")
}
//calling the function
greet()
greet()

function greeting(name){
    console.log(`Hello ${name}`);
}
//call the function
greeting("Anas")

//Multiple Parameters
function add(a,b){
    console.log(a+b)
}
add(2,18);
// return: send  backs the value the value to where the function is called

function sub(a,b){
   return a-b;
}
 let result = sub(5,10);
 console.log(result);

//Task: write a function for a square of a num
function square(num){
    return num*num
    console.log("Finished")
}
let square1 =square(5)
console.log(square1)

function test(){
    return "Hello"
    console.log("This code will never execute");
}
let test1 = test();
console.log(test1)
//Variable scopes
let college = "CITY"
function showcollege(){
    console.log(college)
}
showcollege();

//Local Variable
function showAge(){
    let age = 22;
    console.log(age)
}
showAge();
//Hoisting
//Js moves declaration to the top
//before the execution

console.log(name1)
var name1 = "Ratna";
//How js sees exactly:
var name1;
console.log(name1)
var name1 = "Ratna";



//hoisting with const
// console.log(city)
// const city="Hyd"

//hoisting with functions

function greeting1(){
    console.log("Hello")

}
greeting1()
//Functions are completely hoisted
//function Expression:
//store inside a variable
//let result1=greeting1()
let display = function(){
    onslotchange.lig("Hello Students")
}
//calling the variable
// display()
// //hoisting with function expression 
// test2()
// let test2 = function(){
//     console.log("Hi")
// }
//Example2
let calculate_area = function(length,width){
    return length*width;
}
console.log(calculate_area(3,5))
// create a function that returns largest of two numbers\
let largest = function(num1,num2){
    if(num1 > num2){
        return num1
    }
    else{
        return num2
    }
}
console.log(largest(50,60));
// create a function expression to calculate area of circle
const areaOfCircle = function(radius) {
    return Math.PI * radius * radius;
};

// Example
let radius = 5;
console.log(areaOfCircle(radius));
//Arrays:collection of elements of similar dt()
//collection of multiple variablesstored in a single variable
//student = "Akhil"
//Student1,student2,student3..n
// arr = ["Akhil",3.14,True] python
// let newarray = [value1,value2,value3]
let arr = ["Apple","Banana","Custard",3.14]
console.log(arr)
//Treversing
// for i in list:
// print(i)
//traversal:visiting each and every element
let fruits = ["Apple","Banana","Custard"]
for (i=0;i<fruits.length;i++){
    console.log(fruits[i]);
}
// for ...of loop
for(let fruit of fruits){
    //fruit is storing the current element
    console.log(fruit)
}
//create an array in js and store the numbers 10,20,30,40,50 and do the sum of all
// Create an array
let numbers = [10,20,30, 40, 50];

// Calculate the sum
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}

// Display the result
console.log(sum);
//find the largetst element

let arr1 = [10, 50, 60, 90, 5, 95];

let largest1 = arr1[0];

for (let i = 1; i < arr1.length; i++) {
    if (arr1[i] > largest1) {
        largest1 = arr1[i];
    }
}

console.log(largest1);
//single value push
arr1.push(11)
console.log(arr1);
//Multiple values pushing
arr1.push(11,22)
console.log(arr1);
//removes the last element
arr1.pop()
console.log(arr1);
//restoring the removed element
let removed = arr1.pop();
console.log(removed);
//remove the first element 
let firstremoved = arr1.shift();
console.log(firstremoved);
//add element at the begining
arr1.unshift(10);
console.log(arr1);
//Python--slicing
//arr[start:end:step]
//splice() --js
//used for --1.adding,
//2.del,3.replace elements

//syntax:
// Array.splice(startIndex,delete__index,new_values)
let veggies = ["Carrot","Beetroot","brinjal"]
veggies.splice(1,1)
//1-->startindex
//1-->deleteindex
console.log(veggies)
veggies.splice(1,0,"Bitterguard")
console.log(veggies)
//Replacing elements
veggies.splice(1,1,"Bottle Guard")
console.log(veggies)

//slice--->creates a copy of a portion of array
//array.slice(start,end)
let nums = [10,20,30,40,50]
let result2 = nums.slice(0,3)
console.log(result2)

//Task:arr=[10,20,30,40,50,60]
//create a new array containg elements from index2-4
let numss = [10,20,30,40,50]
let result3 = numss.slice(2,4)
console.log(result3)
//string:Sequence of characters
//closed in '',"",``
// let name = 'akhil';
// let name1 = "Akhil";
// let name2 = `Akhil`;
//Indexing in Strings:
let str = "hello"
//         01234
console.log(str[0])
console.log(str[1])
console.log(str[2])
//string length
console.log(str.length)
//Immutable
str[0]="m";
console.log(str)
//Traverse over the string
for(i=0;i<str.length;i++){
    console.log(str[i])
}
//for ..of
for(let ch of str){
    console.log(ch);
}
//concat()
let first ="Akhil"
let last ="Batchu"
console.log(first.concat("",last));
//Objects:collection of key:value pair
let student ={
    personal:{
    name:"Anas",
    rollno:91,
    course:"MERN"
    },
    is_permanent:true,
    greet:function(){
        console.log("welcome")
    },
    //nested objects
    address:{
        city:"Hyd",
        state:"tg",
        pincode:123456
        
    }
};
student.greet()
console.log(student)
//let name="Anas"
//let rollno=91
//let course="MERN"
console.log(student.name)
console.log(student.course)
console.log(student.rollno)

//Add a new property
student.city = "Hyderabad"
console.log(student.city)
//Update the value
student.rollno = 9;
console.log(student.rollno)
//delete property
 delete student.city;
console.log(student);
//create an object
// name:Employee
//store the details of employee
//raise the saalary into 45000
//remove the city
//Write a function expression inside
//the objct and call it outside
//add birth detqails in nested object
let Employee = {
    name:"Employee",
    Job : "Developer",
    salary:100,
    city :"Hyd",
    greet:function(){
        console.log("welcome")
    },
    birthdetails:{
        age:22,
        year:2000

    }
    

};
Employee.greet()

console.log(Employee)
Employee.salary = 45000
console.log(Employee.salary)
delete Employee.city;
console.log(Employee)
//traversing over the object
let emplo = {
    name:"akhil",
    id:10,
    city:"Gnt"
};
// for ..in loop
for(let key in emplo){
    console.log(key,emplo[key]);

}
//only keys
console.log(Object.keys(emplo));
//only values
console.log(Object.values(emplo));
//in  a list format
console.log(Object.entries(emplo));
//for ..of
for(let[key,value] of Object.entries(emplo)){
    console.log(key,value);
}