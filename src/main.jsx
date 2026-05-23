import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Register PWA Service Worker
if ('serviceWorker' in navigator) {
  import('virtual:pwa-register').then(({ registerSW }) => {
    registerSW({
      onNeedRefresh() {
        // Could show a toast to user
        console.log('New content available, refresh to update.')
      },
      onOfflineReady() {
        console.log('App ready for offline use.')
      },
    })
  }).catch(() => {
    // PWA registration not available in dev mode
  })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
