// GetConn ကို လှမ်းခေါ်လိုက်တယ်,
const db = require("../utils/db").getConn();

// const all = (req, res) => {
//   let products = [];
//   db.collection("products")
//     .find()
//     .forEach((product) => {
//       products.push(product);
//     })
//     .then(() => {
//       res.status(201).json({ con: true, msg: "All Products", result: products });
//     })
//     .catch((err) => {
//       res.status(401).json({ con: false, msg: "Products find error", result: err });
//     });
// };

const all = async (req, res) => {
  try {
    const products = await db.collection("products").find().toArray();
    res.status(200).json({ con: true, msg: "All Products", result: products });
  } catch (err) {
    res.status(500).json({ con: false, msg: "Products find error", result: err });
  }
};

const add = (req, res) => {
  let obj = req.body;
  obj.createed = new Date();
  db.collection("products")
    .insertOne(obj)
    .then(() => {
      res.status(201).json({ con: true, msg: "All Product", result: products });
    })
    .catch((err) => {
      res.status(401).json({ con: false, msg: "Product Adding error", result: err });
    });
};

const modify = (req, res) => {
  let id = req.params.id;
  let obj = req.body;
  let id = Object.db
    .collection("products")
    .updateOne({ _id: id }, { $set: obj })
    .then(() => {
      res.status(201).json({ con: true, msg: "Product Update", result: products });
    })
    .catch((err) => {
      res.status(401).json({ con: false, msg: "Product Updated error", result: err });
    });
};
// ---------Add Product
// const add = (req, res) => {
//   let newProduct = req.body;
//   products.push(newProduct);
//   res.json({ con: true, msg: "New Products Add", result: products });
// };

// //-----------Edit Product
// const modify = (req, res, next) => {
//   let name = req.params.name;
//   let price = req.body.price;

//   let foundProduct = products.find((p) => p.name === name);
//   if (foundProduct) {
//     foundProduct.price = price;
//     res.json({ con: true, msg: "Products Price", result: products });
//   } else {
//     next(new Error("No product with that name"));
//   }
// };

// //----------Delete Product
// const drop = (req, res) => {
//   let name = req.params.name;
//   let foundProduct = products.find((p) => p.name === name);

//   if (foundProduct) {
//     products = products.filter((p) => p.name != name);
//     res.json({ con: true, msg: "Delete Prouct", result: products });
//   } else {
//     next(new Error("No Product with that name"));
//   }
// };

module.exports = {
  all,
  add,
  modify,
  drop,
};
