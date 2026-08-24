# QuickBite Implementation Plan

## Phase 0 — Project Setup
- [x] Inspect environment
- [x] Create frontend
- [x] Create backend
- [x] Configure packages
- [x] Configure .env
- [x] Configure .env.example

## Task 1 — React Component Architecture
- [ ] HomePage
- [ ] RestaurantsPage
- [ ] OrderPage
- [ ] RestaurantCard
- [ ] Props
- [ ] Open/Closed rendering
- [ ] Component structure

## Task 2 — Routing and State
- [ ] React Router
- [ ] Navigation
- [ ] / route
- [ ] /restaurants route
- [ ] Protected /order
- [ ] Lazy /admin
- [ ] Order form
- [ ] useState
- [ ] AuthContext
- [ ] ProtectedRoute

## Task 3 — Express REST API + Middleware
- [ ] Express setup
- [ ] POST /api/v1/auth/login
- [ ] GET /api/v1/restaurants
- [ ] POST /api/v1/orders
- [ ] GET /api/v1/orders
- [ ] PATCH /api/v1/orders/:id/status
- [ ] requestLogger
- [ ] authGuard
- [ ] global error handler
- [ ] HTTP status codes
- [ ] API tests

## Task 4 — REST API Consumption
- [ ] Fetch restaurants
- [ ] useEffect
- [ ] loading
- [ ] error
- [ ] API data rendering
- [ ] RestaurantCard
- [ ] client-side search

## Task 5 — MongoDB + Mongoose
- [ ] MongoDB connection
- [ ] Customer schema
- [ ] Restaurant schema
- [ ] Order schema
- [ ] validation
- [ ] enum
- [ ] references
- [ ] POST order persistence
- [ ] GET orders
- [ ] populate customer
- [ ] populate restaurant
- [ ] validation failure test
- [ ] MongoDB Compass verification

## Final Submission
- [ ] README.md
- [ ] .env.example
- [ ] Git repository structure
- [ ] screenshots
- [ ] important code snippets
- [ ] PDF report
- [ ] final Git commit
- [ ] final commit SHA