const express = require('express')
const router = express.Router()
const Restaurant = require('../models/Restaurant')

router.get('/', async (req, res) => {
  try {
    const restaurants = await Restaurant.find({})
    return res.json(restaurants)
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
})

module.exports = router