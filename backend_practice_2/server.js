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

app.post('/abcd/efgh',(request,response)=>{
    const {a,b}=request.body;
    console.log(a);
    console.log(b);
    response.send("Data recieved successfully");
})

const mongoose=require('mongoose');
mongoose.connect('mongodb://localhost:27017/cars',{
    useNewUrlParser:true,
    useUnifiedTopology:true
})
.then(()=>{
    console.log("Connection Successful");
})
.catch(()=>{
    console.log("Connection failed");
});
