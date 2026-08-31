import jwt from 'jsonwebtoken'
import appConfig from '../config/config.js'
import userModel from '../models/user.js'

export const protect = async (req,res,next)=>{
  
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if(!token){
      return res.status(401).json({
          sucess:false,
          message:'Please Login First'

      })

    }

    const decoded = jwt.verify(token,appConfig.JWT_SECRET);
    const user = await userModel.findById(decoded.id);

    if(!user){
      return res.status(404).json({
        sucess:false,
        message:'User Not Found',
      });
    }

    req.user = user

    next()



  } catch (error) {
     return res.status(500).json({
      sucess:false,
      message:"Invalid or Expired access Token"
     })


  }
  
}





export const isAdmin = (req,res,next)=>{
  
  if(req.user.role !== 'admin'){
    return res.status(403).json({
      sucess:false,
      message:"Access denied. Admin Only.",
    });

   

  }

next(); /// admin hone par next time middleware/controller


}




