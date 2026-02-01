
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
require("dotenv").config();
require("./db");
const User = require("./models/User");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/register", async (req,res)=>{
 const {email,password}=req.body;
 const exists = await User.findOne({email});
 if(exists) return res.json({message:"User already exists"});
 const hashed = await bcrypt.hash(password,10);
 await User.create({email,password:hashed});
 res.json({message:"Registration successful"});
});

app.post("/api/login", async (req,res)=>{
 const {email,password}=req.body;
 const user = await User.findOne({email});
 if(!user) return res.json({message:"User not found"});
 const match = await bcrypt.compare(password,user.password);
 if(!match) return res.json({message:"Wrong password"});
 res.json({message:"Login successful", email:user.email});
});

app.listen(5000,()=>console.log("Server Running"));
