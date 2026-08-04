import mongoose, { mongo } from "mongoose";


const eventSchema = new mongoose.Schema({

title:{
  type:String ,
  required:[true,"Tile field is required"]
 } ,
 description:{
  type:String,
  required:[true]
 },
 date:{
  type:Date,
  required:[true]
 },
 location:{
  type:String,
  required:[true]
 } , 

 category:{
  type:String,
  required:[true]
 },
 totalSeats:{
  type:Number,
  required:[true] 

 },
 availaibleSeats:{
  type:Number,
  required:[true]
 },
 image:{
  type:String 
 } ,

 ticketPrice:{
  type:Number,
  required:true,
  default:0
 },
 createdBy:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"user"
 }




},{
  timestamps:true
})



const eventModel = mongoose.model("event",eventSchema);

export default eventModel ; 

