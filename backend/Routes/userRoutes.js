const express = require('express')

const router = express.Router()

let userController = require('../Controllers/userControllers')

let Validation = require('../Middleware/Validation')
let authMiddleware = require('../Middleware/authMiddleware')

router.post('/login', userController.login)
router.post('/signup', Validation, userController.signup)
router.get('/users', authMiddleware, userController.users)
router.put('/update/:id', authMiddleware, userController.updateUser)
router.delete('/delete/:id', authMiddleware, userController.deleteUser)

module.exports = router;