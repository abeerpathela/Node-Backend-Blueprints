const todo= require('../models/todo');      // import the schema 

// define route handlers 

exports.createToDo=async(request,response)=>{
    try{
        const {title,description}=request.body;         // extract title and description from request 
        const result=await todo.create({title,description});      // create a object and insert in db 
        response.status(200).json(
            {
                success:true,
                data:result,
                message:"Entry successful"
            }
        )
    }
    catch(error){
        console.error(error);
        console.log(error);
        response.status(500).json(
            {
                success:false,
                data:"internal server error",
                message:error.message
            }

        )

    }
}
