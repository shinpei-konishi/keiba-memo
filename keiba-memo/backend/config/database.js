const { Pool } = require('pg')

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
})

// Initialize database tables
const initDb = async () => {
  try {
    // Memos table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS memos (
        id SERIAL PRIMARY KEY,
        date DATE NOT NULL,
        racecourse VARCHAR(50) NOT NULL,
        race_number VARCHAR(10),
        race_name VARCHAR(200),
        prediction TEXT,
        result TEXT,
        memo TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Horse cache table (for faster loading)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS horse_cache (
        id SERIAL PRIMARY KEY,
        horse_name VARCHAR(200) NOT NULL UNIQUE,
        data JSONB NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Race cache table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS race_cache (
        id SERIAL PRIMARY KEY,
        race_id VARCHAR(200) NOT NULL UNIQUE,
        data JSONB NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    console.log('Database initialized successfully')
  } catch (error) {
    console.error('Error initializing database:', error)
  }
}

initDb()

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool
}
