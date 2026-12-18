import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { DataStoreProvider } from './context/DataStore'
import App from './App'
import './App.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <DataStoreProvider>
        <App />
      </DataStoreProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
