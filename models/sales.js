const mongoose = require('mongoose')
const salesSchema= new mongoose.Schema({
    medicine:String,
  quantity:Number,
    total: Number,
    date: { type: Date, default: Date.now }

})


const salesModel = mongoose.model("sale", salesSchema )
module.exports = salesModel