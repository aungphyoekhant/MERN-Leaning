let fs = require("fs");
var tester = function () {
  console.log("I am from Test Module");
};

module.exports = tester;

fs.unlinkSyncn("MyText.txt");
