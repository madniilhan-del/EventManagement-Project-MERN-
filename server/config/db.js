import mongoose from "mongoose";
import appConfig from "./config.js";

const connectDB = async function (uri) {
  
  try {
     await mongoose.connect(appConfig.MONGO_URI)
     .then(
      console.log(`Connect to DB `)
     )  
  } catch (error) {
       console.log(`Error Connecting to database ${error}`)    
  }
  
}


export default connectDB

