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




const appConfig = {
  MONGO_URI:process.env.MONGO_URI ,
  Email_USER:process.env.Email_USER,
  Email_PASS:process.env.Email_PASS,
  JWT_SECRET:process.env.JWT_SECRET 
}


export default appConfig 




