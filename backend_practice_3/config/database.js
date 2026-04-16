const mongoose=require('mongoose');
require('dotenv').config();

const dbconnect=()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
        console.log("Connection built successful");
    })
    .catch((error)=>{
        console.log("Connection failed");
        console.error(error.message);
        process.exit(1);
    });
}
module.exports=dbconnect;