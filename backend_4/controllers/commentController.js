const Post=require("../models/postModel");
const Comment=require("../models/commentModel");

exports.createComment= async(request,response)=>{
    try{
        const {user,body}=request.body;    // fetch data from request.body 
        const postId=request.params.id;

        if(!user || !body){
            return response.send("User and body are required");
        }

        const commentContent=new Comment(       // create a comment object 
            {Post: postId,user,body}
        );
        const savedComment=await commentContent.save();     // save the new comment into object 
        // find the post by id and add a comment to its array of comment of that post 
        const updatedPost= await 
            Post.findByIdAndUpdate(
            postId,
            {$push : {comment: savedComment._id}},  
            {new:true}
        )
        .populate("comment")
        .exec();

        if(!updatedPost){
            return response.status(404).send("Post not found for the particular id ")
        }

        response.status(201).json(
            {
                post:updatedPost
            }
        )
    }
    catch(error){
        response.status(500).json(
            {
                error:"Error while creating comment",
                message:error.message
            }
        )
    }
}