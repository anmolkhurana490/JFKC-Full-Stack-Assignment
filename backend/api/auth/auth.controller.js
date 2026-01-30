import User from '../../models/User.model.js';
import bcrypt from 'bcryptjs';
import { generateToken } from '../../utils/jwtHandlers.js';

class AuthController {
    async register(req, res) {
        const { email, password, name, role } = req.body;

        try {
            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(400).json({ status: true, message: 'User already exists' });
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            const user = await User.create({
                name,
                email,
                password: hashedPassword,
                role
            });

            return res.status(201).json({ success: true, message: 'User registered successfully', user });
        }
        catch (error) {
            return res.status(500).json({ status: false, message: 'Server error', error: error.message });
        }
    }

    async login(req, res) {
        const { email, password } = req.body;

        try {
            const user = await User.findOne({ email });
            if (!user) {
                return res.status(400).json({ success: true, message: 'User already exists' });
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(400).json({ success: false, message: 'Invalid credentials' });
            }

            const token = generateToken({ id: user._id, email: user.email });
            const userData = {
                name: user.name,
                email: user.email,
                role: user.role
            } = user;

            return res.status(200).json({ success: true, message: 'Login successful', token, user: userData });
        }
        catch (error) {
            return res.status(500).json({ status: false, message: 'Server error', error: error.message });
        }
    }

    async profile(req, res) {
        try {
            const user = req.user;

            const userData = {
                name: user.name,
                email: user.email,
                role: user.role
            } = user;

            return res.status(200).json({ success: true, message: 'User profile fetched successfully', user: userData });
        }
        catch (error) {
            return res.status(500).json({ status: false, message: 'Server error', error: error.message });
        }
    }
}

export default new AuthController();