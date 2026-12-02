import express from "express";
import { connectDb } from "./db.js";
import userRoutes from "./routes/userRoutes.js"
import dotenv from "dotenv";

const app = express();

dotenv.config()

app.use(express.json())
connectDb();

app.get("/",(req,res)=> res.send("Hii homepage"))


app.use("/user",userRoutes)

app.listen(process.env.PORT)