// Server initialization 
const express= require('express');
const app=express();

// Used to parse req.body in express -> put or post routes 
const bodyParser=require('body-parser');
app.use(bodyParser.json());

// Server started at port no 3000
app.listen(3000,()=>{
    console.log("Server started at port no 3000");
});

// Routes
app.get('/',(request,response)=>{               // get route -> used for reteriving or getting some data 
    response.send("Hello World");
})

app.post('/api/cars',(request,response)=>{      // post route -> used for submitting some type of data 
    const {name,brand}=request.body;
    console.log(name);
    console.log(brand);
    response.send("Car data submited successfully");
});

const mongoose=require('mongoose');                 // It is to connect mongoDB with express js 
mongoose.connect('mongodb://localhost:27017/cars',{
    useNewUrlParser:true,
    useUnifiedTopology:true
})
.then( ()=>{
    console.log("Connection between mongoDb and express js is succesful.");
})
.catch(()=>{
    console.log("Connection failed ");
});