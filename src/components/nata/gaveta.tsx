'use client'

import { X } from 'lucide-react'
import { createContext, useContext, useEffect, useState, type CSSProperties, type FocusEvent, type ReactNode } from 'react'
import { Drawer } from 'vaul'
import { Discard, IconButton, useReturnFocus } from './ui'

interface Props {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  /** bottom é a do celular; right e left servem para detalhes e filtros no computador */
  side?: 'bottom' | 'right' | 'left'
  /** solta das bordas da tela, para conteúdo curto */
  floating?: boolean
  /** há algo digitado e não salvo: pergunta antes de fechar */
  dirty?: boolean
  /**
   * Ponha os botões num <div className="sheet-foot"> no fim. Recebe dismiss, para o Cancelar também perguntar.
   * Uma <Gaveta> aqui dentro abre empilhada sobre esta.
   */
  children: ReactNode | ((dismiss: () => void) => ReactNode)
}

/** Parte da tela acima do teclado. inset = quanto o teclado cobre embaixo */
export function useVisibleArea(active: boolean) {
  const [area, setArea] = useState(() => ({ height: typeof window === 'undefined' ? 0 : window.innerHeight, inset: 0 }))
  useEffect(() => {
    const vv = window.visualViewport
    if (!active || !vv) return
    const update = () => setArea({ height: vv.height, inset: Math.max(0, window.innerHeight - vv.height - vv.offsetTop) })
    update()
    vv.addEventListener('resize', update)
    vv.addEventListener('scroll', update)
    return () => {
      vv.removeEventListener('resize', update)
      vv.removeEventListener('scroll', update)
    }
  }, [active])
  return area
}

/** Centraliza o campo em foco. Repete depois que o teclado termina de abrir */
export const showField = (e: FocusEvent<HTMLElement>) => {
  const el = e.target
  const text = el instanceof HTMLTextAreaElement || (el instanceof HTMLInputElement && !['checkbox', 'radio', 'range'].includes(el.type))
  if (!text) return
  const center = () => document.activeElement === el && el.scrollIntoView({ block: 'center' })
  setTimeout(center, 50)
  setTimeout(center, 400)
}

/** Espaço embaixo do conteúdo; com o teclado aberto, a área segura fica atrás dele */
export const foot = (inset: number) => (inset > 0 ? '16px' : 'max(24px, env(safe-area-inset-bottom))')

/** Avisa a gaveta de baixo que outra abriu por cima. null = não está dentro de outra */
const Below = createContext<((covered: boolean) => void) | null>(null)

export function Gaveta({ open, onClose, title, description, side = 'bottom', floating = false, dirty = false, children }: Props) {
  const { height, inset } = useVisibleArea(open)
  const returnFocus = useReturnFocus(open)
  const [asking, setAsking] = useState(false)
  if (asking && !(open && dirty)) setAsking(false)

  // empilhada: a de baixo recua enquanto a de cima está aberta
  const cover = useContext(Below)
  const [covered, setCovered] = useState<boolean>()
  useEffect(() => {
    if (!open || !cover) return
    cover(true)
    return () => cover(false)
  }, [open, cover])
  useEffect(() => {
    if (covered !== false) return
    const t = setTimeout(() => setCovered(undefined), 500) // terminou de voltar: devolve o arrasto ao Vaul
    return () => clearTimeout(t)
  }, [covered])

  const dismiss = () => (dirty ? setAsking(true) : onClose())
  // com algo digitado o Vaul não fecha sozinho; tocar fora e Esc passam a perguntar
  const ask = (e: Event) => {
    if (!dirty) return
    e.preventDefault()
    setAsking(true)
  }
  const style = { '--keyboard': `${inset}px`, '--foot': floating ? '20px' : foot(inset), ...(side === 'bottom' && { maxHeight: Math.round(height * 0.92) }) } as CSSProperties
  return (
    <Drawer.Root open={open} onOpenChange={(o) => !o && onClose()} direction={side} nested={!!cover} dismissible={!dirty} repositionInputs={false}>
      <Drawer.Portal>
        <Drawer.Overlay className={cover ? 'overlay overlay-nested' : 'overlay'} />
        <Drawer.Content
          className={`sheet sheet-${side}${floating ? ' sheet-floating' : ''}`}
          data-covered={covered}
          onPointerDownOutside={ask}
          onEscapeKeyDown={ask}
          onCloseAutoFocus={returnFocus}
          style={style}
        >
          {side === 'bottom' && <div className="sheet-handle" />}
          <div className="sheet-body" onFocus={showField}>
            <div className="panel-head">
              <Drawer.Title>{title}</Drawer.Title>
              <IconButton label="Fechar" onClick={dismiss}><X size={20} aria-hidden /></IconButton>
            </div>
            <Drawer.Description className={description ? 'panel-text' : 'sr-only'}>{description ?? title}</Drawer.Description>
            <Below value={setCovered}>
              <div className="sheet-content">{typeof children === 'function' ? children(dismiss) : children}</div>
            </Below>
          </div>
          {asking && <Discard onDiscard={onClose} onKeep={() => setAsking(false)} />}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
