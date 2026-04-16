const express=require('express');
const routes=express.Router();

const {createComment}=require("../controllers/commentController");

routes.post("/createComment:id",createComment);

module.exports=routes;