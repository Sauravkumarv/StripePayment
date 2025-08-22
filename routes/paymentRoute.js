const express=require('express');
const { gethome, createCheckoutSession, paymentSuccess, paymentCancel } = require('../controller/paymentController');

const router=express.Router();


router.get("/", gethome);
router.post("/payment", createCheckoutSession);
router.get("/success", paymentSuccess);
router.get("/cancel", paymentCancel);

module.exports=router;