 //.................model people
const mongoose = require("mongoose");
//const s1 = new mongoose.schema({{},{},{}...});
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  jobRole: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: Boolean,
    required: true,
  },
});
////////                      tablename, schema name
module.exports = mongoose.model("profile", userSchema);


//...............controller people
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();
app.use(express.json());


//collection/table connection
const s1 = require("./model/people");//collection schema import

// Insert Record
app.post("/adduser", (req, res) => {
  const people = new s1(req.body);
  people.save()
    .then(() => {
      res.status(201).json({ people, message: "Record added successfully" });
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

//retrieve all records from the database
//http://localhost:6000/alluser
app.get("/alluser", async (req, res) => {
  try {
    const data = await s1.find();
    res.status(200).json({ data, message: "Records retrieved successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

//delete a record from the database
//id is dynamic and we can pass any id to delete the record
//http://localhost:6000/alluser/6a143d4854846b18bdfd3dc2
app.delete("/alluser/:id", async (req, res) => {
  try {
    const data = await s1.findByIdAndDelete(req.params.id);
    res.status(201).json({ data, message: "Record deleted successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

//http://localhost:6000/alluser update record using request body{"id":"6a143d4854846b18bdfd3dc2","name":"Rohit","age":30,"city":"Pune","status":true}
app.put("/alluser", async (req, res) =>{
  const user =await s1.findByIdAndUpdate(req.body.id,
    {
      name: req.body.name,
      age: req.body.age,
      city: req.body.city,
      status: req.body.status
    },
    {new: true}//accept the updated record and return the updated record in response
    );
    res.status(200).json({user, message: "Record updated successfully"});
    console.log("Record updated successfully");
});

// mongo DB Connection + Server Start this is professional structure way to connect to mongoDB and start the server
if (mongoose.connect("mongodb://localhost:27017/studentDB")) {
  console.log("MongoDB connection successful");
} else {
  console.log("MongoDB connection failed");
}
 app.listen(process.env.PORT, () => {
    console.log("Server is running on port " + process.env.PORT);
  }); 
