import express from 'express'
import { Router } from 'express';
import * as authController from "../controllers/auth.Controller.js"
import { protect } from '../middlewares/auth.js';


const authRouter = Router(); 


authRouter.post('/register',authController.register)
authRouter.post('/login',authController.logIn)
authRouter.get('/refreshtoken',authController.refreshtoken) 
authRouter.get('/logout',protect,authController.logOut)
authRouter.get('/logoutall',protect,authController.logOutAll)
authRouter.get('/me',protect,authController.getUser)
authRouter.post('/verify',authController.verifyEmail)
authRouter.post('/forgotpass',authController.forgotPassword)
authRouter.put('/resetpassword/:token',authController.resetPassword)




// routers.post('/verifyotp',verifyOTP); 





export default authRouter

