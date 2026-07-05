const http = require("http");

let routes = {
  GET: () => {
    console.log("GET method");
  },
  POST: () => {
    console.log("POST method");
  },
};

// url param ဖမ်းနည်း
const server = http.createServer((req, res) => {
  let reqMethod = req.method;
  console.log(req.url);
});

server.listen(3000, () => {
  console.log("Server is running is port 3000...");
});
