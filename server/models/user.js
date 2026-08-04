import mongoose, { model, mongo } from 'mongoose'



const userSchema  = new mongoose.Schema({
  username:{
    type:String
    ,required:[true,"Username is required"]
  },
  email:{
    type:String,
    required:[true,"Email is Required"] ,
    unique:[true,"Email must be Unique"]
  },
  password:{
    type:String,
    required:[true,"Password is Required"],
    minlength:[10,"password must be of 10 digits "]
  } ,
  role: {
    type:String,
    enum:['user','admin'],
    default:'user'
  },
  isVerified:{
    type:Boolean,
    default: false
  },
   resetPasswordToken:{
    type:String,
  },
  resetPasswordExpires:{
    type:Date,
  }



   
   

})



const userModel = mongoose.model('user',userSchema);

export default userModel


                   /// here User means Model ka naam 