//model login
const mongoose = require ("mongoose");
const loginSchema = new mongoose.Schema({
    username:String
});
module.exports = mongoose.model("Login",loginSchema);
//register model
const mongoose = require ("mongoose");
const registerSchema = new mongoose.Schema({
    username:String,
    password:String,
    location:String
});
module.exports = mongoose.model("Register",registerSchema);

// server,js
const express= require("express");
const app = express();
 
const mongoose = require("mongoose");
const cors = require("cors");//to integrate frontend and backend
const jwt = require("jsonwebtoken");
const bcrypt =require("bcryptjs");
require("dotenv").config();
//middlewares
app.use(cors());
app.use(express.json());


//connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(()=>{console.log("mongo db connected")})
.catch((err)=>{console.log(err)});

//importing models
const Register = require("./models/register");
const Login = require("./models/login"); 
 
//registerApi
app.post("/register",async (req,res)=>{
    const {username,password,location} = req.body;
    const hashedPassword = await bcrypt.hash(password,10);
    const newUser = new Register ({
        username,
        password:hashedPassword,
        location
    });
    await newUser.save();
    res.json({message:"User registered successfully"});
})

//login api
app.post("/login",async(req,res)=>{
    const {username,password} = req.body;
    const user = await Register.findOne({username});

    if(!user){
        return res.status(400).json({message:"User Not Registerd"});
    }

    const checkPassword = await bcrypt.compare( password, user.password);

    if(!checkPassword){
        return res.status(400).json({message:"wrong password"});
    }

    //jwt token generation 2 fun - jwt.sign(payload,secretKey) jwt.verify(token,secretKey)
    const token = jwt.sign(
        {id:user._id},
        process.env.JWT_SECRET,//inbuild jwt secret key strore in locastorage in 1 hr
        {expiresIn:"1h"}
    );
     //save  login DATA collection
     const loginData = new Login({
         username
     });
     await loginData.save();
    res.json({message:"Login successful",token});//no need to print token
});
 
 
app.listen( process.env.PORT,()=>{
    console.log("Server is running on port " + process.env.PORT);
}); 