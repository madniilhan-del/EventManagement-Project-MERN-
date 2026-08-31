
export function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// export function getotpHTML(otp) {
//   return `
//     <!DOCTYPE html>
//     <html>
//       <head>
//         <meta charset="UTF-8" />
//         <meta name="viewport" content="width=device-width, initial-scale=1.0" />

//         <style>
//           body {
//             margin: 0;
//             padding: 0;
//             background-color: #f4f4f4;
//             font-family: Arial, sans-serif;
//           }

//           .container {
//             max-width: 500px;
//             margin: 40px auto;
//             background-color: #ffffff;
//             padding: 30px;
//             border-radius: 12px;
//             box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
//             text-align: center;
//           }

//           h1 {
//             color: #222;
//             margin-bottom: 10px;
//           }

//           p {
//             color: #666;
//             font-size: 15px;
//             line-height: 1.6;
//           }

//           .otp {
//             margin: 25px 0;
//             padding: 15px;
//             font-size: 32px;
//             font-weight: bold;
//             letter-spacing: 8px;
//             color: #16a34a;
//             background-color: #f0fdf4;
//             border: 1px solid #bbf7d0;
//             border-radius: 10px;
//           }

//           .warning {
//             font-size: 13px;
//             color: #999;
//             margin-top: 20px;
//           }
//         </style>
//       </head>

//       <body>

//         <div class="container">

//           <h1>Verify Your Email</h1>

//           <p>
//             Thank you for registering with us.
//             Use the OTP below to verify your email address.
//           </p>

//           <div class="otp">
//             ${otp}
//           </div>

//           <p>
//             This OTP is required to complete your email verification.
//           </p>

//           <p class="warning">
//             If you did not request this OTP, you can safely ignore this email.
//           </p>

//         </div>

//       </body>
//     </html>
//   `;
// }