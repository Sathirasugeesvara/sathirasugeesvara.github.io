import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { SeasonalProvider } from './seasonal/SeasonalProvider'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SeasonalProvider>
      <App />
    </SeasonalProvider>
  </React.StrictMode>,
)
