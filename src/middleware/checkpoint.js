
import { User } from "../modle/userschema.js";


export async function checkpoint (req,res,next){
     const user = req.body
     if(!user.name){
        res.status(400).json({
            message : " name is missing "
        })
     }
     if(!user.password){
        res.status(400).json({
            message : " password is missing "
        })
     }if(!user.email){
        res.status(400).json({
            message : " email is missing "
        })
     }
      
    const EmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const correctemail = EmailRegex.exec(user.email)
    const correctName = user.name.length > 2 ;
    const passwordRegix = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/
    const correctPassword = passwordRegix.exec(user.password)
    
    if (!correctName){
        res.status(400).json({
            message : "Enter name must be greater then 3 alphabit"
        })
        }
     if (!correctPassword){
        res.status(400).json({
            message : "Weak passwords are a welcome mat for hackers so please put a secure password"
        })
        }
     if (!correctemail){
        res.status(400).json({
            message : "Email syntax is not correct"
        })
        }  
    const email = user.email
    const userexist = await User.findOne({email})

    if(userexist){
        res.status(400).json({
            message : "user already exist"
        })
    }
  next()
     
    }