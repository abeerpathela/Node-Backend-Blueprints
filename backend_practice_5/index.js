const express=require("express");
const app=express();

require('dotenv').config();
const Port_Number=process.env.PORT;

app.use(express.json());

const blog=require("./routes/blog");
app.use("/api/v1",blog);

const dbconnect=require('./config/database');
dbconnect();

app.listen(Port_Number,()=>{
    console.log(`App started at port number ${Port_Number}. `);
})

app.get('/',(request,response)=>{
    response.send(`<h1>This is a homepage</h1>`);
})