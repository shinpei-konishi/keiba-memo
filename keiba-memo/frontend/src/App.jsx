import React, { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import RaceInfoSection from './components/RaceInfoSection'
import MemoSection from './components/MemoSection'
import HorseModal from './components/HorseModal'

function App() {
  const [raceData, setRaceData] = useState(null)
  const [memos, setMemos] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedHorse, setSelectedHorse] = useState(null)
  const [modalHistory, setModalHistory] = useState([])

  // APIのベースURL（環境に応じて変更）
  const API_BASE = import.meta.env.VITE_API_URL || '/api'

  // レース情報を取得
  const fetchRaceInfo = async () => {
    setLoading(true)
    try {
      const response = await axios.get(`${API_BASE}/races/current-week`)
      setRaceData(response.data)
    } catch (error) {
      console.error('レース情報の取得に失敗:', error)
      alert('レース情報の取得に失敗しました')
    } finally {
      setLoading(false)
    }
  }

  // メモを取得
  const fetchMemos = async () => {
    try {
      const response = await axios.get(`${API_BASE}/memos`)
      setMemos(response.data)
    } catch (error) {
      console.error('メモの取得に失敗:', error)
    }
  }

  // メモを保存
  const saveMemo = async (memoData) => {
    try {
      if (memoData.id) {
        await axios.put(`${API_BASE}/memos/${memoData.id}`, memoData)
      } else {
        await axios.post(`${API_BASE}/memos`, memoData)
      }
      fetchMemos()
    } catch (error) {
      console.error('メモの保存に失敗:', error)
      alert('メモの保存に失敗しました')
    }
  }

  // メモを削除
  const deleteMemo = async (id) => {
    if (!confirm('このメモを削除しますか？')) return
    try {
      await axios.delete(`${API_BASE}/memos/${id}`)
      fetchMemos()
    } catch (error) {
      console.error('メモの削除に失敗:', error)
      alert('メモの削除に失敗しました')
    }
  }

  // 馬の詳細情報を取得してモーダル表示
  const showHorseDetail = async (horseName, raceId) => {
    try {
      const response = await axios.get(`${API_BASE}/horses/${encodeURIComponent(horseName)}`)
      setSelectedHorse(response.data)
      setModalHistory([...modalHistory, { horseName, raceId }])
    } catch (error) {
      console.error('馬の情報取得に失敗:', error)
      alert('馬の情報を取得できませんでした')
    }
  }

  // 過去レースの詳細を表示
  const showPastRaceDetail = async (raceId) => {
    try {
      const response = await axios.get(`${API_BASE}/races/${raceId}`)
      // 過去レースの全出走馬を表示する処理
      // ここでモーダルを更新
      setSelectedHorse({
        ...selectedHorse,
        currentRaceDetail: response.data
      })
    } catch (error) {
      console.error('レース詳細の取得に失敗:', error)
    }
  }

  // モーダルを閉じる
  const closeModal = () => {
    setSelectedHorse(null)
    setModalHistory([])
  }

  // 初期データ読み込み
  useEffect(() => {
    fetchMemos()
  }, [])

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <div className="header-content">
            <div className="header-title">
              <svg className="trophy-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              <h1>競馬メモ</h1>
            </div>
          </div>
        </header>

        <RaceInfoSection 
          raceData={raceData}
          loading={loading}
          onFetchRaces={fetchRaceInfo}
          onHorseClick={showHorseDetail}
        />

        <MemoSection 
          memos={memos}
          onSaveMemo={saveMemo}
          onDeleteMemo={deleteMemo}
        />

        {selectedHorse && (
          <HorseModal
            horse={selectedHorse}
            onClose={closeModal}
            onHorseClick={showHorseDetail}
            onRaceClick={showPastRaceDetail}
          />
        )}
      </div>
    </div>
  )
}

export default App
