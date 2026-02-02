const foodPartnerModel = require('../models/foodpartner.model')
const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')

async function authFoodPartnerMiddleware(req, res, next){
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message: "Please Login First"
        })
    }
    try{
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        const foodPartner = await foodPartnerModel.findById(decode.id)
        
        req.foodPartner = foodPartner;
        next();
    }
    catch(error){
        return res.status(401).json({message: "Unauthorized"})
    }
}

async function authUserMiddleware(req, res, next){
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message: "Please Login First"
        })
    }
    try{
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        const user = await userModel.findById(decode.id)
        
        req.user = user;
        next();
    }
    catch(error){
        return res.status(401).json({message: "Unauthorized"})
    }
}

module.exports = {
    authFoodPartnerMiddleware,
    authUserMiddleware
}