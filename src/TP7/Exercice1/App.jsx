import React from 'react'
import GestionArticles from './GestionArticles'
import { BrowserRouter, Routes } from 'react-router-dom'
function App() {
  return (
    <div>
        <BrowserRouter>
            <Routes>
                <Route path=""/>
            </Routes>
        </BrowserRouter>
    </div>
  )
}
export default App