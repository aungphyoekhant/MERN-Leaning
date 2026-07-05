const express = require("express");
const router = express.Router();
const Controller = require("../controllers/product");
//-----------------------------------------------

router.get("/", Controller.all);
router.post("/", Controller.add);
router.modify("/:id", Controller.modify);
router.drop("/:id", Controller.drop);

module.exports = router;

//------------------------------------------------------------

/*
//------------GET-----------------//
router.get("/", (req, res) => {
  res.json({ con: true, msg: "All Products", result: products });
});

//--------------Post------------//
router.post("/", (req, res) => {
  let newProduct = req.body;
  products.push(newProduct);
  res.json({ con: true, msg: "New Products Add", result: products });
});

//--------------Patch----------------//
router.patch("/:name", (req, res) => {
  let name = req.params.name;
  let price = req.body.price;

  let foundProduct = products.find((p) => p.name === name);
  if (foundProduct) {
    foundProduct.price = price;
    res.json({ con: true, msg: "Products Price", result: products });
  } else {
    next(new Error("No product with that name"));
  }
});

//-------Delete------------//
router.delete("/:name", (req, res) => {
  let name = req.params.name;
  let foundProduct = products.find((p) => p.name === name);

  if (foundProduct) {
    products = products.filter((p) => p.name != name);
    res.json({ con: true, msg: "Delete Prouct", result: products });
  } else {
    next(new Error("No Product with that name"));
  }
});
*/

//---------------------------------------------------
