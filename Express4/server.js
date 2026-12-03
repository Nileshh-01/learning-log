import express from "express";
import { connectDb } from "./db";
import { user } from "./models/User";

const app = express();

configDotenv.config()

connectDb();

app.use("/user",require(""))

app.listen(process.env.PORT)