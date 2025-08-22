const dotenv = require("dotenv");
const stripe = require("../config/stripe");

dotenv.config();

exports.gethome = (req, res) => {
  return res.render("home", { key: process.env.PUBLISHABLE_KEY });
};

exports.createCheckoutSession = async (req, res) => {
  try {
    const { product = "Demo Product", amount = 2500 } = req.body;
    
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"], // Fixed: was 'payment_method_type'
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: product,
            },
            unit_amount: amount * 100, // Use dynamic amount from request
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${req.protocol}://${req.get("host")}/success`,
      cancel_url: `${req.protocol}://${req.get("host")}/cancel`,
    });
    
    res.json({ id: session.id });
  } catch (error) {
    console.error("Payment Error:", error.message);
    res.status(500).json({ error: error.message }); // Fixed: was 'err'
  }
};

exports.paymentSuccess = (req, res) => {
  res.render("success", { message: "Payment Successful 🎉" });
};

exports.paymentCancel = (req, res) => {
  res.render("cancel", { message: "Payment Cancelled ❌" });
};