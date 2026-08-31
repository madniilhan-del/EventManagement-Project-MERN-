import express from 'express' 
import authRouter from './routes/auth.routes.js'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './config/db.js'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import eventRouter from './routes/event.routes.js'
import bookingRouter from './routes/booking.routes.js'
dotenv.config()



const app  = express(); 


app.use(cors({
  origin:"http://localhost:5173",
  credentials:true
})) ; 
app.use(cookieParser())
app.use(morgan("dev"))
app.use(express.json()); 
app.use(express.urlencoded({extended:true})) ; 
console.log(process.env.MONGODB_URL)


/// routes 

app.use('/api/auth',authRouter); 
app.use('/api/events',eventRouter);
app.use('/api/bookings',bookingRouter);


app.use((err,req,res,next)=>{
  res.status(err.statusCode || 500).json({
    sucess:false,
    message:err.message
  });
});


connectDB()

/// Connect to MongoDb 














// console.log(dotenv.config());

const PORT = process.env.PORT || 5000; 

app.listen(PORT , function(){
  console.log(`Server has been Running on a ${PORT}`);
  
});



