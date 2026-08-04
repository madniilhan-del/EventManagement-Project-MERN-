import dotenv from 'dotenv'


dotenv.config()


if(process.env.MONGO_URI === null){
   
   throw new console.error(`MONGO URI is not defined in environment Variables`) 
}


if(process.env.Email_USER === null || process.env.Email_PASS === null){
 
  throw new console.error(`Email_USER or Email_PASS is not defined in environment Variables`) 
 
}


if(process.env.JWT_SECRET === null){
 
   throw new console.error(`JWT_SECRET is not defined in environment Variables`) 
 

}

if(process.env.GOOGLE_CLIENT_ID === null){
 
   throw new console.error(`GOOGLE_CLIENT_ID is not defined in environment Variables`) 
 

}
if(process.env.GOOGLE_CLIENT_SECRET === null){
 
   throw new console.error(`GOOGLE_CLIENT_SECRET is not defined in environment Variables`) 
 

}
if(process.env.GOOGLE_REFRESH_TOKEN === null){
 
   throw new console.error(`GOOGLE_REFRESH_TOKEN is not defined in environment Variables`) 
 

}
if(process.env.GOOGLE_USER === null){
 
   throw new console.error(`GOOGLE_USER is not defined in environment Variables`) 
 

}


if(process.env.CLIENT_URL === null){
 
   throw new console.error(`CLIENT_URL is not defined in environment Variables`) 
 

}

const appConfig = {
  MONGO_URI:process.env.MONGO_URI ,
  Email_USER:process.env.Email_USER,
  Email_PASS:process.env.Email_PASS,
  JWT_SECRET:process.env.JWT_SECRET ,
  GOOGLE_CLIENT_ID:process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET:process.env.GOOGLE_CLIENT_SECRET,
  GOOGLE_REFRESH_TOKEN:process.env.GOOGLE_REFRESH_TOKEN,
  GOOGLE_USER:process.env.GOOGLE_USER,
  CLIENT_URL:process.env.CLIENT_URL
}


export default appConfig 




