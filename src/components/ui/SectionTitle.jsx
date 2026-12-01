import Reveal from './Reveal'

export default function SectionTitle({ children, apoio, escuro = false, centro = false, className = '' }) {
  return (
    <Reveal className={`${centro ? 'text-center' : ''} ${className}`}>
      <span aria-hidden="true" className={`mb-4 block h-1.5 w-14 bg-ouro ${centro ? 'mx-auto' : ''}`} />
      <h2 className={`text-3xl font-bold leading-tight tracking-tight md:text-5xl ${escuro ? 'text-white' : 'text-tinta'}`}>
        {children}
      </h2>
      {apoio && <p className={`mt-3 ${centro ? 'mx-auto' : ''} max-w-xl text-base leading-relaxed md:text-lg ${escuro ? 'text-white/70' : 'text-tinta/70'}`}>{apoio}</p>}
    </Reveal>
  )
}
