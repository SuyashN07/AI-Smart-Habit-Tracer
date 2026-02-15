const mongoose = require('mongoose');
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log("Error connecting database", err));

app.get('/', async(req,res) => {
    res.send('App is running');
})

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth',authRoutes);

const habitRoutes = require('./routes/habitRoutes');
app.use('/api/habits',habitRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server is running on ${PORT}`));
