import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/fonts/fonts.css'
import './design-system/global.css'
import { App } from './app/App'
import { isRtl } from './utils/locale'

async function start() {
  if (isRtl) {
    // The Arabic page: set the language and direction, then write the translation over the content before drawing.
    document.documentElement.lang = 'ar'
    document.documentElement.dir = 'rtl'
    await import('./i18n/ar/index')
  }
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void start()
