const mongoose = require('mongoose')
const medicineSchema= new mongoose.Schema({
    name:String,
  stock:Number,
    price: Number,


})


const medicineModel = mongoose.model("medicine", medicineSchema )
module.exports = medicineModel