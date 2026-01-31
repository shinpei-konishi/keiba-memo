import React, { useState } from 'react'
import './HorseModal.css'

function HorseModal({ horse, onClose, onHorseClick, onRaceClick }) {
  const [viewMode, setViewMode] = useState('history') // 'history' or 'raceDetail'

  if (!horse) return null

  const renderPastRaces = () => {
    if (!horse.pastRaces || horse.pastRaces.length === 0) {
      return <div className="no-data">過去レースデータがありません</div>
    }

    return horse.pastRaces.map((race, idx) => (
      <div key={idx} className="past-race-item">
        <div className="past-race-header">
          <div className="past-race-info">
            <span className="past-race-date">{race.date}</span>
            <span className="past-race-location">{race.racecourse}</span>
            <span className="past-race-name">{race.raceName}</span>
          </div>
          <button
            className="detail-btn"
            onClick={() => onRaceClick(race.raceId)}
          >
            詳細
          </button>
        </div>
        <div className="past-race-details">
          <div className="past-race-result">
            <span className={`finish-position pos-${race.finish}`}>
              {race.finish}着
            </span>
            <span className="race-time">{race.time}</span>
          </div>
          <div className="past-race-conditions">
            <span className="distance">{race.distance}m</span>
            <span className="track">{race.trackCondition}</span>
            <span className="weather">{race.weather}</span>
          </div>
          <div className="past-race-jockey">
            騎手: {race.jockey}
          </div>
        </div>
      </div>
    ))
  }

  const renderRaceDetail = () => {
    if (!horse.currentRaceDetail) return null

    const race = horse.currentRaceDetail

    return (
      <div className="race-detail-view">
        <div className="race-detail-header">
          <h3>{race.date} {race.racecourse} {race.raceName}</h3>
          <button className="back-btn" onClick={() => setViewMode('history')}>
            ← 戻る
          </button>
        </div>
        <div className="race-detail-info">
          <span>{race.distance}m</span>
          <span>{race.weather}</span>
          <span>{race.trackCondition}</span>
        </div>
        <div className="race-horses-list">
          <h4>出走馬</h4>
          {race.horses && race.horses.map((h, idx) => (
            <div key={idx} className="race-horse-item">
              <div className="horse-position">
                <span className={`position pos-${h.finish}`}>{h.finish}着</span>
                <span className="frame-number">{h.frame}枠{h.number}番</span>
              </div>
              <button
                className="horse-name-btn"
                onClick={() => {
                  setViewMode('history')
                  onHorseClick(h.name, race.raceId)
                }}
              >
                {h.name}
              </button>
              <div className="horse-detail-info">
                <span className="jockey">{h.jockey}</span>
                <span className="time">{h.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{horse.name}</h2>
          <button className="modal-close" onClick={onClose}>
            <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          {horse.basicInfo && (
            <div className="horse-basic-info">
              <div className="info-row">
                <span className="info-label">性齢:</span>
                <span className="info-value">{horse.basicInfo.age}</span>
              </div>
              <div className="info-row">
                <span className="info-label">毛色:</span>
                <span className="info-value">{horse.basicInfo.color}</span>
              </div>
              {horse.basicInfo.weight && (
                <div className="info-row">
                  <span className="info-label">馬体重:</span>
                  <span className="info-value">{horse.basicInfo.weight}kg</span>
                </div>
              )}
            </div>
          )}

          {viewMode === 'history' ? (
            <div className="past-races-section">
              <h3>過去レース成績</h3>
              <div className="past-races-list">
                {renderPastRaces()}
              </div>
            </div>
          ) : (
            renderRaceDetail()
          )}
        </div>
      </div>
    </div>
  )
}

export default HorseModal
