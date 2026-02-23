import express from 'express';
import bcrypt from 'bcryptjs';
import db from '../db.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import verifyToken from '../middleware/auth.js';

dotenv.config();
const router = express.Router();

const generateToken = (user) => {
    return jwt.sign(
        { subject: user.username, role: user.role, uid: user.uid },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );
};

// Register
router.post('/register', async (req, res) => {
    const { username, email, password, phone } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ message: 'Username, email, and password are required.' });
    }

    try {
        const [existingUsers] = await db.query('SELECT * FROM user WHERE username = ? OR email = ?', [username, email]);
        if (existingUsers.length > 0) {
            return res.status(400).json({ message: 'Username or email already exists.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const [result] = await db.query(
            'INSERT INTO user (username, email, password, phone, role, balance) VALUES (?, ?, ?, ?, ?, ?)',
            [username, email, hashedPassword, phone, 'Customer', 100000.00]
        );

        res.status(201).json({ message: 'User registered successfully', uid: result.insertId });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during registration.' });
    }
});

// Login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required.' });
    }

    try {
        const [users] = await db.query('SELECT * FROM user WHERE username = ?', [username]);
        if (users.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        const user = users[0];

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        const token = generateToken(user);

        const expiry = new Date(Date.now() + 3600000); // 1 hour
        await db.query('INSERT INTO usertoken (token, uid, expiry) VALUES (?, ?, ?)', [token, user.uid, expiry]);

        res.cookie('token', token, { httpOnly: true, maxAge: 3600000 });

        res.json({ message: 'Login successful', token, role: user.role, username: user.username, email: user.email, balance: user.balance });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during login.' });
    }
});

// Get User Info
router.get('/me', verifyToken, async (req, res) => {
    try {
        const [users] = await db.query('SELECT uid, username, email, balance, role, phone FROM user WHERE uid = ?', [req.user.uid]);
        if (users.length === 0) return res.status(404).json({ message: 'User not found' });
        res.json(users[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching user data' });
    }
});

// Get User Balance
router.get('/balance', verifyToken, async (req, res) => {
    try {
        const [users] = await db.query('SELECT balance FROM user WHERE uid = ?', [req.user.uid]);
        if (users.length === 0) return res.status(404).json({ message: 'User not found' });
        res.json({ balance: users[0].balance });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching balance' });
    }
});

export default router;
