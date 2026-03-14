import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { BookingProvider } from './context/BookingContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system" storageKey="hotel-theme">
      <CartProvider>
        <BookingProvider>
          <App />
        </BookingProvider>
      </CartProvider>
    </ThemeProvider>
  </StrictMode>,
)
