const express=require('express');
const routes=express.Router();

const {createToDo}=require('../controllers/createToDo');
const {getToDo, getToDoById }=require("../controllers/getToDo");
const {updateToDo}=require("../controllers/updateToDo");
const {deleteToDo}=require("../controllers/deleteToDo");

routes.post('/createToDo',createToDo);
routes.get("/getToDo",getToDo);
routes.get("/getToDo/:id",getToDoById);
routes.put("/updateToDo/:id",updateToDo);
routes.delete("/deleteToDo/:id",deleteToDo);

module.exports=routes;