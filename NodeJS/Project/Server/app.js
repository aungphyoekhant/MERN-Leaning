const express = require("express");
// const path = require("path");

const app = express();
app.use(express.json());
app.use(express.urlencoded());

//----------------------------------------------------------------

const init = () => {
  app.listen(3000, () => {
    console.clear();
    console.log("Server is running at port 3000...");
  });

  const userRoute = require("./routes/user");
  const productRoute = require("./routes/product");

  app.use("/users", userRoute);
  app.use("/products", productRoute);
};

//Connet to db = > success doing
const { connectDB } = require("./utils/db");
connectDB((err) => {
  if (!err) {
    init();
  } else {
    console.log("Connection Error" + err);
  }
});

//This is created server...

/*
This is sendFile.....
app.get("/names", (req, res) => {
  res.sendFile(path.join(__dirname, "/index.html"));
});
*/

// app.get("/users", (req, res) => {
//   let users = [];
//   db.collection("users")
//     .find()
//     .forEach((user) => users.push(user))
//     .then(() => {
//       console.log(users);
//       res.json({ con: true, msg: "All users", result: users });
//     })
//     .catch((err) => {
//       res.json({ con: false, msg: "User Fetch Error" });
//     });
// });

// app.post("/users", (req, res) => {
//   let obj = req.body;
//   db.collection("users")
//     .insertMany(obj)
//     .then(() => {
//       res.status(201).json({ con: true, msg: "Users Created" });
//     })
//     .catch((err) => {
//       res.status(500).json({ con: false, msg: err });
//     });
// });

// app.post("/users", (req, res) => {
//   let obj = req.body;
//   db.collection("users")
//     .insertOne(obj)
//     .then(() => {
//       res.status(201).json({ con: true, msg: "Users Created" });
//     })
//     .catch((err) => {
//       res.status(500).json({ con: false, msg: err });
//     });
// });
