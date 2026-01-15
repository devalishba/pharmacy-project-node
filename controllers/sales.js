const salesModel = require('../models/sales')
const creatSales = async(req, res)=>{
    const sale = new salesModel({
        medicine:req.body.medicine,
        quantity:req.body.quantity,
        total:req.body.total
        
    }) 
    await sale.save()
res.status(201).json('Medicin sales successfully')
}
const getSale= async(req,res)=>{
    const sale = await salesModel.find({})
    res.status(200).json(sale)
}
const deleteSale =async(req,res)=>{
    const id = req.params.id
    const medicine= await salesModel.findByIdAndDelete(id)
    res.status(200).json(`Medicine with id ${id} deleted successfully`)}
module.exports= {creatSales,getSale,deleteSale}