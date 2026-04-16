const express=require('express');
const app=express();

require('dotenv').config();
const port_number=process.env.PORT || 4000;


app.use(express.json());

app.listen(port_number,()=>{
    console.log("App started successfully");
});

const toDoRoutes=require('./routes/todoRoutes');
app.use("api/v1",toDoRoutes);

// database connection 
const dbconnect=require('./config/database');
dbconnect();

app.get('/',(request,response)=>{
    response.send(`<h1>A homepage is created successfully</h1>`);
})