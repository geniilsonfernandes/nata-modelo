'use client'

import { X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import { useState, type ReactNode } from 'react'
import { Discard, IconButton, useReturnFocus } from './ui'

interface Props {
  /** controle com estado e deixe montado; {open && <Modal/>} corta a animação de saída */
  open: boolean
  onClose: () => void
  title: string
  description?: string
  /** há algo digitado e não salvo: pergunta antes de fechar */
  dirty?: boolean
  /** recebe dismiss, para o botão Cancelar também perguntar */
  children: ReactNode | ((dismiss: () => void) => ReactNode)
}

export function Modal({ open, onClose, title, description, dirty = false, children }: Props) {
  const [asking, setAsking] = useState(false)
  if (asking && !(open && dirty)) setAsking(false)
  const returnFocus = useReturnFocus(open)
  const dismiss = () => (dirty ? setAsking(true) : onClose())
  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && dismiss()}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay modal-overlay" />
        <Dialog.Content className="modal" onCloseAutoFocus={returnFocus} {...(!description && { 'aria-describedby': undefined })}>
          <div className="panel-head">
            <Dialog.Title>{title}</Dialog.Title>
            <IconButton label="Fechar" onClick={dismiss}><X size={20} aria-hidden /></IconButton>
          </div>
          {description && <Dialog.Description className="panel-text">{description}</Dialog.Description>}
          {typeof children === 'function' ? children(dismiss) : children}
          {asking && <Discard onDiscard={onClose} onKeep={() => setAsking(false)} />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
