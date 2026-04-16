const todo=require('../models/todo');

exports.deleteToDo= async (request,response)=>{
    try{
        const {id}=request.params;
        const deletetodo= await todo.findByIdAndDelete(id);
        if(!deletetodo){
            return response.status(404).json(
                {
                    success:false,
                    message:"given to do not found in database"
                }
            )
        }
        response.status(200).json(
            {
                success:true,
                message:"To do is deleted successfully"
            }
        );
    }
    catch(error){
        console.error(error);
        response.json(
            {
                success:false,
                error:error.message,
                message:"Failed to delete the todo"
            }
        )
    }
}