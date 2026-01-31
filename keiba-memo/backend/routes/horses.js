const express = require('express')
const router = express.Router()
const scraper = require('../utils/scraper')
const db = require('../config/database')

// 馬の詳細情報を取得
router.get('/:horseName', async (req, res) => {
  try {
    const { horseName } = req.params
    
    // キャッシュをチェック
    const cached = await db.query(
      'SELECT data FROM horse_cache WHERE horse_name = $1 AND updated_at > NOW() - INTERVAL \'1 day\'',
      [horseName]
    )
    
    if (cached.rows.length > 0) {
      return res.json(cached.rows[0].data)
    }
    
    // キャッシュになければスクレイピング
    const horseData = await scraper.getHorseDetails(horseName)
    
    // キャッシュに保存
    await db.query(
      `INSERT INTO horse_cache (horse_name, data) 
       VALUES ($1, $2) 
       ON CONFLICT (horse_name) 
       DO UPDATE SET data = $2, updated_at = CURRENT_TIMESTAMP`,
      [horseName, JSON.stringify(horseData)]
    )
    
    res.json(horseData)
  } catch (error) {
    console.error('Error fetching horse details:', error)
    res.status(500).json({ error: 'Failed to fetch horse details' })
  }
})

module.exports = router
