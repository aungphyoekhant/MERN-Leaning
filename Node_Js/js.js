let http = require("http");

let server = http.createServer(function (req, res) {});

server.listen("8800", function () {
  console.log("Server is runnig at port 8800");
});
