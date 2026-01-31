import React, { useState } from 'react'
import './MemoSection.css'

function MemoSection({ memos, onSaveMemo, onDeleteMemo }) {
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [filter, setFilter] = useState('all')
  const [formData, setFormData] = useState({
    date: '',
    racecourse: '',
    raceNumber: '',
    raceName: '',
    prediction: '',
    result: '',
    memo: ''
  })

  const racecourses = [
    '東京', '中山', '阪神', '京都', '中京', '新潟', '小倉', '札幌', '函館', '福島'
  ]

  const handleSave = () => {
    if (!formData.date || !formData.racecourse) {
      alert('日付と競馬場は必須です')
      return
    }

    onSaveMemo({
      ...formData,
      id: editingId
    })

    resetForm()
  }

  const handleEdit = (memo) => {
    setFormData(memo)
    setEditingId(memo.id)
    setIsAdding(true)
  }

  const resetForm = () => {
    setFormData({
      date: '',
      racecourse: '',
      raceNumber: '',
      raceName: '',
      prediction: '',
      result: '',
      memo: ''
    })
    setIsAdding(false)
    setEditingId(null)
  }

  const filteredMemos = memos.filter(memo => {
    if (filter === 'all') return true
    if (filter === 'withResult') return memo.result
    if (filter === 'noResult') return !memo.result
    return true
  })

  const memosByResult = {
    all: memos.length,
    withResult: memos.filter(m => m.result).length,
    noResult: memos.filter(m => !m.result).length
  }

  return (
    <div className="memo-section">
      <div className="memo-header">
        <div className="memo-title-row">
          <h2>メモ一覧</h2>
          <button
            className="btn btn-primary"
            onClick={() => setIsAdding(!isAdding)}
          >
            <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isAdding ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              )}
            </svg>
            {isAdding ? 'キャンセル' : '新規追加'}
          </button>
        </div>

        <div className="memo-filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            全て ({memosByResult.all})
          </button>
          <button
            className={`filter-btn ${filter === 'withResult' ? 'active' : ''}`}
            onClick={() => setFilter('withResult')}
          >
            結果あり ({memosByResult.withResult})
          </button>
          <button
            className={`filter-btn ${filter === 'noResult' ? 'active' : ''}`}
            onClick={() => setFilter('noResult')}
          >
            結果未入力 ({memosByResult.noResult})
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="memo-form">
          <h3>{editingId ? 'メモを編集' : '新規メモ'}</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>日付 <span className="required">*</span></label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>競馬場 <span className="required">*</span></label>
              <select
                value={formData.racecourse}
                onChange={(e) => setFormData({...formData, racecourse: e.target.value})}
              >
                <option value="">選択してください</option>
                {racecourses.map(rc => (
                  <option key={rc} value={rc}>{rc}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>レース番号</label>
              <input
                type="text"
                value={formData.raceNumber}
                onChange={(e) => setFormData({...formData, raceNumber: e.target.value})}
                placeholder="例: 11R"
              />
            </div>
            <div className="form-group">
              <label>レース名</label>
              <input
                type="text"
                value={formData.raceName}
                onChange={(e) => setFormData({...formData, raceName: e.target.value})}
                placeholder="例: 日本ダービー"
              />
            </div>
            <div className="form-group full-width">
              <label>予想</label>
              <textarea
                value={formData.prediction}
                onChange={(e) => setFormData({...formData, prediction: e.target.value})}
                placeholder="馬券の内容や予想を入力"
                rows="3"
              />
            </div>
            <div className="form-group full-width">
              <label>結果</label>
              <textarea
                value={formData.result}
                onChange={(e) => setFormData({...formData, result: e.target.value})}
                placeholder="的中/不的中、払戻金など"
                rows="2"
              />
            </div>
            <div className="form-group full-width">
              <label>メモ</label>
              <textarea
                value={formData.memo}
                onChange={(e) => setFormData({...formData, memo: e.target.value})}
                placeholder="気づいたことや反省点など"
                rows="3"
              />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-primary" onClick={handleSave}>
              <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              保存
            </button>
            <button className="btn btn-secondary" onClick={resetForm}>
              <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
              キャンセル
            </button>
          </div>
        </div>
      )}

      <div className="memo-list">
        {filteredMemos.length === 0 ? (
          <div className="empty-state">
            <svg className="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            <div className="empty-title">メモがありません</div>
            <div className="empty-text">「新規追加」ボタンから競馬のメモを記録しましょう</div>
          </div>
        ) : (
          filteredMemos.map((memo) => (
            <div key={memo.id} className="memo-card">
              <div className="memo-card-header">
                <div className="memo-card-title">
                  <svg className="calendar-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <div>
                    <div className="memo-date">{memo.date} {memo.racecourse}</div>
                    {(memo.raceNumber || memo.raceName) && (
                      <div className="memo-race-info">{memo.raceNumber} {memo.raceName}</div>
                    )}
                  </div>
                </div>
                <div className="memo-actions">
                  <button className="btn-icon btn-edit" onClick={() => handleEdit(memo)}>
                    <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button className="btn-icon btn-delete" onClick={() => onDeleteMemo(memo.id)}>
                    <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>

              {memo.prediction && (
                <div className="memo-section-content">
                  <div className="memo-section-title">予想:</div>
                  <div className="memo-content memo-prediction">{memo.prediction}</div>
                </div>
              )}

              {memo.result && (
                <div className="memo-section-content">
                  <div className="memo-section-title">結果:</div>
                  <div className="memo-content memo-result">{memo.result}</div>
                </div>
              )}

              {memo.memo && (
                <div className="memo-section-content">
                  <div className="memo-section-title">メモ:</div>
                  <div className="memo-content memo-note">{memo.memo}</div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default MemoSection
