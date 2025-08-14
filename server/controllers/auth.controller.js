import User from "../models/mysql/user.model.js"
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js"

export const signup = async (req, res) => {
    const { email, password, name } = req.body
    try {
        if (!email || !password || !name) {
            throw new Error("All fields are required")
        }
 
        // Check if user exists using Sequelize syntax
        const userAlreadyExists = await User.findOne({ where: { email } });
        if (userAlreadyExists) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }
    
        // Create new user - password will be hashed by the model's beforeCreate hook
        const user = await User.create({
            email,
            password,
            name,
            verificationToken: Math.floor(100000 + Math.random() * 900000).toString(),
            verificationTokenExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
        });
        await user.save()
        // Generate token and set cookie
        generateTokenAndSetCookie(res, user.id);
        sendVerificationEmail(user.email,verificationToken)
        // Return user data without password
        const userData = user.toJSON();
        delete userData.password;

        res.status(201).json({
            success: true,
            message: "User created successfully",
            user: userData
        });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(400).json({ success: false, message: error.message });
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            throw new Error("Email and password are required");
        }

        // Find user using Sequelize syntax
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(400).json({ success: false, message: "Invalid credentials" });
        }

        // Check password using the model's comparePassword method
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(400).json({ success: false, message: "Invalid credentials" });
        }

        // Update last login
        user.lastLogin = new Date();
        await user.save();

        // Generate token and set cookie
        generateTokenAndSetCookie(res, user.id);

        // Return user data without password
        const userData = user.toJSON();
        delete userData.password;

        res.status(200).json({
            success: true,
            message: "Login successful",
            user: userData
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(400).json({ success: false, message: error.message });
    }
}

export const logout = async (req, res) => {
    try {
        res.clearCookie('token');
        res.status(200).json({ success: true, message: "Logged out successfully" });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(400).json({ success: false, message: error.message });
    }
}

