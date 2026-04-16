const mongoose=require('mongoose');

require('dotenv').config();

const dbConnect=()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
        console.log("Connection successful!");
    })
    .catch((error)=>{
        console.log("Error in connecting to the database");
        console.log(error);
        process.exit(1);
    });
}

module.exports=dbConnect;