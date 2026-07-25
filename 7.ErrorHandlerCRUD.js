//config
const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log(" database connected  ");
  } catch (err) {
    console.log("Database Error :", err.message);
    process.exit(1);
  }
};
module.exports = connectDB;

//model student
const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  course: { type: String, required: true },
  date: { type: Date, default: Date.now },
  city: { type: String, required: true },
});

module.exports = mongoose.model("student_Data_Table", studentSchema);

//errormw
const errorHandler = (err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: err.message,
    stack: err.stack,
  });
};
module.exports = errorHandler;

//controller student
//model(data)--controller(http methods)--router(call get routes)
const S1 = require("../model/student");
//post//create student
const createStudent = async (req, res, next) => {
  try {
    const Newstudent = await S1.create(req.body);
    res.status(201).json({
      success: true,
      data: Newstudent,
      message: "Student Created sucessfully",
    });
  } catch (error) {
    next(error);
  }
}; 
//get//get all student
const getAllStudents = async (req, res, next) => {
  try {
    const All_Students = await S1.find();
    res.status(200).json({
      success: true,
      count: All_Students.length,
      data: All_Students,
      message: "All Students Found sucessfully",
    });
  } catch (error) {
    next(error);
  }
};

//get//get single student
const getStudentbyId = async (req, res, next) => {
  try {
    const Single_student = await S1.findById(req.params.id);
    if (!Single_student) {
      return res
        .status(404)
        .json({ success: false, message: "student Not Found" });
    }
    res.status(200).json({
      success: true,
      data: Single_student,
      message: "Student Found sucessfully",
    });
  } catch (error) {
    next(error);
  }
};

//update student
const updateStudent = async (req, res, next) => {
  try {
    const updated_student = await S1.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );

    if (!updated_student) {
      return res
        .status(404)
        .json({ success: false, message: "student Not Found" });
    }
    res.status(200).json({
      success: true,
      data: updated_student,
      message: "Student Updated sucessfully",
    });
  } catch (error) {
    next(error);
  }
};

//delete student
const deleteStudent = async (req, res, next) => {
  try {
    const deleted_student = await S1.findByIdAndDelete(req.params.id);
    if (!deleted_student) {
      res.status(404).json({ success: false, message: "student Not Found" });
    }
    res.status(200).json({
      success: true,
      data: deleted_student,
      message: "Student Deleted sucessfully",
    });
  } catch (error) {
    next(error);
  }
};
const studentControllerMethods = {
  createStudent,
  getAllStudents,
  getStudentbyId,
  updateStudent,
  deleteStudent,
};
module.exports = studentControllerMethods;

//..........router
const express = require("express");
const router = express.Router(); //router level mw stmt
//importing controller methods
const studentController = require("../controller/studentController");

router.post("/", studentController.createStudent);
router.get("/", studentController.getAllStudents);
router.get("/:id", studentController.getStudentbyId);
router.put("/:id", studentController.updateStudent);
router.delete("/:id", studentController.deleteStudent);

module.exports = router;

//............server.js
const express = require("express");
const app = express();
app.use(express.json());
const dotenv = require("dotenv");  
dotenv.config();

//connect db
const connectDB = require("./config/db");
connectDB();

//router connection
const studentRouter = require("./aRouter/studentRouter");
//call router
app.use("/strecord", studentRouter);

//error handler middleware
const errorHandler = require("./middleware/errormiddleware");
app.use(errorHandler); //call error handler middleware

app.listen(process.env.PORT, () => {
  console.log(`server is running on port ${process.env.PORT}`);
});