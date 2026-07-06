//conditional statements
//1.if statement
let age = 20;
if (age>= 18){
    console.log("eligible:")
}
//2.if else
if(age>=18){
    console.log("eligible:")
    document.write("eligible")
}
else{
    console.log("not eligible:")
}
//else if ladder
let marks = 85
if (marks > 90){
    console.log("grade a")
}
else if(marks >= 80){
    console.log("grade b")
}else if(marks >45){
    console.log("grade c")
}
else{
    console.log("fail")
}
//4.Switch statement
let day = 2
switch(day){
    case 1:
        console.log("monday");
        break
    case 2:
        console.log("tuesday");
        break;
    case 3:
        console.log("wednesday");
        break;
    default:
        console.log("invalid day")
}
//for loop:
for (let i = 0; i<=5; i++){
    console.log(i)

}
//print multiplication table of 7
//use template literals
let n = 7;
for(let i = 1;i<=10;i++){
    console.log(`${n}x${i}=${n*i}`)
}

//2.do the sum of all odd numbers
///from 5-50
let total = 0;
for(let i = 1;i<=50;i+=2){
    total +=1

}
console.log(total)
//find the fact of 6
//fact(6) 6_5_4_3_2_1 = 720
let fact = 1
for (let i = 6;i>=1;i--){
    fact *= i;
}
console.log(fact)
//while loop:
let i = 1;
while(i<=5){
    console.log(i)
    i++;
}
//do-while:
//let password;
//do {
//    password = prompt("enter the password")
//}
//while(password != 1234){
 //   console.log("login success")
//}
//break: immediately terminates the 
//cotinue:skips the current iteration
for(let i = 1;i<=10;i++){
    if(i==5){
        continue;
    }
    console.log(i);
}
//do the sum of first n numbers
let p = number(prompt("enter the number 10 "))
let total1 = 0
for (let i = 1; i<=n;i++){
    total1 = total1+i
}
console.log(total1)

//note:do while executes atleast 1 even 
//condition is false



