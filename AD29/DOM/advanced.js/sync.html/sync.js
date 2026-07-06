// console.log("start")
// console.log("second")
// console.log("third")
// console.log("end")

//const { useSyncExternalStore } = require("react");


// //asychrnous
// console.log("start");
// setTimeout(() => {
//     console.log("hello")

// },2000); //2 sec
// console.log("end");

// //settimeout():execute a function "once" after a specified delay

// `
// syntax:
// settimeout(function(){
//     //code

// },delay);
// `

// //example:
// setTimeout(function(){
//     console.log("hello students")
// },3000);


// //example2:
// console.log("program started")
// let timer = setTimeout(()=>{
//     console.log("loading complete")

// },5000);
// console.log(timer)
// console.log("program finished")


// //cleartimeout():stops a timeout before 
// clearTimeout(timer);
// let timer1 = setTimeout(()=>{
//     alert("session expired")
// },10000);
// //cancel timeout
// clearTimeout(timer1)

// //setinterval():
// //repeatedly executes a function
// //after a specified interval

// setinterval(function(){
//     //code
// },delay);


// //example:
// setInterval(function(){
//     console.log("hello")
// },2000);



// //counter example:
// let count = 1
// let counter = setInterval(()=>{
//     console.log(count);
//     count++;
//     if(count == 10){
//         clearInterval(counter)
//     }
// },1000);


// setInterval(()=>{
//     let time = new Date ();
//     console.log(time.toLocaleTimeString())

// },1000);

//OTP expiry
//Splash screen
//Auto logout
//delay notifications
//loading screen

// //TASK:change colors of body using setinterval
// let colors =["red","blue","yellow","green"];
// let index = 0;
// setInterval(()=>{
//     document.body.style.backgroundColor = 
//     colors[index];
//     index++;if(index==colors.length){
//         index = 0;
//     }
// },2000);


// //callbacks:helps you executes task
// //after another task finishes
// //
// function greet(name){
//     console("hello"+name);
// }
// //function order funct
// function process(callback){
//     callback("ratna");
// }
// process(greet);

// //NOte:settimeout():uses callback function
// //settimeout(function(){
  
// //})
// //Async callbacks
// setTimeout(function(){
//     alert("hello")
// })

// //Multiple async tasks:
// `
// login
//   |
// get users 
// |
// get orders
//    |
// Payments 
//    |
//  logout

//  setTimeout() -- callbacks
//  problem:callbacks leads to nested code
//  callback hell:occurs when multiple callbacks nested inside one another
//  1.read
//  2.debug
//  3.maintain
 `

// login(function(){
//     getprofile(function(){
//         getorders(function(){
//             makepayment(function(){
//                 logout(function(){
//                     console.log("done")
//                 });

//             });
//         });
//     });
// });

//to solve the above problem
//promises:represents the eventual completion
//(or failure) of an async  operation
//think of it as a promise that something
//will happened in future
`
// `promises states

//     pending
//        |
//     resolved(success)
//         (or)
//     rejected(failure)
    
// SYNTAX:
// let promise = new promise(function(resolve,reject){

// });


// //create a promise
//  let promise = new Promise((resolve,reject)=>{
//      console.log(resolve("success"));
// });
// console.log(promise)
// //resolve is called:op is successful
// //handle the success
//  promise.then((result)=>{
//      console.log(result)
//  });
// //reject():called when the op fails
//  let promise1 = new
//  Promise((resolve,reject)=>{
//      reject("network error");
//        });
// Promise1.catch((erro)=>{
//     console.log(error)
//  });

// //then():successful execution
// //catch():used to handle the errors
// function login(){
//     return new
//     promise((resolve,reject)=>{
//         let success = true;
//         if(success){
//             resolve("login successful")
//         }
//         else{
//             reject("login failed")
//         }
//     });
// }
// login()
// .then((result)=>{
//     console.log(result);
// })
// .catch((error)=>{
//     console.log(error)
// });

// //callback hell:
// login(function(){

// })


// //promise:
// //login()
// //.then(getprofile)
// //.then(getorders)
// //.catch(error)

// //fake api call
// function fetchdata(){
//     return new
//     Promise((resolve,reject)=>{
//         setTimeout(() => {
//             resolve("data recieved")
            
//         },3000);
//     });
// }
// fetchdata()
// .then((data)=>{
//     console.log(data)
// })
// console.log()

// `
// Create a promise
//        |
//      pending -->reject()->.catch()
//      |        No 
//      success?
//      |yes 
//      resolve()
//      |
//      .then()
 //`
//drawback on promises:
//it works well but when multiple 
//async operations
//are involved the code
//becomes difficult to read
//JAVAScript "Async/Await"
//makes async code look like 
// synchronous code 

//what is async await:
//syntactic sugar built
//on top of promises
//it makes async code:

//`
// 1.easier to read
// 2.easier to  write
// 3.easier to debug
// 4.easier to maintain
// `
//promise example
// login()
// .then(getprofile)
// .then(getorders)
// .then(makepayment)
// .catch(handleerror)

//async/await
async function app(){
    const user = await login();
    const profile = await getprofile();
    const order = await getorders();  
}
//async --> keyword used before function
//  it will automatically makes the function 
// returns a promise
//async function function_name()
//async makes this func return a promise
async function greet(){
    //returned value automatically becomes
    //promise.resolve(...)
    return "welcome to college";
}
//calling
greet().then(message=>{
    console.log(message)
});

//returns number
async function add(){
    return 100;

}
add().then((result)=>{
    console.log(result);

});

//await:keyword waits untill a promise
//is completed
//this can be only used inside async funct
//example:
function fetchdata(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("data loaded")
        },3000)
    });
}
async function display(){
    let data = await fetchdata();
    console.log(data)
}
display();
//TASK:login promise-create
//use async await to finish the above promise
function login(){
    return new
    Promise((resolve)=>{
        setTimeout(()=>{
            resolve("login successful");
        },2000);
    });
}
function login2(){
    return new
    Promise((resolve)=>{
        setTimeout(()=>{
            resolve("hello");
        },2000);
    });
}
async function userlogin(){
    console.log("loading...")
    let result = await login();
    console.log(result);
    //multiple awaits
    let result2 = await login2();
    console.log(result2)
}
userlogin();

//error handling:
`
//try{
    risky code
}
  catch(error)`


try{
    //a is never declared
    console.log(a)

}
catch(error){
    //this block will be executed
    //instead of crashing
    console.log("variable does not exist")
    console.log(error);
}
//try-catch with async await
function payment(){
    return new
    Promise((resolve)=>{
        let success = false;
        if(success){
            resolve("payment successful");
        }
        else{
            rejected("payment failed");

        }
    })
}
async function makepayment(){
    try{
        let result = await payment();
        console.log(result);
    }
    catch(error){
        console.log(error);
    }
    finally{
        console.log("transaction completed")
    }
}
makepayment();