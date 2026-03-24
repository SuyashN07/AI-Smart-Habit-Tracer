const mongoose = require('mongoose');
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const AppError = require('./utils/AppError');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
connectDB();

const NODE_ENV = process.env.NODE_ENV || "development";
if(NODE_ENV === "development") {
    app.use(require("morgan")("dev"));
}

app.get('/', async(req,res) => {
    res.send('App is running');
})

app.get("/health", (req,res) => {
    res.status(200).json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date(),
    });
});

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth',authRoutes);

const habitRoutes = require('./routes/habitRoutes');
app.use('/api/habits',habitRoutes);

const PORT = process.env.PORT || 5000;

app.use((err,req,res,next) => {
    console.error(err.stack);
    
    res.status(err.statusCode || 500).json({
    success:false,
    status: err.status || "error",
    message:err.message || "Internal Server Error",
    });
});

app.listen(PORT, () => console.log(`Server is running on ${PORT}`));
