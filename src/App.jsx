import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Upload from './pages/Upload'
import DAXBuilder from './pages/DAXBuilder'
import MQueryBuilder from './pages/MQueryBuilder'
import MeasuresLibrary from './pages/MeasuresLibrary'
import FunctionsReference from './pages/FunctionsReference'
import Tutorials from './pages/Tutorials'
import Chat from './pages/Chat'

export default function App() {
  const [analysisData, setAnalysisData] = useState(null)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="upload" element={<Upload analysisData={analysisData} setAnalysisData={setAnalysisData} />} />
          <Route path="dax" element={<DAXBuilder />} />
          <Route path="mquery" element={<MQueryBuilder />} />
          <Route path="measures" element={<MeasuresLibrary />} />
          <Route path="functions" element={<FunctionsReference />} />
          <Route path="tutorials" element={<Tutorials />} />
          <Route path="chat" element={<Chat />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
