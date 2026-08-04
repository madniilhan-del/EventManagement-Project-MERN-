import mongoose, { mongo } from "mongoose"

const otpSchema = new mongoose.Schema({
  email:{
   type : String , 
   required: true
   },
   user:{
       type:mongoose.Schema.Types.ObjectId,
       ref:"user",
       required:[true,"User is Required"]

   },
  
   otpHash:{
    type:String ,
     required: [true , "OTP is Required"] 
    } , 
    action:{
       type: String ,
       enum:['account_verification' ,'event_booking'],
       required:true
 
     } ,
     createdAt:{
      type:Date,
      default: Date.now,
      expires: 300  /// otp expires after 5 minutes 

     }


  
  





},{
  timestamps:true
})

const otpModel = mongoose.model('otp',otpSchema)

export default otpModel