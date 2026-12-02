import { config } from '../../config'
import { textoDaFaixa } from '../../lib/horario'
import Button from '../ui/Button'
import ImagemMascara from '../ui/ImagemMascara'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'

// Localização e foto do salão juntas: a foto é o fundo de um cartão grande, com o endereço
// e os horários por cima. Sem foto em config.fotos, o cartão fica só preto.
export default function Localizacao() {
  const t = config.textos.localizacao
  const foto = config.fotos.find((f) => f.src)

  return (
    <section id="localizacao" className="divisor-diag relative overflow-x-clip bg-grafite-2 px-5 py-16 text-white md:py-24">
      <div className="relative mx-auto max-w-6xl">
        <div className="absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-grafite">
          {foto && (
            <>
              <ImagemMascara src={foto.src} alt={foto.alt} className="absolute inset-0" />
              {/* Escurece da esquerda (texto) para a direita (foto aparece) e de baixo para cima. */}
              <div className="absolute inset-0 bg-gradient-to-r from-grafite via-grafite/85 to-grafite/30" aria-hidden="true" />
              <div className="absolute inset-0 bg-gradient-to-t from-grafite/80 via-transparent to-transparent" aria-hidden="true" />
            </>
          )}
        </div>

        <div className="relative grid gap-10 p-6 sm:p-10 md:grid-cols-2 md:items-center md:gap-12 md:p-14 md:min-h-[34rem]">
          <Reveal className="md:self-center">
            <SectionTitle escuro>{t.titulo}</SectionTitle>
            <address className="mt-6 text-xl font-medium not-italic leading-snug text-white/90 md:text-2xl">{config.endereco}</address>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={config.mapsLink} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                {t.botao}
              </Button>
              {config.instagram && (
                <Button href={config.instagramLink} variante="contornoEscuro" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  @{config.instagram}
                </Button>
              )}
            </div>
          </Reveal>

          {config.horarios.length > 0 && (
            <Reveal delay={120} className="md:self-center md:justify-self-center md:w-full md:max-w-md">
              <div className="rounded-xl shadow-2xl shadow-black/60 border border-white/15 bg-grafite/10 p-5 backdrop-blur-sm md:p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-white">{t.horarios}</h3>
                <ul className="mt-3 divide-y divide-white/10">
                  {config.horarios.map((h) => (
                    <li key={h.rotulo} className="flex items-center justify-between gap-4 py-3">
                      <span className="text-white/80">{h.rotulo}</span>
                      <span className="font-display font-semibold">{textoDaFaixa(h)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
