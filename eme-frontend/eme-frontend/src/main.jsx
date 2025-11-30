import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

ReactDom.createRoot(document.getElementById('root')).render(
  <ReactDom.StrictMode>
    <App />
  </ReactDom.StrictMode>,
)
