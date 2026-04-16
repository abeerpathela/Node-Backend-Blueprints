const Post=require("../models/postModel");
const comment=require("../models/commentModel");

exports.createComment=async (request,response)=>{
    try{
        const{user,body}=request.body;
        const postId=request.params.id;

        if(!user || !body){
            return response.send("User and body is required");
        }

        const commentContent=new comment(
            {Post:postId,user,body}
        );

        const savedComment=await commentContent.save();

        const updatedPost= await Post.findByIdAndUpdate(
            postId,
            {$push:{comments:savedComment._id}},
            {new:true}
        ).populate("comments").exec();

        if(!updatedPost){
            return response.status(404).send("Post not found");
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