require("dotenv").config();
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const app = express();

app.use(cors());

app.use(express.json())

mongoose.connect('mongodb://localhost:27017/authDB')
.then(() => {
   console.log('MongoDB Connected')
})
.catch((err) => {
   console.log('MongoDB Error:', err)
})

const usersRoute = require('./Routes/userRoutes')

app.use(usersRoute)

app.listen(5000, () => {
   console.log('server is running')
})