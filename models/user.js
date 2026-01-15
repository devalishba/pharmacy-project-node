const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:[true , "Please fill the first name"],
        minLength:[3,"First Name should be 3 character"],
        maxLength:[15,"Fist Name should be 15 character"]
    },
    lastName:{
        type:String,
        required:[true , "Please fill the seconed name"],
        minLength:[3,"last Name should be 3 character"],
        maxLength:[15,"last Name should be 15 character"]
    },
    email:{
        type:String,
        required:[true, 'Please fill email'],
        unique:[true ,"email has already exist"]
    },
    password:{
        type:String,
        required:[true, "Please fill password field"]
    }
})

const userModel = mongoose.model('user', userSchema)
module.exports = userModel

