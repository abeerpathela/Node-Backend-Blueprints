const todo=require('../models/todo');

exports.deleteToDo = async(request,response)=>{
    try{
        const {id}=request.params;
        const todo_2= await todo.findByIdAndDelete(id);
        if(!todo_2){
            return response.status(404).json(
                {
                    success:false,
                    message:`No data found for this id ${id}`
                }
            )
        }
        response.status(200).json(
            {
                success:true,
                data:todo_2,
                message:"Data deleted successfully"
            }
        )
    }
    catch(error){
        response.status(500).json(
            {
                success:false,
                error:error.message,
                message:"Failed to delete"
            }
        )
    }
}