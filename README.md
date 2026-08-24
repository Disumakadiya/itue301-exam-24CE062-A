# QuickBite Food Ordering System

## Description
QuickBite is a full-stack food ordering system implementing ITUE301 Advanced Web Development Frameworks practical examination requirements. The system includes a React frontend with React Router, AuthContext, protected routing, and lazy-loaded AdminPanel, combined with a Node.js + Express.js backend, MongoDB database, and Mongoose ODM.

## Technology Stack
- **Frontend:** React, React Router DOM, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **API Testing:** Postman
- **Database Verification:** MongoDB Compass

## Project Structure
```
quickbite/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── RestaurantCard.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── RestaurantsPage.jsx
│   │   │   ├── OrderPage.jsx
│   │   │   ├── AdminPanel.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── models/
│   │   ├── Customer.js
│   │   ├── Restaurant.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── restaurantRoutes.js
│   │   └── orderRoutes.js
│   ├── middleware/
│   │   ├── authGuard.js
│   │   ├── requestLogger.js
│   │   └── errorHandler.js
│   ├── config/
│   │   └── db.js
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── .env.example
├── README.md
├── PROJECT_STATE.md
├── IMPLEMENTATION_PLAN.md
├── TEST_LOG.md
└── CHANGELOG.md
```

## Frontend Installation
```bash
cd frontend
npm install
```

## Frontend Run Command
```bash
npm start
```
Runs the app in development mode at http://localhost:5173

## Backend Installation
```bash
cd backend
npm install
```

## Backend Run Command
```bash
node server.js
```
Starts the Express server on port 4000

## MongoDB Setup
1. Install MongoDB Community Edition or use MongoDB Atlas
2. Create a MongoDB database named "quickbite"
3. Set the MONGO_URI environment variable:
   ```env
   MONGO_URI=mongodb://localhost:27017/quickbite
   ```
4. The .env file should be in the backend directory

## Environment Variables
Create a `.env` file in the `backend/` directory:
```env
MONGO_URI=mongodb://localhost:27017/quickbite
PORT=4000
```

## API Endpoints

| Method | Endpoint | Purpose | Authentication | Expected Status |
|--------|----------|---------|----------------|-----------------|
| POST | /api/v1/auth/login | Authenticate customer and issue token | Public | 200 |
| GET | /api/v1/restaurants | Public restaurant listing | Public | 200 |
| POST | /api/v1/orders | Protected order creation | Bearer token | 201 |
| GET | /api/v1/orders | Protected orders for logged-in customer | Bearer token | 200 |
| PATCH | /api/v1/orders/:id/status | Protected status update | Bearer token | 200 |

## Testing Instructions
1. Start the backend: `cd backend && node server.js`
2. Start the frontend: `cd frontend && npm start`
3. Open browser at http://localhost:5173
4. Use Postman/Thunder Client to test API endpoints
5. Navigate through the application using React Router links

## API Testing with Postman
- **POST /api/v1/auth/login**: Send JSON body with `email` and `password` fields
- **GET /api/v1/restaurants**: No authentication required
- **POST /api/v1/orders**: Include `Authorization: Bearer <token>` header
- **GET /api/v1/orders**: Include `Authorization: Bearer <token>` header
- **PATCH /api/v1/orders/:id/status**: Include `Authorization: Bearer <token>` header, send JSON body with `status` field

## Validation Failure
POST /api/v1/orders with invalid status value returns:
```json
{
  "error": "Order validation failed: status: \`invalid_status\` is not a valid enum value for path `status`."
}
```
Status code: 400

## .env Safety
- `.env` file is excluded from Git via `.gitignore`
- `.env.example` contains placeholders only and is committed to Git
- Never commit actual `.env` files with real credentials