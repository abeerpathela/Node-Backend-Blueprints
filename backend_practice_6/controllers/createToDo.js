const toDo=require("../models/createToDoModel");
const createToDo=async (request,response) =>{
    try{
        const {title,description}=request.body;
        const result=await toDo.create({title,description});
        response.status(200).json(
            {
            success:true,
            data:result,
            message:"Created a ToDo successfully"
            }
        );

    }
    catch(error){
        response.status(500).json(
            {
                success:false,
                message:"Failed to create a todo"
            }
        )
    }
}

module.exports=createToDo;
