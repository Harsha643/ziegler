const User=require('../models/user');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

exports.registerUser=async(req,res)=>{
    const {username,email,password}=req.body;
    
    try{
        const existingUser=await User.findOne({email})
        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const newUser=new User({username,email,password:hashedPassword});
        const savedUser=await newUser.save();
        res.status(201).json({message:"User registered successfully",user:savedUser});
        
    }catch(err){
        res.status(500).json({message:"Server error"});
    }
}

exports.loginUser=async(req,res)=>{
    const {email,password}=req.body;
    console.log(req.body);
    try{
        const userLogin=await User.findOne({email});
        if(!userLogin){
            return res.status(400).json({message:"Invalid email or password"});
        }
        const isPasswordValid=await bcrypt.compare(password,userLogin.password);
        if(!isPasswordValid){
            return res.status(400).json({message:"Invalid email or password"});
        }
        const token=jwt.sign({id:userLogin._id},'secretkey',{expiresIn:'1h'});
        res.status(200).json({message:"Login successful",token});


    }catch(err){
        res.status(500).json({message:"Server error"});
    }
}
