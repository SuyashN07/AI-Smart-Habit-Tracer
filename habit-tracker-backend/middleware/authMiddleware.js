const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authMiddleware = async(req,res,next) => {
    const token = req.header("Authorization")?.replace("Bearer ","");

    if(!token) return res.status(401).json({msg:"No token, auth denied"});

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = await User.findById(decoded.userId).select('-password');
        next();
    } catch(err) {
        res.status(401).json({msg:"Invalid token"});
    }
};

module.exports = authMiddleware;