import mongoose, { mongo } from "mongoose";

const bookingSchema = new mongoose.Schema({
  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user",
    required:[true,]

  },
  eventId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"event",
    required:[true]
  },
  status:{
    type:String,
    enum:['confirmed','cancelled','pending'],
    default:'pending'
  },
  paymentStatus:{
    type:String,
    enum:['paid','not_paid'],
    default:'not_paid'
  },
  amount:{
    type:Number,
    required:[true],
  },
  bookedAt:{
    type:Date,
    default:Date.now
  }
},{
  timestamps:true
})


const bookingModel = mongoose.model("booking",bookingSchema);

export default bookingModel ; 