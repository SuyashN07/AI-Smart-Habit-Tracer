const Habit = require('../models/Habit');

const habitDone = async(req,res) => {
    try {
        const userId = req.user._id;
        const habitId = req.params.habitId;

        const habit = await Habit.findOne({_id:habitId, user:userId});

        if(!habit) {
            return res.status(404).json({message:"Habit not found"});
        }

        const today = new Date.toISOString().split('T')[0];

        if(habit.completeDates.includes(today)) {
            return res.status(400).json({message:'Already marked as done today'});
        }

        habit
    }
}