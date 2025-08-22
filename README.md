# Stripe Payment Gateway Integration

A modern, secure payment processing application built with Node.js, Express, and Stripe Checkout. Features a beautiful, interactive user interface with animated success/cancel pages.

## 🚀 Features

- **Secure Payment Processing** - Integrated with Stripe Checkout for PCI-compliant payments
- **Dynamic Product Pricing** - Configurable product names and amounts
- **Interactive UI** - Modern, animated success and cancellation pages
- **Responsive Design** - Works seamlessly across all devices
- **Error Handling** - Comprehensive error management and user feedback
- **Environment Configuration** - Secure API key management with dotenv

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Payment Processing**: Stripe API
- **Templating**: EJS
- **Styling**: CSS3 with animations and glassmorphism effects
- **Environment Management**: dotenv

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd stripe-payment-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   PORT=8225
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
   PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Visit the application**
   
   Open your browser and navigate to `http://localhost:8225`

## 🔧 Configuration

### Stripe Setup

1. Create a [Stripe account](https://stripe.com)
2. Get your API keys from the Stripe Dashboard
3. Replace the placeholder keys in your `.env` file
4. For production, use live API keys instead of test keys

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port number | No (defaults to 8225) |
| `STRIPE_SECRET_KEY` | Your Stripe secret key | Yes |
| `PUBLISHABLE_KEY` | Your Stripe publishable key | Yes |

## 🎯 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Homepage with payment form |
| `POST` | `/payment` | Create Stripe checkout session |
| `GET` | `/success` | Payment success page |
| `GET` | `/cancel` | Payment cancellation page |

## 📱 Usage

### Making a Payment

1. Navigate to the homepage
2. The default product is "Demo Product" with amount ₹25.00
3. Click the payment button to redirect to Stripe Checkout
4. Use test card numbers for testing:
   - **Success**: `4242 4242 4242 4242`
   - **Decline**: `4000 0000 0000 0002`
   - Use any future expiry date and any CVC

### Customizing Products

Send a POST request to `/payment` with custom product details:

```javascript
{
  "product": "Your Product Name",
  "amount": 5000  // Amount in rupees (₹50.00)
}
```

## 🎨 UI Features

### Success Page
- ✅ Animated checkmark with pulsing effect
- 🎊 Confetti celebration animation
- ✨ Glassmorphism design with backdrop blur
- 🌊 Floating background particles
- 🎯 Interactive button with ripple effects

### Design Elements
- Modern gradient backgrounds
- Smooth CSS animations and transitions
- Responsive design for all screen sizes
- Hover and click interactions
- Glass-morphism UI components

## 📁 Project Structure

```
stripe-payment-app/
├── config/
│   └── stripe.js              # Stripe configuration
├── controller/
│   └── paymentController.js   # Payment logic and handlers
├── routes/
│   └── paymentRoute.js        # Express routes
├── views/
│   ├── home.ejs              # Homepage template
│   ├── success.ejs           # Success page template
│   └── cancel.ejs            # Cancel page template
├── .env                      # Environment variables
├── .gitignore               # Git ignore rules
├── package.json             # Project dependencies
├── server.js                # Main application file
└── README.md                # Project documentation
```

## 🔒 Security

- **API Keys**: Stored securely in environment variables
- **PCI Compliance**: Handled by Stripe Checkout
- **No Card Storage**: Card details never touch your server
- **HTTPS**: Required for production deployments

## 🚀 Deployment

### Heroku Deployment

1. **Install Heroku CLI**
2. **Create Heroku app**
   ```bash
   heroku create your-app-name
   ```
3. **Set environment variables**
   ```bash
   heroku config:set STRIPE_SECRET_KEY=your_secret_key
   heroku config:set PUBLISHABLE_KEY=your_publishable_key
   ```
4. **Deploy**
   ```bash
   git push heroku main
   ```

### Other Platforms

The app can be deployed on any Node.js hosting platform:
- **Vercel**: Add environment variables in dashboard
- **Netlify**: Configure build settings for Node.js
- **Railway**: Connect repository and set environment variables
- **DigitalOcean**: Use App Platform with automatic deployments

## 🧪 Testing

### Test Card Numbers

| Card Number | Description |
|-------------|-------------|
| `4242 4242 4242 4242` | Visa (Success) |
| `4000 0000 0000 0002` | Generic decline |
| `4000 0000 0000 9995` | Insufficient funds |
| `4000 0000 0000 9987` | Lost card |

Use any future expiry date, any 3-digit CVC, and any postal code.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](issues) page for existing solutions
2. Create a new issue with detailed information
3. Refer to [Stripe Documentation](https://stripe.com/docs) for API-related questions

## 🙏 Acknowledgments

- **Stripe** for excellent payment processing APIs
- **Express.js** community for the robust web framework
- **Modern CSS** techniques for beautiful animations

---

Made with ❤️ using Node.js and Stripe
