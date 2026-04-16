const todo=require('../models/todo');

exports.getToDo = async (request,response)=>{
    try{
        const todo_2=await todo.find({});
        response.status(200).json(
            {
                success:true,
                data:todo_2,
                message:"Data fetched for all todo's successsfully"
            }
        )
    }
    catch(error){
        response.status(500).json(
            {
                success:false,
                error:error.message,
                message:"Internal error occured"
            }
        )
    }
}

exports.getToDoById = async (request,response)=>{
    try{
        const {id}=request.params;
        const todo_3=await todo.findById(id);
        if(!todo_3){
            return response.status(404).json(
                {
                    success:false,
                    message:`Data for id ${id} not found in the database`
                }
            )
        }
        response.status(200).json(
            {
                success:true,
                data:todo_3,
                message:`Data for id ${id} successfully found`
            }
        )
    }
    catch(error){
        response.status(500).json(
            {
                success:false,
                error:error.message,
                message:"Internal error occured"
            }
        )
    }
}