const mongoose=require('mongoose')
const db_connection=mongoose.connect('mongodb+srv://donaldoko17_db_user:RrQH0SQWG8NPKDRZ@cluster0.czaejzn.mongodb.net/Dacademy?appName=Cluster0').then(()=>{
    console.log('successfull')
}).catch((error)=>{
    console.log(error)
})


module.exports=db_connection