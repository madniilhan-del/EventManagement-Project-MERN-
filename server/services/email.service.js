import nodemailer from 'nodemailer' ; 
import appConfig from '../config/config.js';

const transporter = nodemailer.createTransport({
  service:'gmail',
  auth:{
   type:'OAUTH2',
   user:appConfig.GOOGLE_USER,
   clientId:appConfig.GOOGLE_CLIENT_ID,
   clientSecret:appConfig.GOOGLE_CLIENT_SECRET,
   refreshToken:appConfig.GOOGLE_REFRESH_TOKEN,
   

  }
})

transporter.verify(function(error,success){
  if(error){
    return console.error(`Error Connecting to email Server ${error}`)
  }else if(success){
     return console.log(`Email is Ready to Send Message ${success}`)
  }
})



export const sendEmail = async function (to,subject,text,html) {
  try {

    const info = await transporter.sendMail({
      from: `"Your Name" <${appConfig.GOOGLE_USER}>`, /// sender Address
      to,
      subject,
      text,
      html,
    })  ;

    console.log(`Message Sent : %s  ${info.messageId}`)
    console.log(`Preview URL : %s ${nodemailer.getTestMessageUrl(info)}`)
  } catch (error) {
    
    return console.error(`Error Sending Email ${error}`)

  }
  
}

export const sendBookingEmail = async (userEmail,username,eventTitle)=>{
  try {
    
     const mailOptions = {
      from:appConfig.Email_USER,
      to:userEmail,
      subject:`Booking Confirmed : ${eventTitle}`,
      html:`
      <h2>Hi ${username}!</h2>
      <p>Your Booking for an event <strong>${eventTitle}</strong> is sucessfully Confirmed. </p>
      <p>Thank You for Choosing Eventrix</p>
      
      `
     };
     await transporter.sendMail(mailOptions);
     console.log(`Email is Sent Sucessfully to ` ,userEmail)

  } catch (error) {
    console.log(`Server Error ${error}`)
    
  }

}

export const sendOTP = async (userEmail,otp,type)=>{
  try {
     const title = type === 'account_verification' ? 'Verify Your EventHub Account':'EventHub Booking Verification';
     const msg = type === 'account_verification' ? 'Please use the following OTP to verify Your new EventHub account':'Please Use the following otp to verify and confirm your event booking';  

     const mailOptions = {
        from: process.env.EMAIL_USER,
            to: userEmail,
            subject: title,
            html: `
                <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
                    <h2 style="color: #111;">${title}</h2>
                    <p style="color: #555; font-size: 16px;">${msg}</p>
                    <div style="margin: 20px auto; padding: 15px; font-size: 24px; font-weight: bold; background: #f4f4f4; width: max-content; letter-spacing: 5px;">
                        ${otp}
                    </div>
                    <p style="color: #999; font-size: 12px;">This code expires in 5 minutes. If you didn't request this, please ignore this email.</p>
                </div>
            `

     } ; 

     await transporter.sendMail(mailOptions);
     console.log(`OTP sent to ${userEmail} for ${type}`)

  } catch (error) {
    console.error('Error Sending OTP Email',error)
    throw new Error("Failed to send OTP email");
  }
};
