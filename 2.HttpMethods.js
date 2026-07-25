const express =require("express")
const app = express()
app.use(express.json())//buitin middleware
let users = [
  { id: 1, name: "meena", job: "node developer" },
  { id: 2, name: "teeba", job: "jav developer" },
  { id: 3, name: "gyrt", job: "python developer" },
  { id: 4, name: "seens", job: "app developer" },
  { id: 5, name: "gunhs", job: "mobile app developer" }
];
//1.get all records from the user array
app.get("/getusers",(req,res)=>{
    res.json(users)
    console.log("all user details visible now")
})
//2. add new user to the array
app.post("/postusers",(req,res)=>{
    const newuser={
     id:users.length + 1,//5+1
     name:req.body.name,//ho to thunder body addd content
     job:req.body.job

    };
    users.push(newuser);
    res.status(201).json(newuser);
});

//delete remove user
app.delete("/getusers/:id",(req,res)=>{
    users =users.filter(u => u.id != req.params.id);
    res.send("user recore is deleted")
}) 
// delete ==http://localhost:3000/getusers/6

//edit or replace entire user
app.put("/getusers/:id",(req,res)=>{
    const index =users.findIndex(u => u.id == req.params.id);
    if(index !== -1)///proceed to edit
    {
    users[index]={id:Number(req.params.id), name:req.body.name ,job:req.body.job};
    res.json(users[index]);
    }
    else{
        res.status(404).send("user not found")
    }
})
//patch partial edit
app.patch("/getusers/:id",(req,res)=>{
    const u1 = users.find(u =>u.id == req.params.id);
    if(u1){
        u1.name =req.body.name || u1.name;
        u1.job =req.body.job || u1.job;
    res.json(u1);
    }
    else{
        res.status(404).send("user not found here")
    }
})

app.listen(3000,()=>{
    console.log("server is ok")
})