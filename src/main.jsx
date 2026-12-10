import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { TracePilotProvider } from '@swapnil454/tracepilot/react';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TracePilotProvider token="6b1aa93aed7bb92dd5e970f9" serviceName="password-generator" ingestorUrl="https://deployraai-56i8.onrender.com/v1/traces" rumUrl="https://deployraai-56i8.onrender.com/v1/rum" enableSessionReplay>
      <App />
    </TracePilotProvider>
  </React.StrictMode>,
)