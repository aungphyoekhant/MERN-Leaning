let fs = require("fs");

let myReadableStr = fs.createReadStream("text.txt");

myReadableStr.on("data", function (chunk) {
  console.log(chunk);
});
