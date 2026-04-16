const express=require('express');
const app=express();

require('dotenv').config();
const Port_Number=process.env.PORT || 3000;

app.use(express.json());

const toDoRoutes=require('./routes/todo');

app.use("/api/v1",toDoRoutes);

app.listen(Port_Number,()=>{
    console.log("App Started Running Successfully "+Port_Number);
})

const dbConnect=require("./config/database");
dbConnect();

app.get('/',(request,response)=>{
    response.send("This is Home Page!");
})



