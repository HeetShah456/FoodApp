const express = require("express");
const cors = require("cors");
const jwt=require('jsonwebtoken');
const mongoose=require('mongoose');
const app = express();
const verifyToken=require('./api/middleware/verifyToken')
require("dotenv").config();
const stripe=require('stripe')(process.env.STRIPE_SECRET_KEY);


// Middleware
app.use(cors());
app.use(express.json());

//stripe payment routes

app.post("/create-payment-intent", async (req, res) => {
  try {
    const { price } = req.body;

    const amount = Math.round(Number(price) * 100);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: "inr",
      automatic_payment_methods: {
        enabled: true,
      },
    });

    res.send({
      clientSecret: paymentIntent.client_secret,
    });

  } catch (error) {
    console.error("Stripe Error:", error);

    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
});




//mongodb configuration
mongoose.connect(process.env.MONGO_URI).then(
    console.log("MongoDB connected sucessfully")
).catch((error)=>console.log("Error connecting to MongoDB",error))


//importing routes
const menuRoutes=require('./api/routes/menuRoutes');
const cartRoutes=require('./api/routes/cartRoutes');
const userRoutes=require('./api/routes/userRoutes');
const paymentRoutes=require('./api/routes/paymentRoute');
app.use("/menu",menuRoutes);
app.use("/carts",cartRoutes);
app.use('/users',userRoutes);
app.use('/payments',paymentRoutes);
// jwt 
app.post('/jwt',async(req,res)=>{
    const user=req.body;
    const token=jwt.sign(user,process.env.ACCESS_TOKEN_SECRET,{
        expiresIn : '1h',
    });
     res.send({token});
})


app.get('/',verifyToken,(req,res)=>{
    res.send('Hello World');
})
app.listen(process.env.PORT,()=>{
    console.log(`Server started listening on ${process.env.PORT}`);    
})