// Checking if a number is greater than another number:

let num1 = 5;
let num2 = 8;
console.log("I am regular upper code");

if(num1 > num2){
  console.log("num1 is greater than num2");
}else{
 console.log("Nope,num1 is not greater");
}
console.log("I am regular bottom code");

// Checking if a string is equal to another string:

let username="chai";
let anotherusername="chai";

if(username == anotherusername){
     console.log("Pick another username");
}else{
     console.log("You can pick this username");
}

let score="44";

if(typeof score === "number"){
     console.log("Yep, this is a number");
}else{
     console.log("No, that is not a number");
}

let isReady = false;
if (isReady) {
 console.log("T is ready!");
} else {
 console.log("T is not ready");
}

let items = []; 
console.log(items.length); 
if (items.length === 0) {
 console.log("Array is empty");
} else {
 console.log("Array is NOT empty");
}