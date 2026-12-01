import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { movimento } from '../motion'

// k: 0 com "reduzir movimento", fator de celular abaixo da largura configurada, 1 no resto.
export function useMovimento() {
  const reduzido = useReducedMotion()
  const consulta = `(max-width: ${movimento.parallax.larguraCelular - 1}px)`
  const [celular, setCelular] = useState(() => window.matchMedia(consulta).matches)

  useEffect(() => {
    const mq = window.matchMedia(consulta)
    const f = () => setCelular(mq.matches)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [consulta])

  const k = reduzido ? 0 : celular ? movimento.parallax.fatorCelular : 1
  return { k, celular }
}
