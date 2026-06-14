const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const User = require('../Models/User.js')

exports.signup = async (req, res) => {
    try {

        let { firstname, lastname, username, email, phonenumber, password } = req.body
        let exist = await User.findOne({ email })
        if (exist) {
            return res.status(409).json({
                message: 'User is already Exist'
            })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        let newUser = await User.create({
            firstname,
            lastname,
            username,
            email,
            phonenumber,
            password: hashedPassword
        })

        const safeUser = {
            _id: newUser._id,
            firstname: newUser.firstname,
            lastname: newUser.lastname,
            username: newUser.username,
            email: newUser.email,
            phonenumber: newUser.phonenumber
        };

        res.status(201).json({
            message: 'Signup is Successfully',
            user: safeUser
        })
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.login = async (req, res) => {
    try {

        let { email, password } = req.body
        let user = await User.findOne({ email })
        if (!user) {
            return res.status(403).json({
                message: 'Invalid email or password'
            });
        }
        const isMatch = await bcrypt.compare(
            password,
            user.password
        )
        if (!isMatch) {
            return res.status(403).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign({
            id: user._id,
            email: user.email,
            username: user.username
        },
            process.env.JWT_SECRET,
            { expiresIn: '7h' }
        );

        const safeUser = {
            _id: user._id,
            firstname: user.firstname,
            lastname: user.lastname,
            username: user.username,
            email: user.email,
            phonenumber: user.phonenumber
        };

        res.status(200).json({
            message: 'Login is Successfully',
            token,
            user: safeUser
        })
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.users = async (req, res) => {
    try {

        let users = await User.find().select('-password')
        res.status(200).json(users)
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.updateUser = async (req, res) => {

    try {
        const { id } = req.params;
        const updatedUser = await User.findByIdAndUpdate(
            id,
            req.body,
            { returnDocument: 'after' }
        ).select('-password')
        if (!updatedUser) {
            res.status(404).json({
                message: 'User not found'
            })
        }
        res.status(200).json({
            message: 'User Updated Successfully',
            user: updatedUser
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

exports.deleteUser = async (req, res) => {

    try {
        const { id } = req.params
        const deletedUser = await User.findByIdAndDelete(id)
        if (!deletedUser) {
            res.status(404).json({
                message: 'User not found'
            });
        }
        res.status(200).json({
            message: 'User Deleted Successfully',
            user: deletedUser
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

