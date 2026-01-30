import { verifyToken } from "../utils/jwtHandlers.js";
import User from "../models/User.model.js";

// Takes token from request header, verifies it, and attaches user to request object
const authMiddleware = async (req, res, next) => {
    const token = req.headers['authorization'].split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    const decodedToken = verifyToken(token);

    if (!decodedToken) {
        return res.status(401).json({ message: 'Invalid token' });
    }

    const user = await User.findById(decodedToken.id);
    if (!user) {
        return res.status(401).json({ message: 'User not found' });
    }

    req.user = user;
    next();
}

export default authMiddleware;