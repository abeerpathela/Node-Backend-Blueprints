const todo=require('../models/todo');

exports.getToDo=async (request,response) => {
    try{
        const toDos=await todo.find({});
        response.status(200).json(
            {
                success:true,
                data:toDos,
                message:"Data of todo is fetched"
            }
        );
    }
    catch(error){
        console.error(error);
        response.status(500).json(
            {
                success:false,
                error:error.message,
                message:"server error occurred"
            }
        );
    }
};

exports.getToDoById=async (request,response)=>{
    try{
        const id=request.params.id;
        const todo_2=await todo.findById(id);
        if(!todo_2){
           return  response.status(404).json(
                {
                    success:false,
                    message:"No data found for the given ID"
                }
            )
        }
        response.status(200).json(
            {
                success:true,
                data:todo_2,
                message:`Data for ${id} found successfully`
            }
        );
    }
    catch(error){
         console.error(error);
        response.status(500).json(
            {
                success:false,
                error:error.message,
                message:"server error occurred"
            }
        );
    }
};