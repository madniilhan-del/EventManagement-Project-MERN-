const express = require('express') ; 
const dotenv = require('dotenv'); 


const cors = require('cors');
const mongoose = require('mongoose') ; 
const authroutes = require('./routes/auth')



dotenv.config()
const app  = express(); 


app.use(cors()) ; 
app.use(express.json()); 
app.use(express.urlencoded({extended:true})) ; 
console.log(process.env.MONGODB_URL)


/// routes 

app.use('/api/auth',authroutes()); 


/// Connect to MongoDb 

mongoose.connect(process.env.MONGODB_URL) 

.then(()=>{
  console.log(`Connected to MongoDB`);
  
})
.catch((error)=>{
 
  console.log(`Error Connecting to MongoDB ${error}`); 
  

});
















// console.log(dotenv.config());

const PORT = process.env.PORT || 5000; 

app.listen(PORT , function(){
  console.log(`Server has been Running on a ${PORT}`);
  
});



