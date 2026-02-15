import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/DB.js'



dotenv.config()

const app=express()


connectDB()

app.use(cors())

const PORT = process.env.PORT || 3001


app.listen(PORT, () => {
 console.log(`Server is running at the port ${PORT}`)   
})



