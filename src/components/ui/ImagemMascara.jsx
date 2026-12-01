import { motion, useReducedMotion } from 'framer-motion'
import { asset } from '../../lib/asset'
import { movimento } from '../../motion'

const { duracao, zoomInicial, visivelParaIniciar } = movimento.mascara
const fechada = 'inset(0% 100% 0% 0%)'
const aberta = 'inset(0% 0% 0% 0%)'
const viewport = { once: true, amount: visivelParaIniciar }
const transicao = { duration: duracao, ease: movimento.easing }

// Revela a imagem da esquerda para a direita (clip-path), com zoom leve de volta ao normal. Roda uma vez.
export default function ImagemMascara({ src, alt, className = '', children }) {
  const reduzido = useReducedMotion()

  if (reduzido) {
    return (
      <div className={className}>
        <img src={asset(src)} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        {children}
      </div>
    )
  }

  return (
    <motion.div className={className} initial={{ clipPath: fechada }} whileInView={{ clipPath: aberta }} viewport={viewport} transition={transicao}>
      <motion.img
        src={asset(src)}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: zoomInicial }}
        whileInView={{ scale: 1 }}
        viewport={viewport}
        transition={transicao}
      />
      {children}
    </motion.div>
  )
}
