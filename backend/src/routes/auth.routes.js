const express = require('express')
const router = express.Router();
const authController = require('../controllers/auth.controller')

//routes for user
router.post('/user/register',authController.registerUser)
router.post('/user/login', authController.loginUser)
router.get('/user/logout', authController.logoutUser)

//routes for foodPartner
router.post('/food-partner/register', authController.registerFoodPartner)
router.post('/food-partner/login', authController.loginFoodPartner)
router.get('/food-partner/logout', authController.logoutFoodPartner)

module.exports = router