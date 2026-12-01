import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { config, formatarPreco, linkWhatsappExperimental } from '../../config'
import { useMovimento } from '../../hooks/useIntensidade'
import { movimento } from '../../motion'
import { useAgora } from '../../hooks/useAgora'
import { statusAbertura } from '../../lib/horario'
import { aoClicarRota } from '../../lib/rota'
import { asset } from '../../lib/asset'
import Button from '../ui/Button'
import IconeWhatsApp from '../ui/IconeWhatsApp'

export default function Hero() {
  const secao = useRef(null)
  const { k, celular } = useMovimento() // k: 0 (reduzir movimento), 0.5 (celular) ou 1
  const { velocidadeFundo, excessoFundo, faixa } = movimento.parallax
  const { scrollYProgress } = useScroll({ target: secao, offset: ['start start', 'end start'] })
  // Foto: acompanha o scroll a 0,3x até ter andado o excesso de 15% (em % da própria altura); depois para, sem mostrar vazio.
  const fundoMax = (excessoFundo / (1 + excessoFundo)) * 100 * k
  const yFundo = useTransform(scrollYProgress, [0, excessoFundo / velocidadeFundo], ['0%', `${fundoMax}%`])
  // Faixa vermelha: alta no topo (escala 1) e baixando até o tamanho final ao rolar. Só transform (scaleY).
  const tipo = celular ? 'celular' : 'desktop'
  const escalaFinal = faixa.alturaFinal[tipo] / faixa.alturaInicial[tipo]
  const escalaFaixa = useTransform(scrollYProgress, [0, faixa.fimDoScroll], [k === 0 ? escalaFinal : 1, escalaFinal])
  const t = config.textos.hero
  const agora = useAgora()
  const status = statusAbertura(agora)
  const menorPreco = config.mostrarPreco && config.planos.length ? Math.min(...config.planos.map((p) => p.preco)) : null

  return (
    <section ref={secao} className="relative isolate overflow-hidden bg-creme px-5 pb-14 pt-28 md:pb-20 md:pt-36">
      {/* Camada 1: foto de fundo, 15% mais alta que o início para nunca aparecer vazio ao mover. */}
      {config.fotoHero?.src && (
        <motion.div aria-hidden="true" style={{ y: yFundo }} className="absolute inset-x-0 -top-[15%] z-0 h-[115%]">
          <img src={asset(config.fotoHero.src)} alt={config.fotoHero.alt} fetchpriority="high" className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-grafite/80" />
        </motion.div>
      )}
      {/* Camada 2: faixa diagonal vermelha, emendada com a faixa de horários logo abaixo. */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: escalaFaixa, originY: 1, clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-ouro"
      />
      {/* Camada 3: texto e botões, sem movimento extra. */}
      <div className="relative z-20 mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-16">
        <div>
          <p className="entra text-sm font-semibold text-tinta/70">
            {config.nome}, {config.cidade}
          </p>
          <h1 style={{ "--d": "80ms" }} className="entra mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{t.titulo}</h1>
          <p style={{ "--d": "160ms" }} className="entra mt-6 max-w-xl text-lg leading-relaxed text-tinta/75">{t.apoio}</p>
          <div style={{ "--d": "240ms" }} className="entra mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={linkWhatsappExperimental} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <IconeWhatsApp className="size-5" /> {t.botaoPrincipal}
            </Button>
            {config.linkAulaExperimental && (
              <Button href={config.linkAulaExperimental} variante="contornoClaro" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                {t.botaoAulaExperimental}
              </Button>
            )}
            {config.planos.length > 0 && (
              <Button href="#/planos" variante="contornoClaro" onClick={aoClicarRota('planos')} className="w-full sm:w-auto">
                {t.botaoSecundario}
              </Button>
            )}
          </div>
        </div>

        <aside aria-label={t.painelTitulo} style={{ "--d": "320ms" }} className="entra rounded-lg border border-white/10 bg-grafite-2 p-6 text-white md:p-8">
          <div className="faixa-diag -mx-6 -mt-6 mb-6 rounded-t-lg md:-mx-8 md:-mt-8" aria-hidden="true" />
          <dl className="grid gap-5">
            {status && (
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-white/50">Funcionamento</dt>
                <dd className="mt-1.5 flex items-center gap-2.5 text-lg font-semibold" aria-live="polite">
                  <span
                    aria-hidden="true"
                    className={`size-2.5 shrink-0 rounded-full ${status.aberto ? 'ponto-vivo bg-ouro' : 'bg-white/40'}`}
                  />
                  {status.texto}
                </dd>
              </div>
            )}
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-white/50">Endereço</dt>
              <dd className="mt-1.5 text-base leading-relaxed text-white/90">{config.enderecoCurto}</dd>
            </div>
            {menorPreco !== null && (
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-white/50">Planos</dt>
                <dd className="mt-1.5 text-lg font-semibold">
                  <span className="text-white/70">{t.precoPrefixo}</span>{' '}
                  <span className="font-display text-2xl font-bold text-white">{formatarPreco(menorPreco)}</span>
                </dd>
              </div>
            )}
          </dl>
        </aside>
      </div>
    </section>
  )
}
