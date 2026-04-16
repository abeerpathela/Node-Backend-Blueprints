const todo=require('../models/todo');
exports.createToDo=async(request,response)=>{
    try{
        const {title,description}=request.body;
        const result=await todo.create({title,description});
        response.status(200).json(
            {
                success:true,
                data:result,
                message:"Entry successful"
            }
        )
    }
    catch(error){
        console.log(error);
        console.error(error);
        response.status(500).json(
            {
                success:false,
                data:"Internal server error",
                message:error.message
            }
        )
    }
};