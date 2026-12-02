import {User} from "../models/User.js";

export const createUser = async (req,res)=>{
    const {name,age,email} = req.body;

    try {
        const user = await User.create({name,age,email})
        res.status(201).json(user)
    } catch (error) {
        if(error.code==11000){
            res.status(400).json({error:"Email already exists"})
        }
        res.status(400).json({error: error.message})
    }
}


export const getUsers = async (req,res)=>{
    const users = await User.find().sort({createdAt: -1})
    res.json(users);
}



export const getUser = async (req,res)=>{
    try {
        const user = await User.findById(req.params.id)
        
        if(!user){
            res.status(404).json({error: "User not found"})
        }
        res.json(user);
    } catch (error) {
        res.status(400).json({error: "Invalid user id"})
    }
}


export const updateUser = async (req,res)=>{
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true, runValidators: true}
        )
        if(!user) return res.status(404).json({error: "User does not exist"})
        res.json(user);
    } catch (error) {
        res.status(400).json({error: error.message})
    }
}


export const deleteUser = async (req,res)=>{
    try {
        const user = await User.findByIdAndDelete(req.params.id)
        if(!user) return res.status(404).json({error: "User does not exist"})
        res.json("User deleted");
    } catch (error) {
        res.status(200).json({error: error.message})
    }
}