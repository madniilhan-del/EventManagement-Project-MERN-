

import eventModel from "../models/event.model.js";



export const  getEvents = async (req,res)=>{
  try {

    const filters = {};
    if(req.query.category)filters.category = req.query.category ; 
    if(req.query.search)filters.title = {$regex:req.query.search,$options:'i'};
     
    const events = await eventModel.find(filters).populate('createdBy','name email');

      if (!events) {
      return res.status(404).json({
        message: 'Event Not Found'
      });
    }
    res.json(events)
    
  } catch (error) {
    return res.status(500).json({
      message:'server Error', error:error.message
    })
    

  }


}


export const geteventbyId = async (req,res)=>{
try {
  const event =await eventModel.findById(req.params.id).populate('createdBy','name email');
  if(!event){
    return res.status(404).json(
    {
      message:'Event Not Found'
    }
    );
  } 
  
  
  res.json(event)

} catch (error) {
    return res.status(500).json({
      message:'server Error', error:error.message
    })
}
}



export const CreateEvent = async (req,res)=>{
  try {
    console.log("========== CREATE EVENT ==========");
     console.log("USER:", req.user);
    console.log("BODY:", req.body);
      const {title,description,date,location,category,totalSeats,ticketPrice,image} = req.body;
   
      const event = await eventModel.create({

        title,
        description,
        date,
        location,
        category,
        totalSeats,
        availableSeats:totalSeats,
        ticketPrice:ticketPrice || 0 ,
        image:image || '',
        createdBy:req.user.id

      });
      res.status(201).json(event);


    
  } catch (error) {
     return res.status(500).json({
      message:'server Error', error:error.message
    })
  }

}

export const updateEvent = async (req,res)=>{
  try {

    const event = await eventModel.findByIdAndUpdate(req.params.id,req.body,{new:true});

    if(!event) {
      return res.status(404).json({
       message:"Event Not Found"
      })
    }


     res.json(event)

  } catch (error) {
    res.status(500).json({
      message:'server Error',error:error.message

    })
    
  }
}



export const deleteEvents  = async (req,res)=>{
  try {
     
     const event = await eventModel.findByIdAndDelete(req.params.id)

     if(!event){
      return res.status(404).json({
        message:'Event Not Found'
      })
     }
     res.json({message:"Event Deleted Sucessfully"})

  } catch (error) {
  res.status(500).json({
    message:'server Error',error:error.message
  })
  }
}