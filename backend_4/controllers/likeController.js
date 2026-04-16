const post=require("../models/postModel");
const like=require("../models/likeModel");

// Yaha pe hume 2 kam karne hai 
// 1) like karna post ko
// 2) unlike karna post ko 

// 1) like karna post ko 
exports.likePost= async (request,response)=>{
    try{
        const {Post,user}=request.body;
        if(!Post || !user){
            return response.status(400).json(
                {
                    error:"User and post are required"
                }
            )
        }
        const Like= new like(
            {
                post: Post,
                user,
            }
        )
        const savedLike= await Like.save();

        const updatedPostAfterLike=await post.findByIdAndUpdate(
            Post,
            {
                $push:
                {
                    likes: savedLike._id
                }
            },
            {new : true}
        )
        .populate("likes").exec();

        response.status(200).json(
            {
                post:updatedPostAfterLike,
                message:"Post liked successsfully"
            }
        )
    }
    catch(error){
        return response.status(400).json(
            {
                error:"Error while likeing the post"
            }
        )
    }
}

// 2) unlike the post 
exports.unlikePost= async (request,response)=>{
    try{
        const {Post,Like}=request.body;

        if(!Post || !Like){
            return response.status(400).json(
                {
                    error:"like and post are required"
                }
            )
        }

        const deletedLike=await like.findOneAndDelete({post:Post, _id:Like});
        if(!deletedLike){
            return response.status(400).json(
                {
                    error:"Like not found"
                }
            )
        };
        // update the post collection 
        const updatedPost=await post.findByIdAndUpdate(
            Post,
            {
                $pull: {
                    likes: Like
                },
            },
            {new:true}
        ).populate("likes").exec();

        response.status(200).json(
            {
                post:updatedPost,
                message:"post unliked successfully"
            }
        );
    }
    catch(error){
        return response.status(400).json(
            {
                error:"Error while unliking the post",
                message:error.message
            }
        );
    }
}

