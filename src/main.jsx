import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { TracePilotProvider } from '@swapnil454/tracepilot/react';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TracePilotProvider token="6b1aa93aed7bb92dd5e970f9" serviceName="password-generator" ingestorUrl="https://ingestor.deployai.in/v1/traces" rumUrl="https://ingestor.deployai.in/v1/rum" enableSessionReplay>
      <App />
    </TracePilotProvider>
  </React.StrictMode>,
)