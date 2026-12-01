import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App'
import { config } from './config'

document.documentElement.classList.add('js')

// A paleta vem do config: cada cor do tema aponta para uma das quatro cores.
const { preto, pretoCartao, vermelho, branco } = config.cores
const tema = {
  grafite: preto,
  'grafite-2': pretoCartao,
  creme: preto,
  'creme-2': pretoCartao,
  tinta: branco,
  ouro: vermelho,
  'ouro-claro': vermelho,
}
for (const [nome, cor] of Object.entries(tema)) document.documentElement.style.setProperty(`--color-${nome}`, cor)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
