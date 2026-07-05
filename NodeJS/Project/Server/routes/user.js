const express = require("express");
const router = express.Router();

const Controller = require("../controllers/user");

router.get("/", Controller.all);
router.post("/", Controller.add);
router.patch("/:name", Controller.modify);
router.delete("/:name", Controller.drop);

module.exports = router;

//-------------------------------------------------------------
//-------Get----------//

/*
router.get("/", (req, res) => {
  res.json({ con: true, msg: "All user", result: users });
});
*/

//-----Post-------//
/*
router.post("/", (req, res) => {
  let newUser = req.body;
  users.push(newUser);
  res.json({ con: true, msg: "New user added", result: newUser });
});*/

//----Patch-----//
/*
router.patch("/:name", (req, res, next) => {
  let name = req.params.name;
  let salary = req.body.salary;
  let nameUser = users.find((s) => s.name === name);
  if (nameUser) {
    nameUser.salary = salary;
    res.json({ con: true, msg: "All user", result: nameUser });
  } else {
    next(new Error("No user with that name"));
  }
});*/

//------Delete-------//
/*
router.delete("/:name", (req, res, next) => {
  let name = req.params.name;
  let foundUser = users.find((s) => s.name === name);
  if (foundUser) {
    users = users.filter((s) => s.name != name);
    res.json({ con: true, msg: "All user", result: users });
  } else {
    next(new Error("Delete User Successful"));
  }
});*/
