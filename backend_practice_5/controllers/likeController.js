const Post=require("../models/postModel");
const likeModel=require("../models/likeModel");

// 1)like the post 2) unlike a post 

exports.likePost= async (request,response)=>{
    try{
        const {post,user}=request.body;
        if(!post || !user){
            return response.send("post and user are required");
        }
        const like= new likeModel(
            {Post:post,user},
            {new:true}
        );
        const savedLike=await like.save();
        const updatedPostAfterLike=await Post.findByIdAndUpdate(
            post,
            {$push:{likes:savedLike._id}},
            {new:true}
        ).populate("likes").exec();
        response.status(200).json(
            {
                Post:updatedPostAfterLike,
                message:"Post liked successfully"
            }
        )


    }
    catch(error){
        return response.json(
            {
                error:"Error while liking the post"
            }
        )
    }
}