const express= require("express");  
const router=express.Router();
const foodPartnerController=require("../controllers/food-partner.controller")
const authMIddleware=require("../middlewares/auth.middleware")

router.get("/:id", authMIddleware.authUserMiddleware, foodPartnerController.getFoodPartnerById)

module.exports=router;