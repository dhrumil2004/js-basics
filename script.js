console.log("Hello User!");
document.write("<h3>Welcome to the JS world!</h3>");

//Types Of Variables
let name = "Dhrumil"; //String
const age = 20; //Number
var city = "Surat";

//Print Different Types of Variables Value
console.log("Name:", name);
console.log("Age:", age);
console.log("City:", city);

// Different Types Of DataTypes
let isDeveloper = true; //Boolean
let skills = ["HTMl", "CSS", "JS"]; //Array
let user = { name: "Dhrumil", profession: "Web Developer" }; //Object

// Using typeof Operator
console.log(typeof name);
console.log(typeof age);
console.log(typeof city);
console.log(typeof isDeveloper);
console.log(typeof skills);
console.log(typeof user);

// String Concatenation & Template Literals
console.log("Hi! I'm " + name + " from " + city + ".");
console.log(`My age is ${age}.`);

let userName = prompt("Enter Your Name :");
document.write(`<h2>Welcome ${userName} ! Glad to have you in my project.</h2>`);
