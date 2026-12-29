import { useEffect, useSyncExternalStore } from 'react'
import { telas } from './telas'

const NOME = 'Meu app'

// o endereço guarda a tela aberta, então o botão Voltar funciona
const ouvir = (cb: () => void) => {
  addEventListener('hashchange', cb)
  return () => removeEventListener('hashchange', cb)
}

export function App() {
  const id = useSyncExternalStore(ouvir, () => location.hash.replace('#/', ''))
  const atual = telas.find((t) => t.id === id) ?? telas[0]
  const Conteudo = atual.componente

  useEffect(() => {
    document.title = `${atual.nome} · ${NOME}`
    scrollTo(0, 0)
  }, [atual])

  return (
    <div className="app">
      <header className="menu">
        <a className="marca" href={`#/${telas[0].id}`}>
          <img src="/favicon.svg" alt="" width={36} height={36} />
          {NOME}
        </a>
        <nav aria-label="Principal">
          {telas.map(({ id, nome, icone: Icone }) => (
            <a key={id} href={`#/${id}`} aria-current={id === atual.id ? 'page' : undefined}>
              <Icone size={20} aria-hidden />
              <span>{nome}</span>
            </a>
          ))}
        </nav>
      </header>
      <main>
        <Conteudo />
      </main>
    </div>
  )
}
