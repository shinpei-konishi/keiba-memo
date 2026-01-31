import React from 'react'
import './RaceInfoSection.css'

function RaceInfoSection({ raceData, loading, onFetchRaces, onHorseClick }) {
  const renderRaceDay = (dayData) => {
    if (!dayData || !dayData.racecourses) return null

    return dayData.racecourses.map((racecourse, idx) => (
      <div key={idx} className="racecourse-card">
        <div className="racecourse-header">
          <span className="racecourse-name">{racecourse.name}</span>
          <span className="race-count">{racecourse.races?.length || 0}レース</span>
        </div>
        
        {racecourse.races && racecourse.races.slice(0, 3).map((race, raceIdx) => (
          <div key={raceIdx} className="race-item">
            <div className="race-header">
              <div className="race-title">
                <span className="race-number">{race.number}</span>
                {race.grade && (
                  <span className={`race-grade grade-${race.grade.toLowerCase()}`}>
                    {race.grade}
                  </span>
                )}
                <span className="race-name">{race.name}</span>
              </div>
              <span className="race-time">{race.time}</span>
            </div>
            
            {race.weather && (
              <div className="race-info">
                <span className="weather">天気: {race.weather}</span>
                <span className="track-condition">馬場: {race.trackCondition}</span>
              </div>
            )}
            
            {race.horses && race.horses.length > 0 && (
              <div className="horse-list">
                <strong>出走馬:</strong>
                <div className="horses">
                  {race.horses.slice(0, 6).map((horse, horseIdx) => (
                    <button
                      key={horseIdx}
                      className="horse-button"
                      onClick={() => onHorseClick(horse.name, race.id)}
                    >
                      {horse.frame}枠{horse.number}番 {horse.name}
                    </button>
                  ))}
                  {race.horses.length > 6 && (
                    <span className="more-horses">他{race.horses.length - 6}頭</span>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
        
        {racecourse.races && racecourse.races.length > 3 && (
          <div className="more-races">
            他{racecourse.races.length - 3}レース
          </div>
        )}
      </div>
    ))
  }

  return (
    <div className="race-info-section">
      <div className="section-header">
        <h2>今週のレース情報</h2>
        <button className="btn btn-primary" onClick={onFetchRaces} disabled={loading}>
          <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          {loading ? '読込中...' : '更新'}
        </button>
      </div>

      <div className="race-content">
        {loading ? (
          <div className="loading-message">レース情報を取得中...</div>
        ) : !raceData ? (
          <div className="empty-message">「更新」ボタンを押してレース情報を取得してください</div>
        ) : (
          <div className="race-days">
            {raceData.saturday && (
              <div className={`race-day-card ${raceData.saturday.isToday ? 'today' : ''}`}>
                <div className="day-header">
                  <span className="day-name">土曜日</span>
                  <span className="day-date">{raceData.saturday.date}</span>
                </div>
                <div className="racecourses">
                  {renderRaceDay(raceData.saturday)}
                </div>
              </div>
            )}
            
            {raceData.sunday && (
              <div className={`race-day-card ${raceData.sunday.isToday ? 'today' : ''}`}>
                <div className="day-header">
                  <span className="day-name">日曜日</span>
                  <span className="day-date">{raceData.sunday.date}</span>
                </div>
                <div className="racecourses">
                  {renderRaceDay(raceData.sunday)}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default RaceInfoSection
