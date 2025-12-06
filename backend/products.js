const express = require('express');
const router = express.Router();
const multer = require('multer');
const jwt = require('jsonwebtoken');
const db = require('./database.js');

const JWT_SECRET = 'your_jwt_secret_key'; // Should be in environment variables

// Middleware to verify token
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) {
        return res.status(403).json({ error: 'A token is required for authentication' });
    }
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
    } catch (err) {
        return res.status(401).json({ error: 'Invalid Token' });
    }
    return next();
};

// Multer setup for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });

// Add a new product
router.post('/add', verifyToken, upload.single('image'), (req, res) => {
    const { name, description, price } = req.body;
    const imageUrl = req.file ? req.file.path : null;
    const userId = req.user.id;

    if (!name || !price) {
        return res.status(400).json({ error: 'Name and price are required.' });
    }

    const sql = 'INSERT INTO products (name, description, price, imageUrl, userId) VALUES (?,?,?,?,?)';
    const params = [name, description, price, imageUrl, userId];

    db.run(sql, params, function(err, result) {
        if (err) {
            return res.status(400).json({ "error": err.message });
        }
        res.json({ "message": "success", "data": { id: this.lastID } });
    });
});

// Get all products
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM products';
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(400).json({ "error": err.message });
        }
        res.json({ "message": "success", "data": rows });
    });
});

// Get products for a specific user
router.get('/my-products', verifyToken, (req, res) => {
    const userId = req.user.id;
    const sql = 'SELECT * FROM products WHERE userId = ?';
    db.all(sql, [userId], (err, rows) => {
        if (err) {
            return res.status(400).json({ "error": err.message });
        }
        res.json({ "message": "success", "data": rows });
    });
});

module.exports = router;
