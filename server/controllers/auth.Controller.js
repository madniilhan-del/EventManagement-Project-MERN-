import userModel from '../models/user.js';
import bcrypt from 'bcrypt'
import crypto from 'crypto'
import otpModel from '../models/OTP.js';
import jwt from 'jsonwebtoken'
import sessionModel from '../models/session.model.js';
import { sendEmail } from '../services/email.service.js';
import appConfig from '../config/config.js';
import {generateOtp,getotpHTML} from '../utils/utils.js';










export const register = async (req,res)=>{
  try {

    const{username,email,password,role} = req.body
       
     const userExsit = await userModel.findOne({
      $or:[
        {username},
        {email}
      ]
     })

     if(!userExsit){
      return res.status(400).json({
        message:`User Already Registered`
      })
     }

     const salt = await bcrypt.genSalt(10);
     const hashedPassword = await bcrypt.hash(password,salt);

     const user = await userModel.create({
      username,
      email,
      password:hashedPassword,
      role:'user',
      isVerified:false
     })

     const otp = generateOtp();
     const html = getotpHTML(otp);

     const otpHash = crypto.createHash("sha256").update(otp).digest("hex")
     const Otp = await otpModel.create({
      email,
      user:user._id,
      otpHash
     })
     
     await sendEmail(email,"otpVerification",`Your OTP code is ${otp}`,html)
     
     res.status(201).json({
      message:'User Registered Sucessfully',
      user:{
        username:user.username,
        email:user.email,
        role:user.role,
        isVerified:user.isVerified,
      }
     })
      
        

     

    
  } catch (error) {
     return res.status(500).json({message:"Server Error",error:error.message
      
     })
     
  }
}
 
export const logIn = async function (req,res) {
  try {
  const{email,password} = req.body 
    
  const user = await userModel.findOne({
    email,

  })

  if(!user){
    return res.status(401).json({
      message:"Invalid Email"
    })
  }
   

  if(user.isVerified){
    return res.status(401).json({
      message:"Email is not Verified"
    })
  }

  
  const isPassValid = await bcrypt.compare(password,user.password)
   console.log(isPassValid)
  if(!isPassValid){
    return res.status(401).json({
      message:"Password Invalid"
    })
  }




  const refreshToken = jwt.sign({
    id:user._id,
  },appConfig.JWT_SECRET,{
    expiresIn:"7d"
  })

 
  const refreshHashToken = crypto.createHash("sha256").update(refreshToken).digest("hex")

  const session = await sessionModel.create({
    user:user._id,
    refreshHashToken,
     ip:req.ip ,
     userAgent:req.headers["user-agent"]  
  })


  const accessToken = jwt.sign({
    id:user._id ,
    sessionID:session.sessionID 
  },appConfig.JWT_SECRET,{
    expiresIn:"15m"
  })
 
      
  
  res.cookie("refreshToken",refreshToken,{
    httpOnly:true,
    secure:true,
    sameSite:"strict",
    maxAge: 7 * 24 * 60 * 60 * 1000 
    
  })
  


  res.status(201).json({
    message:"User Logged In Sucessfully " ,

    user:{
      username:user.username,
      email:user.email 
    },
    accessToken
  }) 
   

  } catch (error) {
    return res.status(400).json({
      message:'Server Error' , error:error.message
    })
    
  }
  
}




export const refreshtoken = async function (req,res) {
try {
   
  const refreshToken = req.cookies.refreshToken

  console.log(refreshToken)

  if(!refreshToken){
    return res.status(401).json({
      message:"Invalid Refresh Tokens"
    })
  }

  const decoded = jwt.verify(refreshToken,appConfig.JWT_SECRET)

  const refreshHashToken = crypto.createHash("sha256").update(refreshToken).digest("hex")
   
  const session  = await sessionModel.findOne({
    refreshHashToken,
    revoked:false 

  })

   if(!session){
    return res.status(400).json({
      message:"Invalid Refresh Token"
    })
   }




  const accessToken = jwt.sign({
    id:decoded._id

  },appConfig.JWT_SECRET,{
    expiresIn:"15m"
  })




   
  const newRefreshToken = jwt.sign({
    id:decoded._id,
  },appConfig.JWT_SECRET,{
    expiresIn:"7d"
  }) 

  const newRefreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex") ;

  session.refreshHashToken = newRefreshTokenHash
  await session.save();

  res.cookie("newRefreshToken",newRefreshToken,{
    httpOnly:true,
    secure:true,
    sameSite:"strict",
    maxAge: 7 * 24 * 60 * 60 * 1000 /// 7 days
  }) 



  res.status(201).json({
    message:"Access Token refresh Sucessfully" ,
    accessToken
  })

  
} catch (error) {
  return res.status(400).json({message:'Server Error',error:error.message})

 
}
}



