const express=require('express')
const dotenv=require('dotenv')
const path=require('path');
const router = require('./routes/paymentRoute');
const bodyParser = require("body-parser");

dotenv.config();
const app=express();

app.set('views',path.resolve('views'))
app.set('view engine',"ejs")


// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));


app.use('/',router)


const port=process.env.PORT || 8225

app.listen(port,()=>{
  console.log(`server is rumnning http://localhost:${port}`)
})