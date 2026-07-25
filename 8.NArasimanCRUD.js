//Server.js//PORT = 8080
//MONGODB_URI = mongodb://localhost:27017/My_Revision_CRUD
const express = require("express");
const app = express();
require("dotenv").config();

const dbconnect = require("./config1/dbconnection.config");
dbconnect();

const productRouutes = require("./routes4/product.routes");
app.use(express.json());

app.use("/products", productRouutes);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
}); 

//config DB
const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.Mongodb_URI);
    console.log("database connect");
  } catch (err) {
    console.log(err.message);
    process.exit(1);
  }
};
module.exports = connectDB;
//product model
const mongoose =require("mongoose");
const productSchema = new mongoose.Schema({
    name:{
        type:String,required:true
    },
    price:{
        type:Number,required:true
    },
    title:{
        type:String,required:true
    },
    category:{
        type:String,required:true
    }
},{timestamps:true}); 

module.exports =mongoose.model("ProductTable",productSchema);

//controller
const productModel = require("../models2/products.models");
const createProduct = async(req,res)=>{
    try
    {
        const newProduct = await productModel.create(req.body);
        res.status(201).json({
            success:true,
            message:"Product created successfully",
            data:newProduct
        });
    }
    catch(err)
    {
        res.status(500).json({ message:err.message });
    }
}
const getAllProducts = async(req,res)=>{
    try
    {
      const products = await productModel.find();
      res.status(200).json(products);  
    }
    catch(err)
    {
        res.status(500).json({ message:err.message });
    }
}
const updateProduct = async(req,res)=>{
    try
    {
      const updateProduct = await productModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      ); 
      if(!updateProduct){
        return res.status(404).json({success:false, message:"Product not found"});
      }
      res.status(200).json({success:true,message:"Product updated successfully", data:updateProduct});
    }
    catch(err)
    {
        res.status(500).json({ message:err.message });
    }
}
const deleteProduct = async(req,res)=>{
    try
    {
        const deletedProduct = await productModel.findByIdAndDelete(req.params.id);
        if(!deletedProduct){
            return res.status(404).json({success:false, message:"Product not found"});
        }
        res.status(200).json({success:true, message:"Product deleted successfully"});
    }
    catch(err)
    {
        res.status(500).json({ success:false, message:err.message });
    }
}

module.exports ={
    createProduct,
    getAllProducts,
    updateProduct,
    deleteProduct
};
//routes
const express= require("express");
const router =express.Router();

const productController = require("../controllers3/product.controller");

//http://localhost:8080/products/create
router.post("/create",productController.createProduct);
router.get("/",productController.getAllProducts);
//http://localhost:8080/products/update/:id
router.put("/:id",productController.updateProduct);
router.delete("/:id",productController.deleteProduct);

module.exports =router;