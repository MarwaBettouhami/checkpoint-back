const express=require("express");

const userRouter=express.Router();

//add user
userRouter.post("/add",async(req,res)=>{
    try {
      let newuser=new User(req.body) ;
      let result=await newuser.save() ;
      res.send({user:result,msg:"user is added"})
    } catch (error) {
       console.log(error) 
    }
})




//get user

userRouter.get("/",async(req,res)=>{
    try {
      
      let result=await User.find() ;
      res.send({users:result,msg:"all users"})
    } catch (error) {
       console.log(error) 
    }
})









//find user byid
userRouter.get("/:id",async(req,res)=>{
    try {
      
      let result=await User.findById(req.params.id) ;
      res.send({user:result,msg:"one user"})
    } catch (error) {
       console.log(error) 
    }
})




//delete user
userRouter.delete("/:id",async(req,res)=>{
    try {
      
      let result=await User.findByIdAndDelete(req.params.id) ;
      res.send({msg:"user is deleted"})
    } catch (error) {
       console.log(error) 
    }
})






//edit user
userRouter.edit("/:id",async(req,res)=>{
    try {
      
      let result=await User.findByIdAndUpdate({_id:req.params.id},{$set:{...req.body}}) ;
      res.send({msg:"user is updated"})
    } catch (error) {
       console.log(error) 
    }
})


module.exports=userRouter