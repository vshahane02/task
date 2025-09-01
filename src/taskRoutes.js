import express from "express";
import Task from "./models/taskModel.js"
import jwt from "jsonwebtoken";
import { protect } from "./middlewares/authMiddleware.js";
// import protect from "./middlewares/authMiddleware.js"
// import bcrypt from "bcrypts";
const app = express();
app.use(express.json())

const route = express.Router();

route.post("/task",protect,async (req, res) => {
    try {
        const { title, description, status } = req.body;
        const task = new Task({ title, description, status, user: req.user.id })
        await task.save();
        res.json(task);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
})

route.get("/task",protect,async(req,res)=>{
    try{


    }catch(err){
        res.status(400).json({message:err.message})
    }
})

route.put("/task",protect,async(req,res)=>{
    try{

    }catch(err){
        res.status(400).json({message:err.message})
    }
})

route.delete("/task/:id",protect,async(req,res)=>{
    try{

    }catch(err){
        res.status(400).json({message:err.message})
    }
})


export default route;