import mongoose from "mongoose";


const sessionSchema = mongoose.Schema({
  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user",
    required:[true," user is required "]

    
  },
  refreshHashToken:{
    type:String ,
    required:[true,"RefreshTokenHash is required"]  
  } ,
  ip:{
    type :String ,
    required:[true,"IP address is required"]
  } ,
  userAgent:{
    type:String , 
    required:[true,"userAgent is Required "]
  } , 
   revoked:{
    type:Boolean ,
    default:false
   }

},{
  timestamps:true 
})

const sessionModel = mongoose.model('session',sessionSchema)

export default sessionModel

