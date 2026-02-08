import express from "express"
import mongoose from "mongoose"


const userschema = new mongoose.Schema({
    name : String,
    password : String,
    email : String,
    
})

export const User = mongoose.model("User",userschema)