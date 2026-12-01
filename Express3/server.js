import express from "express";
import { connectDb } from "./db.js";
import { User } from "./models/Users.js";

const app = express();

app.use(express.json())
app.use(express.static("public"));
connectDb();

app.post("/login",async (req,res)=>{
    try {
        const {username, password, email} = req.body

        const newUser = await User.create({username,password,email})
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({error: "some error"})
    }
})

app.get("/",(req,res)=>{
    res.send("Hii this is homepage")
})

app.listen(3000)