export const logOut = async function (req,res) {

  try {
     const refreshToken = req.cookies.refreshToken; 

   if(!refreshToken){
    return res.status(400).json({
      message:"refresh Token not found "
    })
   }

 
   const refreshHashToken = crypto.createHash("sha256").update(refreshToken).digest("hex") 

   const session = await sessionModel.findOne({
    refreshHashToken ,
    revoked:false
   })

   
   if(!session){
    return res.status(400).json({
      message:"Invalid Refresh Token"
    })
   }

   session.revoked = true 
   await session.save();

   res.clearCookie("refreshToken");


   res.status(200).json({
    message:"Logged Out Sucessfully"
   })


   
    
  } catch (error) {
    return res.status(400).json({
      message:'Server Error',error:error.message
    })
    
  }

  
}


 
export const logOutAll = async function (req,res) {
   
  try {
    const refreshToken = req.cookies.refreshToken 


    if(!refreshToken){
      return res.status(400).json({
        message:"Refresh Token Not found "
      })
    }

    const decoded = jwt.verify(refreshToken,appConfig.JWT_SECRET) 


    const session = await sessionModel.updateMany({
        user:decoded.id,
        revoked:false,
       
    },{
      $set:{
        revoked:true
      }
    }
    )
    console.log(session)


    res.clearCookie("refreshToken") ; 

    res.status(200).json({
      message:" Logged Out from all devices sucessfully "
    })
    

    


  } catch (error) {
    return res.status(400).json({
      message:'Server Error',error:error.message
    })
    
  }
}



export const getUser = async (req,res)=>{
  try {


  res.status(200).json({
    sucess:true,
    message:"User Fetched Sucessfully",
    user:{
      username:user.username,
      email:user.email,
      role:user.role
    }
  })
  } catch (error) {
    return res.status(500).json({
      sucess:false,
      message:"Server Error",
      error:error.message  
    })
  }
 
   

}


  export const verifyEmail = async function (req,res) {
  const {otp,email} = req.body ; 

  const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

  const otpDoc = await otpModel.findOne({
    email,
    otpHash
  }) 
  
  if(!otpDoc){
    return res.status(401).json({
      message:"Invalid OTP " 
    })
  }



const user = await userModel.findByIdAndUpdate(otpDoc.user,{
  isVerified:true
})

await otpModel.deleteMany({
  user:otpDoc.user
})



return res.status(200).json({
  message:"Email Verified Sucessfully",
  user:{
      username:user.username,
      email:user.email,
      isVerified:user.isVerified
  }  
})

  }


export const forgotPassword = async (req,res)=>{
 
  try {
     const {email} = req.body; 

   const user = await userModel.findOne({
    email
   })

   if(!user){
    return res.status(200).json({
      message:"If that email Exsist , reset link has been sent to Email id"
    })
   }

   const rawToken = crypto.randomBytes(32).toString("hex")
   const hashedToken = crypto.createHash('sha256').update(rawToken).digest("hex")

   user.resetPasswordToken = hashedToken;
   user.resetPasswordExpires = Date.now() + 15 * 60 * 1000 ;

   const resetURL = `${appConfig.CLIENT_URL}/reset-password/${rawToken} `

   await sendEmail(user.email,"Password reset Request ",`<p>Click below to reset your Password .
    this link expires in 15 minutes .</p>
    <a href="${resetURL}">${resetURL}</a>`)

    res.status(200).json({
      message:"if email exsist , a reset link has been sent ."

     })
       
    
  } catch (error) {
    return res.status(500).json({
      message:"Server Error",error:error.message
    })
  }    

}



export const resetPassword = async(req,res)=>{
try {
    const {token} = req.params;
  console.log(token)

  const newPassword = req.body

  const hashedToken =crypto.createHash('sha256').update(token).digest("hex")

   
const user = await userModel.findOne({
  resetPasswordToken:hashedToken,
  resetPasswordToken:{$gt:Date.now()}
})

 if(!user){
  return res.status(400).json({
    message:"Invalid or Expired reset link"
  })
 }

 const salt = await bcrypt.genSalt(10);
 const hashedPassword = await bcrypt.hash(newPassword,salt)

 user.password = hashedPassword;
 user.resetPasswordToken = undefined;
 user.resetPasswordExpires = undefined;

 await user.save();
 res.status(200).json({
  message:"Password reset Sucessfull . please Login . "
 });
} catch (error) {
  return res.status(500).json({
    message:"Server Error",error:error.message
  })
}

}








