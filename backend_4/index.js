const express=require('express');
const app=express();

require('dotenv').config();
port_number=process.env.PORT || 4000;

app.listen(port_number,()=>{
    console.log(`App started successfully at port ${port_number} `);
})

app.use(express.json());

const blog=require("./routes/blog");
app.use("/api/v1",blog);

const dbconnect=require("./config/database");
dbconnect();

app.get('/',(request,response)=>{
    response.send(`<h1>This is a homePage</h1>`);
})
