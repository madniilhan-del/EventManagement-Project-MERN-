import userModel from '../models/user.js';
import bcrypt from 'bcrypt'
import crypto from 'crypto'
import otpmodel from '../models/otp.model.js';
import jwt from 'jsonwebtoken'
import sessionModel from '../models/session.model.js';
import { sendEmail, sendOTP } from '../services/email.service.js';
import appConfig from '../config/config.js';
import { generateOtp } from '../utils/utils.js';











export const register  = async (req,res)=>{
  try {

 const {username,email,password,role} = req.body

  const userExsist = await userModel.findOne({
    $or:[
        {username},
        {email}
    ]
  })
     
  if(userExsist) {
    return res.status(400).json({
        message:"User Already Registered"
      })
  }

  
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password,salt) ;



  const user = await userModel.create({
    username,
    email , 
    password:hashedPassword,
    role:'user',
    isVerified:false

  })


   const otp = generateOtp();
   console.log(`Generted OTP ${otp}`)
   

   const otpHash = crypto.createHash("sha256").update(otp).digest("hex")
   
    await otpmodel.create({
      email,
      user:user._id,
      otpHash,
      action:"account_verification"
    })  
    console.log(`OTP saved Sucessfully`)
   
    await sendOTP(
      user.email,
      otp,
      "account_verification"
    )
     
    console.log("OTP email sent successfully");

  //  await sendEmail(email,"otp Verification",`Your OTP Code is ${otp}`,html)

    

   
   res.status(201).json({
       message:"User Registered Sucessfully",
      user:{
        username:user.username,
        email:user.email,
        role:user.role,
        isVerified:user.isVerified
      },
      
    })
    


   
   
   
   


    
  } catch (error) {
      console.error("🔥 REGISTER ERROR:", error);

  return res.status(500).json({
    message: "Server Error",
    error: error.message,
    
  })
}
}

export const logIn = async (req, res) => {
  try {
    const { email, password } = req.body;

   
    const user = await userModel.findOne({
      email,
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid Email",
      });
    }

    if (!user.isVerified) {
      return res.status(401).json({
        message: "Email is not Verified",
      });
    }


    const isPassValid = await bcrypt.compare(
      password,
      user.password
    );

    console.log("Password Valid:", isPassValid);

    if (!isPassValid) {
      return res.status(401).json({
        message: "Password Invalid",
      });
    }


    const refreshToken = jwt.sign(
      {
        id: user._id,
      },
      appConfig.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

  

    const refreshHashToken = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    

    const session = await sessionModel.create({
      user: user._id,
      refreshHashToken,
      ip: req.ip,
      userAgent: req.headers["user-agent"],
    });

    console.log("Session Created:", session._id);



    const accessToken = jwt.sign(
      {
        id: user._id,
        sessionId: session._id,
      },
      appConfig.JWT_SECRET,
      {
        expiresIn: "15m",
      }
    );

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,

   
      secure: false,

      sameSite: "lax",

      maxAge: 7 * 24 * 60 * 60 * 1000,
    });



    return res.status(200).json({
      message: "User Logged In Successfully",

      user: {
        username: user.username,
        email: user.email,
        role: user.role,
        isVerified:user.isVerified
      },

      accessToken,
    });

  } catch (error) {

    console.error("LOGIN ERROR:", error);

    return res.status(500).json({
      message: "Login Failed",
      error: error.message,
    });
  }
};







export const refreshtoken = async (req,res)=>{
  try {
     console.log("COOKIES:", req.cookies);
  console.log("HEADERS:", req.headers.cookie)
    const refreshToken = req.cookies.refreshToken || req.body.refreshToken ; 
     console.log("TOKEN:", refreshToken);  
  if(!refreshToken){
     return res.status(401).json({
      message:"Invalid Refresh Tokens"
    })
 
  } 


  const decoded = jwt.verify(refreshToken,appConfig.JWT_SECRET)

  const refreshHashToken = crypto.createHash("sha256").update(refreshToken).digest("hex") 

   const session = await sessionModel.findOne({
    refreshHashToken,
    revoked:false
   }) 
       
     
   if(!session){
    return res.status(400).json({
      message:"Invalid Refresh Token"
    })
   }



   const accessToken = jwt.sign({
    id:decoded.id
   },appConfig.JWT_SECRET,{
    expiresIn:"15m"
   })


    const newRefershToken = jwt.sign({
      id:decoded.id,

    },appConfig.JWT_SECRET,{
      expiresIn:"7d"
    })
      
    console.log(`New RefreshToken Generated  ${newRefershToken}`)

  const newRefershTokenHash = crypto.createHash("sha256").update(newRefershToken).digest("hex")


  session.refreshHashToken = newRefershTokenHash 
  await session.save();

  res.cookie('refreshToken',newRefershToken,{
    httpOnly:true,
    secure:false,
    sameSite:"lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
  })


  res.status(201).json({
    message:" new Acess Token sucessfully",
    accessToken
  })

  } catch (error) {
         return res.status(500).json({
          message:"server Error " ,error:error.message
         })    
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
  
    const user = req.user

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

export const verifyEmail = async (req,res)=>{
  const {otp,email} = req.body

  if (!email || !otp) { return res.status(400).json({ message: "Email and OTP are required", }); }

  const otpHash = crypto.createHash("sha256").update(otp).digest("hex")


  const otpDoc = await otpmodel.findOne({
    email,
    otpHash
  })

  if(!otpDoc){
    return res.status(400).json({
      message:"Invalid OTP"
    })
  }



  const user = await userModel.findOneAndUpdate(otpDoc.user,{isVerified:true,},{new:true})
 
  await otpmodel.deleteMany({
    user:otpDoc.user
  })


  return res.status(200).json({
    message:"Email Verified Successfully",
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








