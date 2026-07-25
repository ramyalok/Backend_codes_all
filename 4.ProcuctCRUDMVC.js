//......prodct model
let products = [
  {
    id: 1,
    name: "Laptop",
    price: 40000,
    category: "Electronics",
  },
  {
    id: 2,
    name: "Tv",
    price: 30000,
    category: "Electronics",
  },
];

module.exports = products;

//..........product controller
const express = require("express");
const ProductsModel = require("../model_1/productModel");
//1.Get api
const allProducts = (req, res) => {
  res.status(200).json({ message: "All Products", ProductsModel });
};

//2.Post api//create product
const createProduct = (req, res) => {
  const { name, price, category } = req.body;
  const newProduct = {
    id: ProductsModel.length + 1,
    name,
    price,
    category,
  };
  ProductsModel.push(newProduct);
  res.status(201).json({
    message: "New products added successfully",
    newProduct,
    viewProduct: ProductsModel,
  });
};

//3.delete api
const deleteProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const product = ProductsModel.findIndex((data) => data.id === id); //delete id :3
  if (product === -1) // 3 === -1 ,no so no if fn
  {
    return res.status(404).json({ message: "Product not found" });
  }
  //delete product                               //(3,1)3 id ,1 deletecount
  const RemovedProduct = ProductsModel.splice(product, 1);
  console.log(RemovedProduct);
  res.status(200).json({ message: "Product is DEleted", ProductsModel });
};

//Update api

const UpdateProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price, category } = req.body;
  //update panra id ya get panrom
  const product = ProductsModel.find((data) => data.id === id); //2//3
  console.log(product);

  if (!product) {
    //2 no if //3 not found
    return res.status(404).json({ message: "Product Not Found" });
  }
  //update logic
  product.name = name || product.name;
  product.price = price || product.price;
  product.category = category || product.category;
  res.status(200).json({
    message: "product updated sucessfully",
    product,
    allProducts: ProductsModel,
  });
};

module.exports = { allProducts, createProduct, deleteProduct, UpdateProduct };

//product routes
const express = require("express");
const router = express.Router(); //middle ware
const product_controller = require("../controller_2/product_Controller");

router.get("/", product_controller.allProducts);
router.post("/", product_controller.createProduct);
router.put("/:id", product_controller.UpdateProduct);
router.delete("/:id", product_controller.deleteProduct);

//model-controller-router-server mcrs
module.exports = router;

//----------------------------------------------------
// .................user model
let Users = [
  {
    id: 1,
    email: "ramya@gmail.com",
    password: "ram@123",
  },
  {
    id: 2,
    email: "kannan@gmail.com",
    password: "kan@123",
  },
];
 module.exports = Users;

// ........... register./login controller
const express = require("express");
const UserModel = require("../model_1/userModel");

const registerAPI = (req, res) => {
  const { email, password } = req.body;
  //existing user
  const existingUser = UserModel.find((data) => data.email === email);
  if (existingUser) {
    return res.status(400).json({ message: "user already exists" });
  }
  const newUser = {
    id: UserModel.length + 1,
    email,
    password,
  };
  UserModel.push(newUser);
  // res.status(201).json(newUser)
  res
    .status(201)
    .json({ message: "new User added", newUser, allUsers: UserModel });
};

const loginApi = (req, res) => {
  //email,password check //all register users is store in usermodel
  // get values from frontend/postman
  const { email, password } = req.body;
  const checkedUser = UserModel.find(
    (data) => data.email === email && data.password === password,
  );

  if (!checkedUser) {
    return res.status(401).json({ message: "Invalid Credentials" });
  }
  res.status(200).json({ message: "Login Sucessful", user: checkedUser });
};

module.exports = { registerAPI, loginApi };

//user router 
//
const express =require("express");
const router =express.Router();

//security(controll) connect to router
const UserModel = require("../controller/user")
router.post("/register", UserModel.registerAPI);
router.post("/login", UserModel.loginApi);

module.exports = router

//--------------------------------------------------------------
// server.js
const express = require("express");
const app = express();
app.use(express.json()); 
 
const productRouter = require("./router_3/product_Router");
const userRouter = require("./router_3/userModel_Router");

app.use("/jack", productRouter);
app.use("/rose", userRouter);

//for check
app.get("/", (req, res) => {
  res.send("Backend running successfully");
}); //http://localhost:3000/

app.listen(3000, () => {
  console.log("server is running");
});