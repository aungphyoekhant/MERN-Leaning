async function readFileContent() {
  try {
    const data = await fs.readFile("example.txt", "utf8");
    console.log("File content:", data);
  } catch (err) {
    console.error("Error reading the file:", err);
  }
}

readFileContent();
