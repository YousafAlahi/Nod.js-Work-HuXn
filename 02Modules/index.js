
// This will allows us to use that function from 
// that (index.js) file, that we can use it right here .....;
// Getting that function right here 

const greet = require("./greet");

greet("Jam khan");


// ==== ++++ 2nd Examples ====== +++++ ;;;;;

// const person = require("./people");
const { person1, person2, person3 } = require("./people");

console.log(person1);
console.log(person2);
console.log(person3);