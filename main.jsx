import React from 'react'
import ReactDOM from 'react-dom/client'
// CHANGE 1: Import directly from the neighboring file
import Dashboard from './DashboardBundle.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* CHANGE 2: Render Dashboard instead of App */}
    <Dashboard /> 
  </React.StrictMode>,
)