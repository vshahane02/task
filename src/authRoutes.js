import express from "express";
import User from "./models/userModel.js";
import jwt from "jsonwebtoken";
// import bcrypt from "bcrypts";
const app=express();
app.use(express.json())

const router = express.Router();

router.post("/register", async(req, res) => {
   try{
    const {name,email,password}=req.body;
    const user=new User({name,email,password});
    await user.save();
    res.send(user)
    const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1d"});
    res.json({token,user});
   }catch(err){
    res.status(400).json({message:err.message});
   }
})

router.post("/login",async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email});
        res.send(user);
        if(!user)
            return req.status(400).json({message:"Invalid credentials"});
    
    }catch(err){
        res.status(500).json({message:err.message})
    }
})

export default router;