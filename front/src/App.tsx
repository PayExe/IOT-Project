import { Route, Routes, useLocation } from "react-router-dom"
import { AnimatePresence, motion } from "motion/react"
import './App.css'
import HomePage from './view/HomePage.tsx'
import NotFoundPage from './view/NotFoundPage.tsx'

function App() {
  const location = useLocation()
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage/>} />
              <Route path="*" element={<NotFoundPage/>} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

export default App