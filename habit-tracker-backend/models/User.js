const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        minLength:3,
        maxLength:30
    },
    email:{
        type:String,
        required:true,
        unique:true,
        match:/.+\@.+\..+/
    },
    password:{
        type:String,
        required:true,
        minLength:8
    }
},{timestamps:true});

module.exports = mongoose.model('User',userSchema);