const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const {createDefaultAdmin} = require('./utils/createDefaultAdmin'); // 👈

dotenv.config();

const app = express();
app.use(express.json());

// Connect DB & create default admin
connectDB();
createDefaultAdmin(); // <-- call this here


// Routes
app.use('/api/auth', authRoutes);
app.use('/api/feedback', feedbackRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
