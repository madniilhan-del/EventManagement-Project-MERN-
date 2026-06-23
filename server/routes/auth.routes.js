import express from 'express'
import { Router } from 'express';
import * as authController from "../controllers/authController.js"


const authRouter = Router(); 


authRouter.post('/register',authController.register)


authRouter.get('/refreshtoken',authController.refreshtoken)

authRouter.get('/logout',authController.logOut)


// routers.post('/verifyotp',verifyOTP); 





export default authRouter

