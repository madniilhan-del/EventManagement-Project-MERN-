import userModel from '../models/user.js';
import bcrypt from 'bcrypt'
import crypto from 'crypto'
import otpModel from '../models/OTP.js';
import jwt from 'jsonwebtoken'
import sessionModel from '../models/session.model.js';
import sendOTPEmail from '../utils/email.js'
import appConfig from '../config/config.js';
import { reverse } from 'dns';





const generateOtp = function(){
  return Math.floor(100000 + Math.random() * 900000).toString() ; 
}




export const register = async function(req,res) {  

  try {
    
    const {username,email,password,role} = req.body ;

     
     const userExsist = await userModel.findOne({
      $or:[
        {username}, 
        {email}
      ]
     }) ; 


     if(userExsist){
      return res.status(400).json({
        message:"User Already Registered"
      })
     }


     const salt = await bcrypt.genSalt(10);
     const hashedPassword = await bcrypt.hash(password,salt) ; 
     

     const user = await userModel.create({
      username,
      email,
      password:hashedPassword , 
      role:'user',
      isVerified:false  
     })
     

     
     const refreshToken = jwt.sign({
      id:user._id,
     },appConfig.JWT_SECRET,{
      expiresIn:"7d"
     })
     
     const refreshHashToken = crypto.createHash("sha256").update(refreshToken).digest("hex") ;  
    
     const session = await sessionModel.create({
      user:user._id,
      refreshHashToken,
      ip:req.ip,
      userAgent:req.headers["user-agent"]
     })


     const accessToken = jwt.sign({
      id:user._id,
      sessionID:session._id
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
       message:"User Registered Sucessfully",
      user:{
        username:user.username,
        email:user.email,
        role:user.role,
        isVerified:user.isVerified
      },
      accessToken
    })


     

  } catch (error) {
    return res.status(400).json({ message: 'Server error', error: error.message });
  }
};

 




export const refreshtoken = async function (req,res) {
try {
   
  const refreshToken = req.cookies.refreshToken


  if(!refreshToken){
    return res.status(400).json({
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
    id:user._id,
  },appConfig.JWT_SECRET,{
    expiresIn:"7d"
  }) 

  const newRefreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex") ;

  newRefreshTokenHash = refreshHashToken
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
        user:user._id,
        revoked:false,
       
    },{
      revoked:false
    })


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



export const logIn = async function (req,res) {
  try {
  const{email,password} = req.body 
    
  const userExsist = await userModel.findOne({
    email
  })

  if(!userExsist){
    return res.status(401).json({
      message:"Invalid Email"
    })
  }
   
  
  
  const isPassValid = hashedPassword === user.password ;
   console.log(ispassValid)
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
    sessionID:user.sessionID 
  },appConfig.JWT_SECRET,{
    expiresIn:"15m"
  })
 
   
  
  res.cookie("refreshtoken",refreshToken,{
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






// export const login = async function (req,res) {
//   try{
    
//     const {email,password} = req.body;
//     const user = await User.findOne({email}); 
    
//     if(!user) {
//       res.status(400).json({message : "Invalid Credentials "}) 

//     }

//     const isMatch = await bcrypt.compare(password,user.password);
//     if(!isMatch){
//       return res.status(400).json({message:"Invalid Credentials "})
//     }
    
//     if(!user.isVerified && user.role !== "admin"){
//        const otp = generateOtp();
//        await OTP.findOneAndDelete({email:user.email,action:'account_verification'})
//          await OTP.create({ email: user.email, otp, action: 'account_verification' });
//             await sendOTPEmail(user.email, otp, 'account_verification');
//             return res.status(403).json({ message: 'Account not verified', needsVerification: true, email: user.email });
//         }

//         res.json({
//             _id: user.id,
//             name: user.name,
//             email: user.email,
//             role: user.role,
//             token: generateToken(user.id, user.role)
//         });

    
   


//   }catch(error){
//     res.status(500).json({message:'Server Error',error:error.message})
//   }


  
// }












