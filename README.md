# ShopEase – AI-Powered MERN E-commerce Platform

ShopEase is a full-stack e-commerce application built using the MERN stack, featuring an AI-powered shopping assistant integrated with Google Gemini and secure online payments using Razorpay.

## Live Demo

- **Frontend:** https://shopease-three-mu.vercel.app/
- **Backend API:** https://shopease-api-gm4r.onrender.com
- **GitHub Repository:** https://github.com/rashmitha-j/shopease

**Deployment Status:** Live and production-tested.

## Features

### AI Shopping Assistant

- Integrated Google Gemini AI using the Google GenAI SDK.
- Natural-language product discovery.
- AI-powered product recommendations based on user requirements.
- Budget-based product filtering.
- Context-aware follow-up conversations.
- Cheaper product recommendations.
- Gemini function calling to search actual products in MongoDB.
- Displays recommended products with prices, descriptions, and stock availability.
- Add recommended products directly to the shopping cart.

### E-commerce Features

- User registration and login.
- Product browsing and searching.
- Product categories.
- Shopping cart management.
- Checkout and order placement.
- Order history.
- Cash on Delivery support.
- Responsive user interface.

### Razorpay Payment Integration

- Secure online payments using Razorpay.
- Backend payment verification.
- HMAC-SHA256 signature verification.
- Payment webhook handling.
- Order and stock management through MongoDB.

### Security

- JWT-based authentication.
- Server-side API key management.
- Protected API routes.
- Input validation.
- Rate limiting for AI requests.
- Secure payment verification.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React 19, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| AI Integration | Google Gemini API, Google GenAI SDK |
| AI Function Calling | Gemini Function Calling |
| Authentication | JSON Web Tokens (JWT) |
| Payments | Razorpay |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

## AI Shopping Assistant – How It Works

1. The user enters a shopping request in natural language.
2. The frontend sends the request to the backend AI API.
3. Google Gemini understands the user's requirements.
4. Gemini uses function calling to request product searches.
5. The backend searches the MongoDB product database.
6. Matching products are returned based on category, budget, and availability.
7. Gemini generates a conversational response with product recommendations.
8. The frontend displays product cards with options to view products and add them to the cart.

**Example prompts:**

- Show me electronics under ₹10,000.
- Show me something cheaper.
- Find products within my budget.

The AI assistant uses actual products from the ShopEase database rather than relying only on generated product suggestions.

## Project Structure

```text
shopease/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   └── package.json
│
├── server/
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   ├── services/
│   │   └── geminiService.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/rashmitha-j/shopease.git
cd shopease
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure backend environment variables

Create a `.env` file inside the `server` directory.

Configure the required environment variables using the provided `.env.example` as a reference.

These include:

- MongoDB connection string
- JWT configuration
- Gemini API key
- Razorpay configuration
- Server port

Keep all secret keys inside environment variables. Never commit `.env` files to GitHub.

### 4. Start the backend

```bash
npm start
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Deployment

| Service | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://shopease-three-mu.vercel.app/ |
| Backend | Render | https://shopease-api-gm4r.onrender.com |
| Database | MongoDB Atlas | Cloud-hosted |

The Gemini API key is configured on the backend and is not exposed to the frontend.

## Production Testing

The deployed application has been tested successfully.

| Test | Result |
|---|---|
| Backend health check | Passed |
| MongoDB connection | Passed |
| Gemini AI product search | Passed |
| Budget-based filtering | Passed |
| Context-aware cheaper recommendations | Passed |
| Product recommendation cards | Passed |
| Add to Cart integration | Passed |
| Production frontend deployment | Passed |
| Production backend deployment | Passed |

## Future Improvements

- Personalized shopping recommendations.
- Improved conversational shopping experience.
- More advanced product comparison.
- Enhanced product discovery and filtering.
- Additional AI-powered shopping features.

## Author

**Rashmitha J**

- GitHub: https://github.com/rashmitha-j
- LinkedIn: https://linkedin.com/in/rashmitha-j-987765332/

---

**ShopEase – Making Online Shopping Smarter with AI.**
