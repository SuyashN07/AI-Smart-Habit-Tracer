const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const registerUser = async(req,res) => {
    try {
        const {username,email,password} = req.body;

        const existingUser = await User.findOne({ email });
        if(existingUser) {
            return res.status(400).json({msg:"Email already registered"});
        }

        const hashedPass = await bcrypt.hash(password,10);

        const newUser = await User.create({username,email,password:hashedPass});
        res.status(201).json({msg:"User registered successfully"});
    } catch(err) {
        res.status(500).json({msg:"Server error: ",error:err.message});
    }
};

const loginUser = async(req,res) => {
    try {
        const {email,password} = req.body;

        const user = await User.findOne({email});
        if(!user) {
            return res.status(400).json({message:"Invalid email or password"});
        }

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch) {
            return res.status(400).json({message:"Invalid email or password"});
        }

        const token = jwt.sign({userId: user._id},process.env.JWT_SECRET,{ expiresIn: '2d' });
        res.json({ token, user: { id: user._id, username: user.username, email: user.email } });

    } catch(err) {
        res.status(500).json({msg:"Server error: ",error:err.message});
    }
};

module.exports = {registerUser,loginUser};