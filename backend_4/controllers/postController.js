const post=require("../models/postModel");

// post wale controller mei hume 2 kam karne hai 
// 1) post ko create karna hai 
// 2) post ko fetch karna hai 

// 1) post ko create karna hai 
exports.createPost= async (request,response)=>{
    try{
        const {title,body}=request.body;
        const Post=new post(
            {
                title,body
            }
        )
        const savedPost=await Post.save();
        response.status(200).json(
            {
                post:savedPost,
                message:"Post created Successfully"
            }
        );

    }
    catch(error){
        return response.status(400).json(
            {
                error:"Error while creating post",
            }
        );
    }
}

// 2) posts ko fetch karna hai 
exports.getAllPosts=async(request,response)=>{
    try{
        const posts=await post.find()
        .populate("likes")
        .populate("comment")
        .exec();
        response.json(
            {
                posts
            }
        )

    }
    catch(error){
        return response.status(400).json(
            {
                error:"Error while fetching posts",
                message:error.message
            }
        );
    }
}