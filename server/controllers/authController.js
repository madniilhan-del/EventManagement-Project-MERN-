const User  = require('../models/user') ; 
const bcrypt = require('bcryptjs') ; 
const OTP = require('../models/OTP') ; 
const jwt = require('jsonwebtoken') ; 
const {sendOTPEmail} = require('../utils/email')
require('dotenv').config();




const generateOtp = function(){
  return Math.floor(100000 + Math.random() * 900000).toString() ; 
}


/// registered User 

exports.register  =   async function(req,res) {  

  try{
    const  {name ,email,password , role} = req.body; 
    let user = await User.findOne({email});
    if (user){
      return res.status(400).json({message:'User Already Exsist'});

    } 
     
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password,salt) 

    user = await User.create({
      name,
      email,
      password : hashedPassword,
      role: 'user',
      isVerified:false
    })


    const Otp = generateOtp() ; 
    await OTP.create({email,otp,action:'account_verification'})
    await sendOTPEmail(email,otp,'account_verification')

    res.status(201).json({
      message:'OTP sent to email , Please Verify .',
      email:user.email
    })


  }catch(error){
  res.status(500).json({message:'Server Error',error:error.message})

  }
 
   

  
}





