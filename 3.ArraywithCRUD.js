const express =  require("express");
const app = express();
//mw
app.use(express.json());
//arrya data or create folder model -add data.js and exports.module=[{}]//add path here

let students = [
  {
    id: 1,
    name: "Arun",
    age: 20,
    course: "BCA",
    marks: 85,
  },
  {
    id: 2,
    name: "Priya",
    age: 21,
    course: "BSc CS",
    marks: 90,
  },
  {
    id: 3,
    name: "Karthik",
    age: 22,
    course: "BCom",
    marks: 78,
  },
  {
    id: 4,
    name: "Divya",
    age: 19,
    course: "BBA",
    marks: 88,
  },
  {
    id: 5,
    name: "Rahul",
    age: 20,
    course: "BE CSE",
    marks: 92,
  },
  {
    id: 6,
    name: "Sneha",
    age: 21,
    course: "MBA",
    marks: 81,
  },
  {
    id: 7,
    name: "Vikram",
    age: 23,
    course: "MCA",
    marks: 75,
  },
  {
    id: 8,
    name: "Anitha",
    age: 20,
    course: "BTech IT",
    marks: 95,
  },
  {
    id: 9,
    name: "Suresh",
    age: 22,
    course: "BSc Maths",
    marks: 69,
  },
  {
    id: 10,
    name: "Meena",
    age: 19,
    course: "BA English",
    marks: 87,
  },
];


//always use middleware before http method  🔍1.app.use🔍2.next,logger
const logger =(req,res,next)=>{
    console.log(`${req.method} request to ${req.url}`);
    next();
}//🔍 call loggger fn
app.use(logger)
//server is running
//GET request to /getstudents

//write a get method to fetch student array using router name getstudents and print as json fromat
app.get("/getstudents",(req,res)=>{
    res.json(students);
})
//http://localhost:9089/getstudents

///post method  add a new record by try catch method
app.post("/adduser",(req,res)=>{

    try{
     const { id, name, age ,course,marks} = req.body;
      students.push({ id, name, age, course, marks });
      res.status(201).json({message:"new record added"});
    }

    catch (err){
       next(err)
    }
});

//delete (max use filter)
app.delete("/del/:id",(req,res)=>{
    students = students.filter(s =>s.id !== Number(req.params.id));
    res.json({message:"record is deleted ", students});
})

app.put("/update/:id",(req,res)=>{
    const id = Number(req.params.id);
    students =students.map(s =>s.id === id ? {...s,...req.body}:s)

    res.json({ message: "Data updated Sucessfully", students });
})

console.log(students);
app.listen(9089,()=>{
    console.log("server is running")
})