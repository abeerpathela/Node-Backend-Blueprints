const express=require('express');
const app=express();

require('dotenv').config();

const port_number=process.env.PORT || 4000;

app.use(express.json());

const todoRoutes=require("./routes/todoRoutes");
app.use("/api/v1",todoRoutes);

app.listen(port_number,()=>{
    console.log(`App started successfully ${port_number}`);
})

const dbconnect=require('./config/database');
dbconnect();

app.get('/',(request,response)=>{
    response.send(`<h1>This is a homepage built successsfully</h1>`);
})
