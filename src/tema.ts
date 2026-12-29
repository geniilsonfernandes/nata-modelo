export type Tema = 'sistema' | 'light' | 'dark'

const CORES = { light: '#f8f7f2', dark: '#171513' }

export function lerTema(): Tema {
  try {
    const t = localStorage.getItem('tema')
    return t === 'light' || t === 'dark' ? t : 'sistema'
  } catch {
    return 'sistema'
  }
}

/** Troca as cores do app e da barra do navegador */
export function aplicarTema(tema: Tema) {
  const { classList } = document.documentElement
  classList.remove('light', 'dark')
  if (tema !== 'sistema') classList.add(tema)
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
    m.content = CORES[tema === 'sistema' ? (m.media.includes('dark') ? 'dark' : 'light') : tema]
  })
}

export function salvarTema(tema: Tema) {
  aplicarTema(tema)
  try {
    if (tema === 'sistema') localStorage.removeItem('tema')
    else localStorage.setItem('tema', tema)
  } catch {
    // sem espaço ou bloqueado: o tema vale até fechar o app
  }
}
