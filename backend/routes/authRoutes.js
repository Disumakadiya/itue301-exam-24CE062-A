const express = require('express')
const jwt = require('jsonwebtoken')
const router = express.Router()
const Customer = require('../models/Customer')

router.post('/', async (req, res) => {
  const { email, password } = req.body

  try {
    const customer = await Customer.findOne({ email })
    if (!customer) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    const token = jwt.sign(
      { id: customer._id, email: customer.email },
      process.env.JWT_SECRET || 'secretkey'
    )

    return res.status(200).json({ token, customer: { id: customer._id, name: customer.name, email: customer.email } })
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
})

module.exports = router