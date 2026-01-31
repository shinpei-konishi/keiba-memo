const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
const raceRoutes = require('./routes/races')
const memoRoutes = require('./routes/memos')
const horseRoutes = require('./routes/horses')

app.use('/api/races', raceRoutes)
app.use('/api/memos', memoRoutes)
app.use('/api/horses', horseRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Keiba Memo API is running' })
})

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
