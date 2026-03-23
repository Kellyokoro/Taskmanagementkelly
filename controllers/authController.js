const User = require('../models/User')

// @desc    Register user
// @route   POST /api/v1/auth/register
exports.register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body

        // Create user
        const user = await User.create({ name, email, password })

        // Get token from model, create cookie and send response
        const token = user.getSignedJwtToken();

        res.status(201).json({ success: true, token });
    } catch (error) {
        next(error)
        
    }
};

// @desc    Login user
// @route   POST /api/v1/auth/login
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body

        // Validate email and password inputs
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide an email and password' });
        }

        // Check for user (we must explicitly add '+password' because we set select: false in the model)
        const user = await User.findOne({ email }).select('+password')

        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' })
        }

        // Check if password matches
        const isMatch = await user.matchPassword(password)

        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' })
        }

        const token = user.getSignedJwtToken()

        res.status(200).json({ success: true, token })
    } catch (error) {
        next(error)
    }
}