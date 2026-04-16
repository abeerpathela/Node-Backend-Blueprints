const mongoose=require('mongoose');
require('dotenv').config();
const dbconnect=()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
        console.log("Database connected successfully");
    })
    .catch((error)=>{
        console.log("connection failed with database");
        console.error(error.message);
        process.exit(1);
    })
}
module.exports=dbconnect;