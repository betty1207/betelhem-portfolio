import { Navigate, Route, Routes } from 'react-router'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import ScrollManager from './components/ScrollManager'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path=":slug" element={<CaseStudy />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ScrollManager />
    </>
  )
}
