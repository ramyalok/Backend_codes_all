 
const express = require("express");
 
const app = express();

 
let port = 3000;
// app.listen(3000, () => {});
app.listen(port, () => {
  console.log(`Server is running on port ${port} suceessfully`);
});

 
app.get("/", (req, res) => {
  res.send("welcome to backend class started get ready");
}); //localhost:3000 this is the route we are creating
app.get("/ramya", (req, res) => {
  res.send("welcome to backend class started"); //localhost:3000/ramya
});
app.get("/ramya1", (req, res) => {
  res.send(`<h1>welcome to backend class started join</h1>`); //http://localhost:3057/ramya1
});

app.listen(3057, () => {
  console.log("Server is running on port 3057 successfully");
});

const fs = require("fs");
fs.mkdir("myfolder", (err) => {
  if (err) {
    console.log(err);
  }
  console.log("folder created successfully");
});

 

fs.writeFile("myfolder/hello.txt", "welcome to backend class", (err) => {
  if (err) {
    console.log(err);
  }
  console.log("File created successfully");
});

//-------------------------------file.js
const fs = require("fs");
//create dir
fs.mkdir("newfile", (err) => {
  if (err) {
    console.log(err);
  }
  console.log("folder created");
});
//to run the file use node file.js in terminal //op is node file.js ///folder created

//how to create file inside folder //write a file 
fs.writeFile("newfile/hello.txt", "welcome to node js and express js", (err) => {
  if (err) {
    console.log(err);
  }
  console.log("file created");
});

//append file to existing file
fs.appendFile("newfile/hello.txt",
   " This is an appended line to the previous text .", (err) => {
  if (err) {
    console.log(err);
  }
  console.log("file updated");
});

//delete a file
fs.unlink("newfile/dummy1.txt",(err)=>{
  if(err){console.log(err);}
  console.log("dummy 1 file deleted ")
})

//rename a file
fs.rename("newfile/dummy2.txt","newfile/dummy3.txt",(err)=>{
  if(err){console.log(err);}
  console.log("dummy 2 file renamed to dummy 3")
})

//read a file
fs.readFile("newfile/dummy3.txt","utf-8",(err,data)=>{
  if(err){console.log(err);}
  console.log(data);
})
//----------------------------------------------read folder files read.js

//to read file name in any folder we have given
const fs = require("fs");

fs.readdir("newfile", (err, files) => {
  if (err) {
    console.log(err);
  } else {
    console.log(files);
  } //op is [ 'dummy3.txt', 'hello.txt' ]
});
//to run the file use node read.js in terminal //op is [ 'dummy3.txt', 'hello.txt' ]

//use foreach loop to read file name in any folder we have given
 

fs.readdir("newfile", (err, files) => {
  if (err) {
    console.log(err);
  } 
  else {
    console.log(files);
    files.forEach((file)=>{
        fs.readFile(`newfile/${file}`,"utf-8",(err,data)=>{
            if(err){console.log(err);}
            console.log(`content of ${file} is : ${data}`);
        })
    })
  }  
});





//-------------------------------------------------------http.js
//nodejs connect the server without express framework by using the http module
//we can use res.send,res.write
const http=require("http");
const fs=require("fs");
const app =http.createServer((req,res)=>{
    if(req.url==="/hello")
    { res.write(`<h1>Hello World iam hello route</h1>`);
      res.end();
      return;

    }
    if(req.url ==="/kanan")
    {
        res.write(`<h1>Welcome to my server iam kanan route</h1>`);
        res.end();
        return;
    }
    if(req.url ==="/ramya")
    {
        res.write(`<h1>Welcome to my server iam ramya route</h1>`);
        res.end();
        return;
    }
    res.write(
        `<div>
        
        <h1 style="color:blue">hi am a server port no is 4000</h1>
        <p>welcome  to the backend</p>
        </div>
        `)
})
app.listen(4000,()=>{
    console.log("server is running on port 4000");
}) 

//to run the server use the command node http.js in terminal and 
// then open the browser and type localhost:4000 to see the output.
//  you can also use localhost:4000/hello to see the hello route 
// and localhost:4000/ramya to see the ramya route.

///--------------------OS .js
const os =require("os");
//to get the os information,the cpu architecture
console.log("User system Platform",os.platform());
 
console.log("CPU Architecture",os.arch());
console.log("OS type",os.type());
console.log("OS Release",os.release());
console.log("OS version",os.version());
console.log("Total Memory",(os.totalmem()/(1024 **3)).toFixed(2));
console.log("Free Memory",(os.freemem()/(1024 **3)).toFixed(2));
console.log("Display up time",(os.uptime()/3600).toFixed(2));
console.log("user info",os.networkInterfaces());
//--------------------enitter fn
const EventEmitter =require("events");
const chatevents = new EventEmitter();//new->instance
//on- once it is started,it will never off
chatevents.on("newmsg",(user,message)=>{
    console.log(`newmsgfunction from ${user}: ${message}`)
})
chatevents.emit("newmsg","mohanlan","iam ur frnd")

// payment event--once method
//method it will occur once,it will automatically ignored another emit
const paymentEvent = new EventEmitter();
paymentEvent.once("processingpayment",(amount)=>{
    console.log(`payment of ${amount} processed sucessfully`)
}) 
console.log("user clicked pay button");
paymentEvent.emit("processingpayment",500);
console.log("user clicked again");
paymentEvent.emit("processingpayment", 600);
console.log("user clicked again--no chnage");