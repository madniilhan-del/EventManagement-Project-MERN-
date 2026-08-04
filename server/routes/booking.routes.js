import express from 'express'
import { Router } from 'express'
import * as bookingController from '../controllers/bookings.controller.js'
import { protect,isAdmin } from '../middlewares/auth.js'

const bookingRouter = Router() 


bookingRouter.post('/send-otp',protect,bookingController.sendBookingOtp);
bookingRouter.post('/',protect,bookingController.bookingEvent);
bookingRouter.put('/:id/confirm',protect,isAdmin,bookingController.confirmBooking);
bookingRouter.get('/my',protect,bookingController.getMyBookings)
bookingRouter.delete('/:id',protect,bookingController.cancelBookings)
// bookingRouter.get('/my',protect,bookingController.)




export default bookingRouter