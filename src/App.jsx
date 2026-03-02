import { Routes, Route } from 'react-router-dom'
import './App.css'
import Layout from './Layout'
import Home from './pages/Home'
import PriceChecker from './pages/PriceChecker'
import ApiPractice from './pages/APIPractice'
import { useState } from 'react'

function App() {
  // lift posts-related state here so it survives route changes
  const [posts, setPosts] = useState([]);
  const [nextId, setNextId] = useState(1);

  return (
    <Routes>
      <Route path="/" element={<Layout />}>          {/* layout wraps all pages */}
        <Route index element={<Home />} />
        <Route path="pricechecker" element={<PriceChecker />} />
        <Route
          path="apipractice"
          element={
            <ApiPractice
              posts={posts}
              setPosts={setPosts}
              nextId={nextId}
              setNextId={setNextId}
            />
          }
        />
      </Route>
    </Routes>
  )
}

export default App
