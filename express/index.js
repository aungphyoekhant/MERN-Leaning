const { log } = require("console");
let http = require("http");
let url = require("url");
let routes = {
  GET: {
    "/": () => console.log("Method GET and path /"),
    "/home": () => console.log("Method GET and path/home"),
  },
  POST: {
    "/": () => console.log("Methosd Post and path /"),
    "/about": () => console.log("Method Post and path /about"),
  },

  NA: (req, res) => {
    res.writeHead(404);
    res.end("<h1> No Page for that route! </h1>");
  },
};

let start = (req, res) => {
  let reqMethod = req.method;
  let urlObj = url.parse(req.url, true);
  console.log(urlObj.pathname);

  let resolveRoute = routes[reqMethod][urlObj.pathname];
  if (resolveRoute != null && resolveRoute != undefined) {
    resolveRoute(req, res);
  } else {
    routes["NA"](req, res);
  }
  console.log(req.url);
};

let server = http.createServer(start);

server.listen(3000, (req, res) => {
  console.log("Server is running at port 3000....");
});
