const express=require('express')
const mainLayout=require('express-ejs-layouts')
const newRoute=require('./Routes/routes')
require('dotenv').config()
const app=express()
const mongoose=require('mongoose')
require('./DB/db')

app.use(express.urlencoded({urlencoded:true}))
app.use(express.json())
app.use(express.static('public'))
app.use(express.static('uploads'))
app.use(mainLayout)

app.use('/',newRoute)


app.set('view engine','ejs')




const port=5100
app.listen(port,()=>{
    console.log(`server is lsitening on port ${port}`)
})

