const express=require('express');
const routes=express.Router();

const {createToDo}=require('../controllers/createToDo');
routes.post("/createToDo",createToDo);

module.exports=routes;
