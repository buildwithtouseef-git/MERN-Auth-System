function Validation(req, res, next) {
    let { firstname, lastname, email, password } = req.body
    if (!firstname?.trim() || !lastname?.trim() || !email?.trim() || !password?.trim()) {
        return res.status(400).json({
            message: 'Please fill all fields'
        })
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(401).json({
            message: 'Invalid email format'
        })
    }
    if (password.length < 6) {
        return res.status(400).json({
            message: 'Password must be at least 6 characters'
        })
    }
    next();
}

module.exports = Validation;