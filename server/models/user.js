const mongoose=require('mongoose');
const newUser=new mongoose.Schema({
    username:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true,minlength:8},
});

const user=mongoose.model("zieglerUser",newUser);
module.exports=user;