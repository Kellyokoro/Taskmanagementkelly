const jwt = require('jsonwebtoken')
const User = require('../models/User')

// Protect routes
exports.protect = async (req, res, next) => {
    let token

    // 1. Check if the header exists and starts with 'Bearer'
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        // Extract the token string (splitting "Bearer eyJhbGci..." into an array and taking the 2nd part)
        token = req.headers.authorization.split(' ')[1]
    }

    // 2. Make sure token exists
    if (!token) {
        return res.status(401).json({ success: false, message: 'Not authorized to access this route' })
    }

    try {
        // 3. Verify the token using your secret key
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // 4. Find the user in the database by the ID hidden inside the token
        req.user = await User.findById(decoded.id)

        // Move on to the next piece of middleware (or the controller)
        next()
    } catch (error) {
        return res.status(401).json({ success: false, message: 'Not authorized to access this route' })
    }
};