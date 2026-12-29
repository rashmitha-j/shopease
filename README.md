# ShopEase – AI-Powered MERN E-commerce Platform

ShopEase is a full-stack e-commerce platform built using MongoDB, Express.js, React and Node.js. It provides secure authentication, product discovery, shopping cart, order management and online payments through Razorpay.

The platform also features a **Gemini-powered AI Shopping Assistant** that understands natural-language shopping requests, searches the real product catalogue, compares products and recommends suitable options based on customer preferences and budgets.

## Project Highlights

- Full-stack MERN e-commerce application.
- Secure user authentication with JWT access and refresh tokens.
- Product browsing, search, filtering and pagination.
- Shopping cart and order management.
- Online payments through Razorpay and Cash on Delivery.
- Gemini-powered conversational AI shopping assistant.
- AI-powered product discovery using real MongoDB catalogue data.
- Budget-aware and category-aware product recommendations.
- Conversational follow-ups for finding cheaper alternatives.
- Add recommended products directly to the shopping cart.

**Project status:** Core e-commerce features, Razorpay checkout and AI Shopping Assistant implemented and tested locally.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS 4, React Router |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcrypt, HTTP-only cookies |
| AI Integration | Google Gemini API, `@google/genai` |
| AI Capabilities | Function calling, conversational recommendations |
| Payments | Razorpay |
| Security | Helmet, CORS, rate limiting, refresh-token rotation |
| Testing | Node.js Test Runner, Supertest |

---

## Gemini AI Shopping Assistant

ShopEase integrates Google's Gemini AI to deliver a conversational shopping experience.

Instead of manually browsing through product categories and filters, customers can describe what they want using natural language.

### Key Features

**1. Natural-Language Product Search**

Customers can describe their shopping requirements in everyday language.

Example:

`Show me electronics under ₹10,000.`

The AI understands the product category and budget and searches the ShopEase catalogue.

**2. Agentic AI with Function Calling**

Gemini uses a backend function called `search_products` to retrieve products from the actual ShopEase database.

The AI does not independently invent product listings. It requests product information through the backend search tool.

**3. Real-Time Catalogue Retrieval**

The backend uses MongoDB and Mongoose to retrieve matching products, including their actual names, prices, categories and stock availability.

**4. Budget-Aware Recommendations**

The assistant respects the customer's requested price limit.

Example:

`Find books under ₹1,000.`

**5. Category-Aware Recommendations**

The assistant maintains the requested product category during searches and relevant conversational follow-ups.

**6. Conversational Shopping**

Customers can continue the conversation naturally.

Example:

- Customer: Show me electronics under ₹10,000.
- Customer: Show me something cheaper.

The assistant uses previous product information to find lower-priced options within the same category.

**7. Product Comparison**

The assistant can explain differences between matching products to help customers make informed shopping decisions.

**8. Add to Cart**

Customers can add recommended products directly to their shopping cart from the AI Shopping Assistant interface.

### How the AI Shopping Workflow Works

1. The customer enters a shopping request in the React frontend.
2. The request and conversation context are sent to the Express backend.
3. The backend sends the request to Google Gemini.
4. Gemini identifies the customer's requirements and invokes the `search_products` function.
5. The backend validates the search arguments and queries MongoDB.
6. Matching in-stock products are returned to Gemini.
7. Gemini generates a conversational response using the retrieved product information.
8. The frontend displays the recommendations as product cards.
9. Customers can view product details and add products to their cart.

### AI Architecture

```text
          Customer
              |
              v
      React Frontend
              |
              v
    AI Shopping Assistant
              |
              v
       Express Backend
              |
              v
         Gemini API
              |
              v
      Function Calling
       search_products
              |
              v
      Backend Validation
              |
              v
       MongoDB Catalogue
              |
              v
      Matching Products
              |
              v
        Gemini Response
              |
              v
     Product Recommendations
              |
              v
          Add to Cart
```

### Example Customer Prompts

- Show me electronics under ₹10,000.
- Find books under ₹1,000.
- Show me something cheaper.
- Find fashion products under ₹2,000.
- Compare these products.
- Recommend products within my budget.

### AI Security and Reliability

