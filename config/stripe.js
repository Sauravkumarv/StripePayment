const Stripe=require('stripe')
const dotenv=require('dotenv')

dotenv.config();

const stripe=Stripe(process.env.SECRET_KEY)


module.exports=stripe