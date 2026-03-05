const mongoose=require("mongoose");


const connectDB=async()=>{
try {
    let result=await mongoose.connect("mongodb+srv://<db_username>:marwa12345@cluster0.vkd6hgp.mongodb.net/BACK");
    console.log("database is connected")
} catch (error) {
    console.log(error);
    console.log("database is not connected")
}
}



module.exports=connectDB