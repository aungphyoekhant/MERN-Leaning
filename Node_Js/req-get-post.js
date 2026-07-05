let http = require("http");

let routes = {
  GET: {
    "/": () => {
      console.log("Method get and path /");
    },
    "/home": () => {
      console.log("Method get and path /home");
    },
  },

  POST: {
    "/": () => {
      console.log("Method post and path /");
    },
    "/about": () => {
      console.log("Method post and path /about");
    },
  },
};

let start = (req, res) => {
  let reqMethod = req.method;
  let url = req.url;
  routes[reqMethod][url]();
};

let server = http.createServer(start);

server.listen(3000, () => {
  console.log("Server is running is port 3000....");
});
