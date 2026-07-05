let fs = require("fs");

fs.appendFileSync("test.txt", "I Love you");

fs.appendFile("test.txt", "Fimaly", function (err) {
  if (err) {
    console.log(err);
  } else {
    console.log("File Append Successfuly");
  }
});

// unlink is Delete File,
