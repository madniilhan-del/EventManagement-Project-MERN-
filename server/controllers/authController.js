import userModel from '../models/user.js';
import bcrypt from 'bcrypt'
import otpModel from '../models/OTP.js';
import jwt from 'jsonwebtoken'
import sessionModel from '../models/session.model.js';
import sendOTPEmail from '../utils/email.js'
import appConfig from '../config/config.js';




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
      expiresIn:"15d"
     })
     const refreshHashToken = await bcrypt.hash(refreshToken,10) 
    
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
    
    res.status({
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
    return res.status(500).json({ message: 'Server error', error: error.message });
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


  const accessToken = jwt.sign({
    id:decoded._id

  },appConfig.JWT_SECRET,{
    expiresIn:"15m"
  })
  
  res.status(201).json({
    message:"Access Token refresh Sucessfully" ,
    accessToken
  })

  
} catch (error) {
  return res.status(500).json({message:'Server Error',error:error.message})

 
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












