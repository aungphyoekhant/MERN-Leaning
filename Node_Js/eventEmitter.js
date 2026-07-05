//Event Emitter => events
// Event Listen, emit

var evente = require("events");

var myEmitter = new event.EventEmitter();
myEmitter.on("donow", () => {
  console.log("I am strat working");
});

myEmitter.emit("donow");
