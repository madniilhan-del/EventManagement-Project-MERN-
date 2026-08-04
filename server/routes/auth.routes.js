import express from 'express'
import { Router } from 'express';
import * as authController from "../controllers/auth.Controller.js"


const authRouter = Router(); 


authRouter.post('/register',authController.register)
authRouter.post('/login',authController.logIn)
authRouter.get('/refreshtoken',authController.refreshtoken) 
authRouter.get('/logout',authController.logOut)
authRouter.get('/logoutall',authController.logOutAll)
authRouter.get('/me',authController.getUser)
authRouter.post('/verify',authController.verifyEmail)
authRouter.post('/forgotpass',authController.forgotPassword)
authRouter.put('/resetpassword/:token',authController.resetPassword)




// routers.post('/verifyotp',verifyOTP); 





export default authRouter

