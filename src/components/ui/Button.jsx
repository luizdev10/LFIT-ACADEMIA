const estilos = {
  ouro: 'bg-ouro text-white hover-capaz:hover:brightness-110',
  escuro: 'bg-grafite text-white hover-capaz:hover:brightness-125',
  contornoClaro: 'border-2 border-ouro bg-grafite text-white hover-capaz:hover:bg-ouro',
  contornoEscuro: 'border-2 border-ouro text-white hover-capaz:hover:bg-ouro',
}

export default function Button({ href, variante = 'ouro', pequeno = false, className = '', children, ...rest }) {
  return (
    <a
      href={href}
      className={`btn inline-flex min-h-11 items-center justify-center gap-2 rounded-lg font-semibold ${
        pequeno ? 'px-4 py-2 text-sm' : 'px-6 py-3.5 text-base'
      } ${estilos[variante]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}
