const express = require('express')
const router = express.Router()
const db = require('../config/database')

// 全メモを取得
router.get('/', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM memos ORDER BY date DESC, created_at DESC'
    )
    
    const memos = result.rows.map(row => ({
      id: row.id,
      date: row.date.toISOString().split('T')[0],
      racecourse: row.racecourse,
      raceNumber: row.race_number,
      raceName: row.race_name,
      prediction: row.prediction,
      result: row.result,
      memo: row.memo,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    }))
    
    res.json(memos)
  } catch (error) {
    console.error('Error fetching memos:', error)
    res.status(500).json({ error: 'Failed to fetch memos' })
  }
})

// メモを作成
router.post('/', async (req, res) => {
  try {
    const { date, racecourse, raceNumber, raceName, prediction, result, memo } = req.body
    
    if (!date || !racecourse) {
      return res.status(400).json({ error: 'Date and racecourse are required' })
    }
    
    const result_query = await db.query(
      `INSERT INTO memos (date, racecourse, race_number, race_name, prediction, result, memo) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       RETURNING *`,
      [date, racecourse, raceNumber, raceName, prediction, result, memo]
    )
    
    const newMemo = {
      id: result_query.rows[0].id,
      date: result_query.rows[0].date.toISOString().split('T')[0],
      racecourse: result_query.rows[0].racecourse,
      raceNumber: result_query.rows[0].race_number,
      raceName: result_query.rows[0].race_name,
      prediction: result_query.rows[0].prediction,
      result: result_query.rows[0].result,
      memo: result_query.rows[0].memo
    }
    
    res.status(201).json(newMemo)
  } catch (error) {
    console.error('Error creating memo:', error)
    res.status(500).json({ error: 'Failed to create memo' })
  }
})

// メモを更新
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { date, racecourse, raceNumber, raceName, prediction, result, memo } = req.body
    
    if (!date || !racecourse) {
      return res.status(400).json({ error: 'Date and racecourse are required' })
    }
    
    const result_query = await db.query(
      `UPDATE memos 
       SET date = $1, racecourse = $2, race_number = $3, race_name = $4, 
           prediction = $5, result = $6, memo = $7, updated_at = CURRENT_TIMESTAMP
       WHERE id = $8
       RETURNING *`,
      [date, racecourse, raceNumber, raceName, prediction, result, memo, id]
    )
    
    if (result_query.rows.length === 0) {
      return res.status(404).json({ error: 'Memo not found' })
    }
    
    const updatedMemo = {
      id: result_query.rows[0].id,
      date: result_query.rows[0].date.toISOString().split('T')[0],
      racecourse: result_query.rows[0].racecourse,
      raceNumber: result_query.rows[0].race_number,
      raceName: result_query.rows[0].race_name,
      prediction: result_query.rows[0].prediction,
      result: result_query.rows[0].result,
      memo: result_query.rows[0].memo
    }
    
    res.json(updatedMemo)
  } catch (error) {
    console.error('Error updating memo:', error)
    res.status(500).json({ error: 'Failed to update memo' })
  }
})

// メモを削除
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params
    
    const result = await db.query(
      'DELETE FROM memos WHERE id = $1 RETURNING *',
      [id]
    )
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Memo not found' })
    }
    
    res.json({ message: 'Memo deleted successfully' })
  } catch (error) {
    console.error('Error deleting memo:', error)
    res.status(500).json({ error: 'Failed to delete memo' })
  }
})

module.exports = router
