import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import whiskeyTheme from './theme/whiskeyTheme'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={whiskeyTheme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
)
