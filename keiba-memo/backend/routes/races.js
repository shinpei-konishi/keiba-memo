const express = require('express')
const router = express.Router()
const scraper = require('../utils/scraper')
const db = require('../config/database')

// 今週のレース情報を取得
router.get('/current-week', async (req, res) => {
  try {
    const raceData = await scraper.getCurrentWeekRaces()
    res.json(raceData)
  } catch (error) {
    console.error('Error fetching current week races:', error)
    res.status(500).json({ error: 'Failed to fetch race data' })
  }
})

// レース詳細を取得
router.get('/:raceId', async (req, res) => {
  try {
    const { raceId } = req.params
    
    // キャッシュをチェック
    const cached = await db.query(
      'SELECT data FROM race_cache WHERE race_id = $1 AND updated_at > NOW() - INTERVAL \'1 day\'',
      [raceId]
    )
    
    if (cached.rows.length > 0) {
      return res.json(cached.rows[0].data)
    }
    
    // キャッシュになければスクレイピング
    const raceData = await scraper.getRaceDetails(raceId)
    
    // キャッシュに保存
    await db.query(
      `INSERT INTO race_cache (race_id, data) 
       VALUES ($1, $2) 
       ON CONFLICT (race_id) 
       DO UPDATE SET data = $2, updated_at = CURRENT_TIMESTAMP`,
      [raceId, JSON.stringify(raceData)]
    )
    
    res.json(raceData)
  } catch (error) {
    console.error('Error fetching race details:', error)
    res.status(500).json({ error: 'Failed to fetch race details' })
  }
})

module.exports = router
