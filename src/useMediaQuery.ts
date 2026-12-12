import { useEffect, useState } from 'react'

/**
 * Acompanha uma media query (ex.: "(min-width: 1024px)").
 *
 * Usada para entregar a versão mais leve de uma animação no celular: animar `height` ou `layout`
 * força o navegador a recalcular a página inteira a cada quadro, o que o desktop aguenta e o
 * celular não.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches,
  )

  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}
