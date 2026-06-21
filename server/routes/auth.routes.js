import express from 'express'
import { Router } from 'express';
import * as authController from "../controllers/authController.js"


const authRouter = Router(); 


authRouter.post('/register',authController.register)


authRouter.post('/refreshtoken',authController.refreshtoken)


// routers.post('/verifyotp',verifyOTP); 





export default authRouter

