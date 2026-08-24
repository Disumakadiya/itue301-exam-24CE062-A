const mongoose = require('mongoose')

const MONGODB_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/quickbite'

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err))

const connection = mongoose.connection

connection.once('open', () => console.log('Database ready'))

module.exports = connection