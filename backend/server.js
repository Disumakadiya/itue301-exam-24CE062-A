require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Order = require('./models/Order')
const requestLogger = require('./middleware/requestLogger')
const authGuard = require('./middleware/authGuard')
const errorHandler = require('./middleware/errorHandler')
const authRoutes = require('./routes/authRoutes')
const restaurantRoutes = require('./routes/restaurantRoutes')
const orderRoutes = require('./routes/orderRoutes')

const app = express()
const PORT = process.env.PORT || 4000

app.use(express.json())

app.use(requestLogger)

app.use('/api/v1/auth/login', authRoutes)
app.use('/api/v1/restaurants', restaurantRoutes)

app.use(authGuard)

app.post('/api/v1/orders', async (req, res) => {
  try {
    const order = new Order(req.body)
    const savedOrder = await order.save()
    return res.status(201).json(savedOrder)
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message })
    }
    return res.status(500).json({ error: error.message })
  }
})

app.get('/api/v1/orders', async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('customerId', 'name email')
      .populate('restaurantId', 'name cuisine')
    return res.json(orders)
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
})

app.patch('/api/v1/orders/:id/status', async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    )
    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }
    return res.json(order)
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
})

app.use(errorHandler)

mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/quickbite')
  .then(() => {
    console.log('Connected to MongoDB')
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
  })
  .catch(err => console.error('MongoDB connection error:', err))