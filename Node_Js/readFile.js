// let fs = require("fs");

// let data = fs.readFileSync("test.txt", "utf-8");

// console.log(data);

let fs = require("fs");

let data = fs.readFileSync("mine.txt", "utf-8");

fs.writeFileSync("test.txt", data);
