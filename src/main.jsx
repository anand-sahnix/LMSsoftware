import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'

/*
 * Provider order (outer → inner):
 *   ThemeProvider  – controls dark/light class on <html>; must be outermost
 *                    so AuthPage (rendered before login) can also use useTheme()
 *   AuthProvider   – manages user session; reads localStorage on mount
 *   App            – the actual application shell
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>,
)
