require('dotenv').config()
const express = require('express')
const app = express()
const connectDB = require('./db/connect')
const router= require("./routes/medicine")
const saleRouter= require("./routes/sales")
const userRouter = require('./routes/user')
const port = process.env.PORT || 8000;
const cors = require('cors')
connectDB()
app.use(cors({origin: ['http://localhost:5173', 'http://localhost:5174']}))
app.use(express.json())
app.use("/medecine", router)
app.use("/sales", saleRouter)
app.use('/',userRouter)


app.listen(port,()=>{
console.log(`Our Application is up and running on port ${port}`);

})