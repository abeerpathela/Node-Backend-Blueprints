const mongoose=require("mongoose");

require('dotenv').config();

const dbConnect=async ()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
        console.log("Database Connected successfully");
    })
    .catch((error)=>{
        console.log("Database connection failed");
    });
}

module.exports=dbConnect;