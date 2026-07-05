let http = require("http");
let url = require("url");

let routes = {
  GET: {
    "/": (req, res) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end("<h1>Get Method => / routes</h1>");
    },
    "/home": (req, res) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end("<h1>Get Method => /home routes</h1>");
    },
  },

  POST: {
    "/": (req, res) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end("<h1>Post Method => / routes</h1>");
    },
    "/about": (req, res) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end("<h1>Post Method => /about routes</h1>");
    },
  },
};

let start = (req, res) => {
  let reqMethod = req.method;
  let urlObj = url.parse(req.url, true);
  console.log(urlObj.pathname);
  const resolveRoute = routes[reqMethod][urlObj.pathname];
  console.log(resolveRoute);
};

let server = http.createServer(start);

server.listen(3000, () => {
  console.log("Server is running is port 3000....");
});
