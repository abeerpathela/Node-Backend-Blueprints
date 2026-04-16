const express=require('express');
const app=express();

// require("dotenv").config();

app.use(express.json());

const routes=require("./routes/router");
app.use("/api/v1",routes);

app.listen(3000,()=>{
    console.log("Server started at port number 3000");
})

const dbConnect=require("./config/database");
dbConnect();