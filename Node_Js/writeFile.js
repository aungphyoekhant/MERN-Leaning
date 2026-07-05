// if you read para needed 2,
//file read
//file write

let fs = require("fs");

/*

fs.writeFileSync("test.txt", "My Test");
let data = "My name is Aung Phyo Khant, I 'm from Yangon, My parents are U Thanug Shwe and Daw San Yu";

fs.writeFileSync("test.txt", data);

fs.writeFile("test.txt", "My name is John", function (err) {
  if (err) {
    console.log(err);
  } else {
    console.log("File Successfuly write");
  }
});
*/

fs.readFile("test.txt", "utf-8", function (err, result) {
  if (err) {
    console.log(err);
  } else {
    console.log(result);
  }
});
