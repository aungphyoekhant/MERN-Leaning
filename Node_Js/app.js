// setTimeout(function () {
//   console.log("My Name is Aung Phyo Khant");
// }, 5000);

/**
 let i = 0;
var myInter = setInterval(function () {
  i++;
  if (i === 5) {
    clearInterval(myInter);
  } else {
    console.log(`I am start working ${i}`);
  }
}, 1000);

var data = require("./helper");
data("My name is Aung Phyo");

 */

// Event Emitter
const { log } = require("console");
var event = require("events");
var myEmitter = new event.EventEmitter();

myEmitter.on("startW", function () {
  console.log("I am start working");
});

let i = 0;
setInterval(function () {
  i++;
  if (i % 3 === 0) {
    myEmitter.emit("startW");
  } else {
    console.log("Hello World");
  }
}, 2000);
