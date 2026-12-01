import mongoose from "mongoose";

export const connectDb = async ()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/practice")
        console.log("Connected to mongodb")
    } catch (error){
        console.log("Couldn't connect",error);
    }
}