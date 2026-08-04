
import otpModel from '../models/OTP.js'
import {generateOtp} from '../utils/utils.js'
import eventModel from '../models/event.model.js'
import { event_Id } from './event.Controller.js'
import bookingModel from '../models/booking.model.js'
import { sendOTP , sendEmail } from '../services/email.service.js'


export const sendBookingOtp = async (req,res)=>{
  try {

    const otp = generateOtp();
  
     await otpModel.findOneAndDelete({
      email:req.user.email,
      action:'event_booking'
     })
     await otpModel.create({
      email:req.user.email,
      otp,
      action:"event_booking" 
     })
     await sendOTP(req.user.email,otp,'event_booking')

     res.json({message:"OTP Sent Sucessfully"});


    
    
  } catch (error) {
    return res.status(500).json({
      message:'Error Sending OTP',error:error.message
    })
  }
}

export const bookingEvent  = async (req,res)=>{
  try {
    const {event , otp} = req.body;

    const validOtp = await otpModel.findOne({
      email:req.user.email,
      otp,
      action:'event_booking'
    })
    if(!validOtp){
      return res.status(400).json({
        message:"Invalid or Expired booking"
      })
    }

    const event = await eventModel.findById(eventId);

    if(!event){
      return res.status(404).json({
        message:'Event not Found'
      });

    }

    if(event. availaibleSeats <= 0){
      return res.status(400).json({
        message:'No seats Availaible'
      });
    }


    const exsistingBooking = await bookingModel.findOne({
      userId:req.userId,
      eventId
    })

    if(exsistingBooking && exsistingBooking.status !== 'canceled'){
      return res.status(400).json({
        message:"Already Booking or Pending"
      })
    }
    
  } catch (error) {
   res.status(500).json({ message: 'Server Error', error: error.message }); 
  }
}




export const confirmBooking = async (req,res)=>{
  try {
    
    const {paymentStatus} = req.body;
    const booking = await bookingModel.findById(req.params.id).populate('userId').populate('eventId')

    if(!booking){
      return res.status(400).json({
       message:'Booking Not Found'
      })
    }

    if(booking.status === 'confirmed'){
      return res.status(400).json({
        message:'Booking is already Confirmed'
      });

    }

    const event = await eventModel.findById(booking.eventId._id);
    if(event.availaibleSeats <= 0){
      return res.status(400).json({
        message :"Booking is already Confirmed "
      })
    }

    booking.status = 'confirmed';
    if(paymentStatus){
      booking.paymentStatus = paymentStatus ;
    }
    await booking.save();

    event.availaibleSeats -= 1 
    await event.save() 

    /// Send an email on admin Confirmation 

    await sendEmail
  } catch (error) {
    return res.status(400).json({
      message:"Server Error",error:error.message
    })
    
  }

} 


export const getMyBookings = async (req,res)=>{
  try {
    const booking = req.user.role === 'admin'
    ? await bookingModel.find().populate('eventId').populate('userId','name email').sort({createdAt:-1})
    : await bookingModel.find({userId:req.user.id}).populate('eventId').sort({createdAt:-1});

    res.json(booking)



  } catch (error) {
    res.status(500).json({
      message:'server Error',error:error.message
    });
  }
}

export const cancelBookings = async (req,res)=>{
  try {
    const booking = await bookingModel.findById(req.params.id);
    if(!booking){
      return res.status(404).json({
        message:"Already Cancelled"
      })

    }
    if(booking.userId.toString() !== req.user.id && req.user.role !== 'admin'){
      return res.status(403).json({
          message:'Not Authorized'
      })

      if(booking.status === 'cancelled')return res.status(400).json({message:'already cancelled'})
       
        const wasConfirmed = booking.status === 'confirmed'

        booking.status = 'cancelled';
        await booking.save();

        /// only restores the seat if it was actually confirm and deducted 

        if(wasConfirmed){
          const event  =  await eventModel.findById(booking.eventId);
          if(event){
            event.availaibleSeats += 1;
            await event.save();
          }
        }

        res.json({message:'Booking cancelled Sucessfully'})


    }  
     

  } catch (error) {
    res.status(500).json({message:'Server Error',error:error.message});
  }
}



