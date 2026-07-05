var event = require("events");

var myEmitter = new event.EventEmitter();

myEmitter.on("startW", () => {
  console.log("I am Start Working");
});

// myEmitter.emit("startW"); // startW, if have Emit , shaw log,

let i = 0;

setInterval(() => {
  i++;
  if (i % 3 === 0) {
    myEmitter.emit("startW");
  } else {
    console.log("Wating for Emit");
  }
}, 2000);
