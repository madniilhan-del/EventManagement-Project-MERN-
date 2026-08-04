createTransport()  →  mailOptions  →  sendMail() 
transporter = email service se connection ke liye use hota haib 

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth:{
      user:process.env.EMAIL_USER,
      pass:process.env.EMAIL_PASS
    } ,
    
}) 
