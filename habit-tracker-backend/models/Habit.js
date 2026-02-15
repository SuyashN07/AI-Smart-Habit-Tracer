const mongoose = require('mongoose');
const User = require('./User');

const habitSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        minlength:2
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    frequency:{
        type:String,
        enum:['daily','weekly'],
        default:'daily'
    },
    description:{
        type:String
    },
    completeDates:[String]
});

module.exports = mongoose.model("Habit",habitSchema);