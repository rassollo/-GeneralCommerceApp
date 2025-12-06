const express = require('express');
const cors = require('cors');
const db = require('./database.js'); // Import db setup
const authRoutes = require('./auth.js');
const productRoutes = require('./products.js');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads')); // To serve product images

// Auth routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

// Basic route
app.get('/', (req, res) => {
    res.json({ message: 'مرحباً بك في واجهة برمجة التطبيقات لتطبيق التجارة العام' });
});

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`);
});