- Gemini API key is stored securely on the backend.
- AI recommendation endpoints require authentication.
- AI requests are rate-limited.
- Customer messages and conversation history are validated.
- Product searches retrieve actual MongoDB catalogue data.
- The assistant does not independently authorize or initiate payments.

---

## Getting Started

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account
- Git
- Google Gemini API key
- Razorpay test-mode credentials (optional, for online payments)

### 1. Clone the repository

```bash
git clone https://github.com/rashmitha-j/shopease.git

cd shopease
```

To access the Razorpay AI Buildathon version:

```bash
git checkout razorpay-ai-buildathon
```

### 2. Set up MongoDB Atlas

1. Create an account at https://www.mongodb.com/atlas.
2. Create a free M0 cluster.
3. Open Database Access and create a database user.
4. Open Network Access and configure the IP addresses allowed to connect.
5. Select Connect → Drivers.
6. Copy your MongoDB connection string.

### 3. Configure the Backend

```bash
cd server
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

For Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

Configure the required environment variables in `server/.env`.

Example:

```env
PORT=5000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

GEMINI_API_KEY=your_gemini_api_key

RAZORPAY_KEY_ID=your_razorpay_test_key
RAZORPAY_KEY_SECRET=your_razorpay_test_secret
```

Use the complete environment variable list from `server/.env.example` for your setup.

**Important:** Never commit your real `.env` file, Gemini API key, JWT secrets or Razorpay secret to GitHub.

### 4. Seed the Database

Create the admin account:

```bash
npm run seed:admin
```

Add sample products:

```bash
npm run seed:products
```

**Note:** The product seed script replaces the existing product catalogue. Use it only when you intend to reset the sample products.

### 5. Start the Backend

```bash
npm run dev
```

The backend starts at:

`http://localhost:5000`

### 6. Start the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend starts at:

`http://localhost:5173`

The Vite development server forwards `/api` requests to the backend on port 5000.

---

## Razorpay Payment Integration

ShopEase supports online payments through Razorpay and Cash on Delivery.

### Razorpay Features

- Razorpay Checkout integration.
- Server-created payment orders.
- Secure payment signature verification.
- Payment status updates.
- Razorpay webhook support.
- Order cancellation and stock release for unpaid orders.
- Duplicate payment-event handling.

### Payment Workflow

1. Customer adds products to the cart.
2. Customer proceeds to checkout.
3. Backend creates an order using actual database product prices.
4. Backend creates a Razorpay payment order.
5. Razorpay Checkout opens in the browser.
6. Customer completes payment.
7. Backend verifies the payment signature.
8. Order status is updated after successful verification.

Cash on Delivery is also supported.

### Razorpay Environment Variables

```env
RAZORPAY_KEY_ID=your_razorpay_test_key
RAZORPAY_KEY_SECRET=your_razorpay_test_secret
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret
```

Use test-mode credentials from your Razorpay dashboard.

---

