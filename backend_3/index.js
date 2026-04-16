const express=require('express');
const app=express();

require('dotenv').config();

app.use(express.json());

const toDoRoutes=require('./routers/todoRoutes');
app.use("/api/v1",toDoRoutes);

const Port_number=process.env.PORT;

app.listen(Port_number,()=>{
    console.log(`Server started successfully at port number ${Port_number}`);
})

const dbconnect=require('./config/database');
dbconnect();

app.get('/',(request,response)=>{
    response.send(`<h1>This is a homepage built successfully</h1>`);
})



