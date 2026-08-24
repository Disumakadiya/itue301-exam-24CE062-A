const errorHandler = (err, req, res, next) => {
  console.error('ERROR:', err.message)

  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: err.message })
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Malformed ID' })
  }

  res.status(500).json({ error: 'Internal Server Error' })
}

module.exports = errorHandler