import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { movimento } from '../../motion'
import Logo from './Logo'

const { duracaoCortina, fadeReduzido, alturaLogo } = movimento.pagina
const ease = movimento.easing
const fechada = 'inset(0% 100% 0% 0%)'
const cobrindo = 'inset(0% 0% 0% 0%)'
const saindo = 'inset(0% 0% 0% 100%)'

// Envolve o conteúdo de uma página. Quando "pagina" muda, uma cortina vermelha com a logo cobre a tela
// da esquerda para a direita, o conteúdo troca por baixo e a cortina sai pela direita.
// Na primeira carga não roda. Com "reduzir movimento", vira um fade curto. Ao trocar, rola para o topo.
export default function PageTransition({ pagina, children }) {
  const reduzido = useReducedMotion()
  const anterior = useRef(pagina)
  const [cortina, setCortina] = useState(0)

  useEffect(() => {
    if (anterior.current === pagina) return
    anterior.current = pagina
    if (!reduzido) setCortina((c) => c + 1)
  }, [pagina, reduzido])

  const metade = reduzido ? fadeReduzido : duracaoCortina / 2
  const opacidadeEscondida = reduzido ? 0 : 0.999 // sem reduzir: o conteúdo só espera a cortina cobrir

  return (
    <>
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
        <motion.div
          key={pagina}
          initial={{ opacity: opacidadeEscondida }}
          animate={{ opacity: 1 }}
          exit={{ opacity: opacidadeEscondida }}
          transition={{ duration: metade, ease }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {cortina > 0 && (
        <motion.div
          key={cortina}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-ouro"
          initial={{ clipPath: fechada }}
          animate={{ clipPath: [fechada, cobrindo, saindo] }}
          transition={{ duration: duracaoCortina, times: [0, 0.5, 1], ease }}
          onAnimationComplete={() => setCortina(0)}
        >
          <Logo altura={alturaLogo} />
        </motion.div>
      )}
    </>
  )
}
