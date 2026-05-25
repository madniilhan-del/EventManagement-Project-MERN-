const express = require('express') ; 
const routers = express.Router() ; 
const {RegisteredUsers , loginUser , verifyOTP } = require('../controllers/authController')



routers.post('/register',RegisteredUsers);
// routers.post('/login',loginUser); 
// routers.post('/verifyotp',verifyOTP); 




module.exports = routers

