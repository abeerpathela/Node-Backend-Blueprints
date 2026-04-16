const mongoose=require('mongoose');
require('dotenv').config();

const dbconnect= async (request,response)=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
        console.log("database connected successfully");
    })
    .catch((error)=>{
        console.log("Failed to connect database");
        console.error(error.message);
        process.exit(1);
    });
}

module.exports=dbconnect;