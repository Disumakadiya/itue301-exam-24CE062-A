const express = require('express')
const router = express.Router()
const Order = require('../models/Order')

router.post('/', async (req, res) => {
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

router.get('/', async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('customerId', 'name email')
      .populate('restaurantId', 'name cuisine')
    return res.json(orders)
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
})

router.patch('/:id/status', async (req, res) => {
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

module.exports = router