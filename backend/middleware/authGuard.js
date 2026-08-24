const jwt = require('jsonwebtoken')

const authGuard = (req, res, next) => {
  const publicPaths = ['/api/v1/auth/login', '/api/v1/restaurants']
  if (publicPaths.includes(req.path)) {
    return next()
  }

  const authorization = req.headers.authorization
  if (!authorization || !authorization.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid token' })
  }

  const token = authorization.split(' ')[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey')
    req.user = decoded
    next()
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' })
  }
}

module.exports = authGuard