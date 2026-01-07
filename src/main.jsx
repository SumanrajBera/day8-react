import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AllPeople from './context/AllPeople.jsx'
import { BrowserRouter } from "react-router-dom"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AllPeople>
        <App />
      </AllPeople>
    </BrowserRouter>
  </StrictMode>,
)
