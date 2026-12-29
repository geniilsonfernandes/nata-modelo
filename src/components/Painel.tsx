import { useSyncExternalStore, type ComponentProps } from 'react'
import { Gaveta } from './nata/gaveta'
import { Modal } from './nata/modal'

const consulta = '(min-width: 900px)' // o mesmo valor do menu, em index.css

const ouvir = (cb: () => void) => {
  const mq = matchMedia(consulta)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

/** Janela no computador, gaveta no celular. Ponha os botões em <Rodape> */
export function Painel(props: ComponentProps<typeof Modal>) {
  const largo = useSyncExternalStore(ouvir, () => matchMedia(consulta).matches)
  return largo ? <Modal {...props} /> : <Gaveta {...props} />
}

export function Rodape(props: ComponentProps<'div'>) {
  const largo = useSyncExternalStore(ouvir, () => matchMedia(consulta).matches)
  return <div className={largo ? 'actions' : 'sheet-foot'} {...props} />
}
