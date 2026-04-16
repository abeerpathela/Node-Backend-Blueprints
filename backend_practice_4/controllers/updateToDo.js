const todo=require('../models/todo');

exports.updateToDo = async(request,response)=>{
    try{
        const {id}=request.params;
        const {title,description}=request.body;
        const todo_2= await todo.findByIdAndUpdate(
            id,
            {title,description, updatedAt: Date.now() },
            {new : true}
        );
        if(!todo_2){
            return response.status(404).json(
                {
                    success:false,
                    message:` No data found for the id ${id} `
                }
            )
        }
        response.status(200).json(
            {
                success:true,
                data:todo_2,
                message:"Data recived successfully"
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