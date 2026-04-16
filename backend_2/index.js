const express=require('express');
const app=express();

require('dotenv').config();
const Port_Number=process.env.PORT || 4000;

// Middle Ware to parse json body request 
app.use(express.json());

const toDoRoutes=require('./routes/todoRoutes.js');

app.use(toDoRoutes);

app.listen(Port_Number,()=>{
    console.log("App started successfully");
})

// connecting mongodb
const dbconnect=require('./config/database');
dbconnect();

app.get('/',(request,response)=>{
    response.send(`<h1>This is a home page built successfully</h1>`);
});
