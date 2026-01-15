const userModel = require('../models/user')
const bycrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')


const register = async (req,res)=>{
    const {firstName, lastName , email , password} = req.body
  
    const existingUser = await userModel.findOne({email})
    if (existingUser) {
       return res.status(400).json({
            success:false,
            msg:'Email already exist Please use another email'
        })
    }
       const hashedPassword = await bycrypt.hash(password , 10) 
    const user = await userModel.create({firstName, lastName, email,  password:hashedPassword}) 
    const token = jwt.sign({
         email:user.email,
         id:user._id
    }, process.env.JWT_SECRET)
    res.status(201).json({
        success:true,
        msg:'User register successfully',
        user,
        token
    })
}
const login =async(req,res)=>{
    const {email,password} = req.body
    const existingUser = await userModel.findOne({email})
if(!existingUser){
    return res.status(404).json({
        success:false,
        msg:"User don't exist"
    })
}
const matchPassword= await bycrypt.compare(password,existingUser.password)
if(!matchPassword){
    return res.status(400).json({
        success:false,
        msg:"Invalid Credentials"
    })
}
const token = jwt.sign({
    email:existingUser.email,
    id:existingUser._id
}, process.env.JWT_SECRET)
    res.status(201).json({
        success:true,
        msg:'User logged successfully',
        token
    })
}
module.exports = {register,login}