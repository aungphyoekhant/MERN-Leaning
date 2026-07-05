//module
/** 
 var help = function (val) {
  console.log("I will be helping you soon => " + val);
};

module.exports = help;
 */

var fonky = function () {
  console.log("Hello World");
};

var goofy = function () {
  console.log("I am goofy method");
};

// module.exports.fonky = fonky;
// module.exports.goofy = goofy;

module.exports = {
  fonky: fonky,
  goofy: goofy,
};
