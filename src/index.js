import express from "express"
import connectDB from "./db/dbconnection.js"
import "dotenv/config";
const app = express()
import userrouter from "./router/userrouter.js"
app.use(express.json())
import cookieParser from "cookie-parser";

app.get("/",(req,res)=>{
    res.send("welcome to the athentication")
});

app.use("/user",userrouter);


connectDB();
app.listen(3000,()=>{
    console.log("server is running")
})