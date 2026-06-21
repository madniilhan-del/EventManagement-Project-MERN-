import nodemailer from 'nodemailer' ;

import appConfig from '../config/config.js';





const transporter = nodemailer.createTransport({
 service:'gmail' ,
 auth: {
    user: process.env.Email_USER,
    pass: process.env.Email_PASS
 }

});


const sentBookingEmail = async(userEmail , userName,eventTitle)=>{

   try{
     const mailOptions = {
       from: process.env.Email_USER ,
       to : userEmail , 
       subject : `Booking Confirmed : ${eventTitle}`,
       html: `
         <h2>Hi ${userName}!</h2>
         <p> Your Booking for the event <strong>${eventTitle} </strong> is Sucessfully Confirmed</p>
         <p>Thank You for Choosing the BookmyEvent  </p>

         
       
       `
      }
      await transporter.sendMail(mailOptions); 
      
   }catch(error){
    console.error(`Error Sending Email `,error);
   }

   

}

const sendOTPEmail= async (userEmail,otp,type)=>{


  try{
    //  const title = type === 'account_verification' ? 'Verify Your BookmyEvent  Account':'BookmyEvent  booking Verification' ;

     const title = function() {   
     if(type === 'account_verification'){
       title = 'Verify Your BookmyEvent  Account'
     }else{
       title = 'BookmyEvent booking verification'
     }
    
    } 

    title()
      
    //  const msg = type === 'account_verification'?'Please use the Following OTP to Verify your BookmyEvent account' : 'Please use the Following OTP to Verify and Confirm your BookmyEvent account' 
     const msg  = function(){ 
       if (type==='account_verification'){
          msg = 'Please use the Following OTP to Verify your BookmyEvent account'
       }else{
        msg = 'Please use the Following OTP to Verify and Confirm Your BookmyEvent account'
       }
    
      }
       
      msg()


     const mailOptions = {
      from:process.env.Email_USER,
       to :  userEmail,
       subject:title,
       html:`
             <div style="font-family: Arial ,sans-serif; text-align:center ; padding: 20px;">
               <h2 style ="color: #111;">${title}</h2>
               <p style="color: #555;  font-size:16px" >${msg}</p>
                  <div style="margin: 20px auto; padding: 15px; font-size: 24px; font-weight: bold; background: #f4f4f4; width: max-content; letter-spacing: 5px;">
                        ${otp}
                    </div>
             
                <p style="color: #999; font-size: 12px;">This code expires in 5 minutes. If you didn't request this, please ignore this email.</p>
             
             </div>
         
       `
     }
     await transporter.sendMail(mailOptions);
     console.log(`Otp has Sucessfully Sent to ${userEmail} for ${type}`)
     

  }
  catch(error){
 
    console.error(`Error Sending OTP to this ${Email_USER} `,error);
 
  }



    }
   



  export default sendOTPEmail  
   





