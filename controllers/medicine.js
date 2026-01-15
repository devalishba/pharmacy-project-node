const medicineModel = require('../models/medicine')
const creatMedicine = async(req,res)=>{
     const medicine = new medicineModel ({
            name: req.body.name,
          stock:req.body.stock,
              price: req.body.price,
          
        })
        
        await medicine.save()
    res.status(201).json({
       
        success:true,
        msg:"Medicine created successfully"

    })
}
const getMedicine=async (req,res)=>{
    const medicines =await medicineModel.find({})
    res.status(200).json(medicines)
}
const getSingleMedicine = async(req,res)=>{
    const id= req.params.id
    const medicine = await medicineModel.findById(id)
    res.status(200).json(medicine)
}
const deleteMedicine =async(req,res)=>{
    const id = req.params.id
    const medicine= await medicineModel.findByIdAndDelete(id)
    res.status(200).json(`Medicine with id ${id} deleted successfully`)
}
const editMedicine= async(req,res)=>{
    const id = req.params.id
    const body = req.body
    const medicine = await medicineModel.findByIdAndUpdate(id,body)
    res.status(200).json('Medicine edit successfully')
}
module.exports={creatMedicine,getMedicine,getSingleMedicine,deleteMedicine,editMedicine}