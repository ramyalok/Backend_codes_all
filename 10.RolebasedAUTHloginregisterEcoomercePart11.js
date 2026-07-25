//db
const mongoose = require("mongoose");
const connectDB = async()=>{
    try{
        const connect = await mongoose.connect(process.env.MONGODB_URI);
        console.log("Mongo db connected")
    }
    catch(err){
        console.log(err.message);
        process.exit(1)
    }
};
module.exports = connectDB;

//..............model
const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin", "user", "guest"], default: "user" },
});
module.exports = mongoose.model("User_collection", schema);
//.............controller
 const User = require("../models2/user");//model connection
 const bcrypt = require("bcryptjs");
 const generateToken = require("../utils6/generatetoken");
 
 // REGISTER
 exports.register = async (req, res) => {
   try {
     const { username, email, password, role } = req.body;
     const userExists = await User.findOne({ email });
 
     if (userExists)
       return res.status(400).json({
         message: "User already exists",
       });
     const hashedPassword = await bcrypt.hash(password, 10);
     const newuser = await User.create({
       username,
       email,
       password: hashedPassword,
       role,
     });
     res.status(201).json({
       message: "User registered successfully",
       success: true,
       data: newuser,
     });
   } 
   catch (error) {
     res.status(500).json({ message: error.message });
   }
 };
 
 // LOGIN
 exports.login = async (req, res) => {
   try {
     const { email, password } = req.body;
     const registerduser = await User.findOne({ email });
     if (!registerduser) {
       return res.status(404).json({ message: "User not found" });
     }
     const isMatch = await bcrypt.compare(password, registerduser.password);
     if (!isMatch) {
       return res.status(401).json({ message: "Invalid credentials" });
     }
     const token = generateToken(registerduser._id);
     res.status(201).json({
       message: "login successfully",
       success: true,
       token,
       data:registerduser,
     });
   } catch(error) {
     res.status(500).json({ message: error.message });
   }
 };
 
  
 
 // FORGOT PASSWORD
 
 exports.forgotPassword = async (req, res) => {
   try {
     const { email, password } = req.body;
     // check email
     const user = await User.findOne({
       email,
     });
 
     if (!user) {
       return res.status(404).json({
         message: "User not found",
       });
     }
     // hash new password
     const hashedPassword = await bcrypt.hash(password, 10);
     // update
     user.password = hashedPassword;
     await user.save();
     res.status(200).json({
       success: true,
       message: "Password updated",
     });
   } catch (error) {
     res.status(500).json({
       message: error.message,
     });
   }
 };



//....................authMW
const jwt = require("jsonwebtoken");
const User = require("../models2/user");
// /AUTH MIDDLEWARE VERIFY TOKEN
module.exports = async (req, res, next) => {
  try {
    //const token = req.headers.authorization?.split(" ")[1];
    console.log("HEADERS:", req.headers);
    const token = req.headers.authorization?.split(" ")[1];
    console.log("TOKEN:", token);
    if (!token) {
      return res.status(401).json({
        message: "Unauthorized", //login required to verify token no login so unauthorized
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("iam decoded id ", decoded);
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({
        message: "User not found after login check",
      });
    }
    console.log(decoded); //iam decoded id  { id: '6a2c47cb2be72542423f4144', iat: 1781351678, exp: 1781956478 }
    req.user = user;
    
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid Token",
    });
  }
};
//
// routes
const express = require("express");
const router = express.Router();
const auth = require("../controller3/auth.controller");
router.post("/register", auth.register);
router.post("/login", auth.login);
module.exports = router;
