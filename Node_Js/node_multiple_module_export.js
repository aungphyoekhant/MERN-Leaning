//Event Emitter => event
const { log } = require("console");
var event = require("events");

var myEmiter = new event.EventEmitter();

myEmiter.on("donow", function (val) {
  console.log(`I am start working ${val}`);
});

myEmiter.emit("donow", "Hello Myanmar");