## API Reference

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/health` | Public | Health check |
| POST | `/api/auth/register` | Public | Register user |
| POST | `/api/auth/login` | Public | User login |
| POST | `/api/auth/refresh` | Refresh cookie | Refresh access token |
| POST | `/api/auth/logout` | Refresh cookie | Logout |
| GET | `/api/auth/me` | Logged in | Current user profile |
| GET | `/api/users` | Admin | List users |
| GET | `/api/products` | Public | Search and filter products |
| GET | `/api/products/categories` | Public | Product categories |
| GET | `/api/products/:slug` | Public | Product details |
| POST | `/api/products` | Admin | Create product |
| PATCH | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |
| POST | `/api/orders` | Logged in | Create order |
| GET | `/api/orders/mine` | Logged in | Customer order history |
| GET | `/api/orders/:id` | Owner or admin | Order details |
| POST | `/api/orders/:id/verify-payment` | Owner | Verify Razorpay payment |
| POST | `/api/orders/:id/cancel` | Owner | Cancel unpaid order |
| POST | `/api/payments/razorpay/webhook` | Razorpay | Payment webhook |
| POST | `/api/ai/recommend` | Logged in | AI shopping recommendations |

### AI Recommendation API

Endpoint:

```http
POST /api/ai/recommend
```

Example request:

```json
{
  "message": "Show me electronics under 10000",
  "history": [],
  "previousProducts": []
}
```

The backend processes the request using Gemini and retrieves matching products from MongoDB.

The response includes:

- AI-generated shopping explanation.
- Matching product information.
- Product names and prices.
- Available product details.

---

## Product Search and Filtering

The regular products API supports:

| Parameter | Example | Description |
|---|---|---|
| `q` | `q=earbuds` | Search by product name or brand |
| `category` | `category=Electronics` | Filter by category |
| `brand` | `brand=sonic` | Filter by brand |
| `minPrice` | `minPrice=500` | Minimum price |
| `maxPrice` | `maxPrice=2000` | Maximum price |
| `minRating` | `minRating=4` | Minimum rating |
| `inStock` | `inStock=true` | Available products only |
| `sort` | `sort=price_asc` | Sort products |
| `page` | `page=2` | Pagination |
| `limit` | `limit=12` | Products per page |

Supported categories:

- Electronics
- Fashion
- Home
- Books
- Sports
- Beauty

---

## Authentication and Security

ShopEase implements:

- Password hashing with bcrypt.
- JWT access and refresh tokens.
- HTTP-only refresh-token cookies.
- Refresh-token rotation and reuse detection.
- Role-based access control.
- Protected API endpoints.
- Login and registration rate limiting.
- Helmet security headers.
- CORS configuration.
- Input validation.
- Centralized error handling.

The AI recommendation API also includes authentication, request validation and rate limiting.

---

## Deployment

The existing application supports deployment using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

### Backend Deployment

Configure the Render service:

- Root directory: `server`
- Build command: `npm ci --omit=dev`
- Start command: `npm start`
- Health check: `/api/health`

Configure the required production environment variables in Render, including `GEMINI_API_KEY`.

### Frontend Deployment

Configure Vercel:

- Root directory: `client`
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

Configure the API forwarding URL and production frontend URL according to the deployment configuration.

**Deployment note:** The AI Shopping Assistant has been tested locally. Configure and verify the Gemini API key and AI endpoint in the production backend before presenting the deployed AI feature.

---

## Testing

Run backend tests:

```bash
cd server
npm test
```

Build the frontend:

```bash
cd client
npm run build
```

The frontend production build and the backend entry-point syntax check have been verified locally.

The AI Shopping Assistant has been tested with category, budget, cheaper-product follow-up and product recommendation scenarios.

---

## Project Structure

```text
shopease/
│
├── client/
│   ├── public/
│   └── src/
│       ├── api/
│       ├── components/
│       │   ├── auth/
│       │   ├── cart/
│       │   ├── checkout/
│       │   ├── layout/
│       │   ├── orders/
│       │   ├── products/
│       │   └── ui/
│       ├── context/
│       ├── hooks/
│       ├── pages/
│       │   ├── AIShoppingAssistantPage.jsx
│       │   ├── HomePage.jsx
│       │   ├── ProductsPage.jsx
│       │   ├── ProductDetailPage.jsx
│       │   ├── CartPage.jsx
│       │   ├── CheckoutPage.jsx
│       │   └── OrdersPage.jsx
│       ├── utils/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   │   └── aiRoutes.js
│   ├── services/
│   │   └── geminiService.js
│   ├── scripts/
│   ├── tests/
│   ├── utils/
│   ├── app.js
│   └── server.js
│
└── README.md
```

---

## Future Enhancements

- Personalized product recommendations.
- Improved AI recommendation ranking.
- More advanced conversational shopping workflows.
- Automated AI recommendation testing.
- Production deployment and monitoring.
- Enhanced customer shopping preferences.

---

## Buildathon Project

**Project:** ShopEase – AI-Powered E-commerce Platform

**AI Technology:** Google Gemini

**Payment Integration:** Razorpay

**Backend:** Node.js and Express.js

**Frontend:** React

**Database:** MongoDB Atlas

**GitHub Repository:** https://github.com/rashmitha-j/shopease

**Buildathon Branch:** `razorpay-ai-buildathon`

---

## Author

**Rashmitha J**

GitHub: https://github.com/rashmitha-j

LinkedIn: https://linkedin.com/in/rashmitha-j-987765332/

---

*ShopEase brings intelligent product discovery and seamless payments together to create a smarter online shopping experience.*
