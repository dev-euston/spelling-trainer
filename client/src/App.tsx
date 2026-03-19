import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import WordListEditor from './pages/WordListEditor'
import Session from './pages/Session'
import Report from './pages/Report'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/list/new" element={<WordListEditor />} />
        <Route path="/list/:id/edit" element={<WordListEditor />} />
        <Route path="/session/:id" element={<Session />} />
        <Route path="/report/:sessionId" element={<Report />} />
      </Routes>
    </BrowserRouter>
  )
}
