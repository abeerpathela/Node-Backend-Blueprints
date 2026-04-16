const express=require('express');
const app=express();

const bodyParser=require('body-parser');
app.use(bodyParser.json());

app.listen(3000,()=>{
    console.log("Server started at port no 3000");
});

app.get('/',(request,response)=>{
    response.send("Hello World");
})

app.post('/api/cars',(request,response)=>{
    const {name,brand}=request.body;
    console.log(name);
    console.log(brand);
    response.send("Car data submitted successfully");
});

const mongoose=require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/cars',{
    useNewUrlParser:true,
    useUnifiedTopology:true
})
.then(()=>{
    console.log("Connection Successful");
})
.catch((error)=>{
    console.log("Connection Failed");
});

