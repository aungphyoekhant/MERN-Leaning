const fs = require("fs");

async function saveFile() {
  try {
    const data = "Hello! This text will be saved to the file.";
    await fs.writeFile("example.txt", data, "utf8");
    console.log("File saved successfully!");
  } catch (err) {
    console.error("Error writing the file:", err);
  }
}

saveFile();
