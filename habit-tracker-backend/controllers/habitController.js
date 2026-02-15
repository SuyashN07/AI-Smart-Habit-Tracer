const Habit = require('../models/Habit');
const User = require('../models/User');

const createHabit = async(req,res) => {
    const {title} = req.body;
    if(!title) {
        return res.status(400).json({msg:"Title is required."});
    }

    const habit = await Habit.create({
        title,
        createdBy:req.user._id
    });

    res.status(201).json(habit);
};

const getHabits = async(req,res) => {
    const habits = await Habit.find({ createdBy:req.user._id }).sort("-createdAt");
    res.json(habits);
};

const updateHabit = async(req,res) => {
    const { id } = req.params;
    const { title } = req.body;

    const habit = await Habit.findOneAndUpdate(
        {_id: id, createdBy: req.user._id},
        {title},
        {new:true}
    );

    if(!habit) return res.status(404).json({msg:"Habit not found"});

    res.json(habit);
};

const deleteHabit = async(req,res) => {
    const { id } = req.params;

    const habit = await Habit.findOneAndDelete({ _id:id, createdBy:req.user._id});
    if(!habit) return res.status(404).json({msg:"Habit not found."})

    res.json(habit);
}

module.exports = {createHabit,getHabits,
    updateHabit,deleteHabit
};