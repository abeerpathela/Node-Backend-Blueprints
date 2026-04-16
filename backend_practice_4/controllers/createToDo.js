const todo=require('../models/todo');

exports.createToDo = async (request,response)=>{
    try{
        const {title,description}=request.body;
        const todo_2= await todo.create({title,description});
        response.status(200).json(
            {
                success:true,
                data:todo_2,
                message:"Data recived successfully"
            }
        );
    }
    catch(error){
        response.status(500).json(
            {
                succeess:false,
                error:error.message,
                message:"Server error occured"
            }
        )
    }
};
