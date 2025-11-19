


// What is Modules?

// Tell other file you can use this same function 

// const greet = ()=> {
//     console.log("Hello World", username);
// }

function greet(user) {
    console.log("Hello", user);
}

// tell other file you can access this function
module.exports = greet;