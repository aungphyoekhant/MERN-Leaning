const fs = require("fs");

const creatReadStr = fs.createReadStream("text.txt");
const creatWriteStr = fs.createWriteStream(" app.txt", "utf-8");

creatReadStr.on("data", (chank) => {
  console.log(chank);
});
