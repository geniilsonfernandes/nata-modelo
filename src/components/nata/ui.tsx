'use client'

import { CircleAlert } from 'lucide-react'
import { useId, useLayoutEffect, useRef, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from 'react'
import './tema'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'

export function Button({ variant = 'secondary', className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type="button" className={`btn btn-${variant} ${className}`} {...props} />
}

/** Botão só com ícone: 44px de toque e nome para leitores de tela */
export function IconButton({ label, className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return <button type="button" aria-label={label} title={label} className={`icon-btn ${className}`} {...props} />
}

export function ErrorText({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="error">
      <CircleAlert size={16} aria-hidden />
      {children}
    </p>
  )
}

interface FieldProps {
  label: string
  optional?: boolean
  hint?: string
  /** ocupa o lugar da ajuda; mostre só depois de tentar salvar */
  error?: string
  /** repasse as props recebidas para o input */
  children: (props: { id: string; className: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => ReactNode
}

/** Rótulo em cima, campo, e ajuda ou erro embaixo */
export function Field({ label, optional, hint, error, children }: FieldProps) {
  const id = useId()
  const msg = `${id}-msg`
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {optional && <span> (opcional)</span>}
      </label>
      {children({ id, className: 'input', 'aria-invalid': !!error, 'aria-describedby': error || hint ? msg : undefined })}
      {error ? <ErrorText id={msg}>{error}</ErrorText> : hint && <p id={msg} className="hint">{hint}</p>}
    </div>
  )
}

/** De duas a quatro opções lado a lado */
export function Options<T extends string>({ label, options, value, onChange }: {
  label: string
  options: readonly (readonly [T, string])[]
  value: T
  onChange: (v: T) => void
}) {
  const name = useId()
  return (
    <div role="radiogroup" aria-label={label} className="options">
      {options.map(([v, text]) => (
        <label key={v}>
          <input type="radio" name={name} checked={v === value} onChange={() => onChange(v)} />
          {text}
        </label>
      ))}
    </div>
  )
}

/** value vai de 0 a 100 */
export function Progress({ value, label }: { value: number; label: string }) {
  const p = Math.max(0, Math.min(100, value))
  return (
    <div className="progress" role="progressbar" aria-label={label} aria-valuenow={Math.round(p)} aria-valuemin={0} aria-valuemax={100}>
      <i style={{ '--p': `${p}%` } as CSSProperties} />
    </div>
  )
}

/** Pergunta mostrada ao fechar com algo digitado */
export function Discard({ onDiscard, onKeep }: { onDiscard: () => void; onKeep: () => void }) {
  return (
    <div className="discard" role="alertdialog" aria-label="Descartar o que você digitou?">
      <strong>Descartar o que você digitou?</strong>
      <div className="actions">
        <Button variant="danger" onClick={onDiscard}>Descartar</Button>
        <Button variant="primary" autoFocus onClick={onKeep}>Continuar editando</Button>
      </div>
    </div>
  )
}

/** Use no primeiro campo: autoFocus={focusOnOpen()}. Só no computador: no celular o teclado cobriria o formulário */
export const focusOnOpen = () => typeof window !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches

/**
 * Ao fechar, devolve o foco a quem abriu. O Radix só faz isso sozinho com o Trigger dele.
 * Use o retorno em onCloseAutoFocus.
 */
export function useReturnFocus(open: boolean) {
  const from = useRef<Element | null>(null)
  useLayoutEffect(() => {
    if (open) from.current = document.activeElement
  }, [open])
  return (e: Event) => {
    e.preventDefault()
    if (from.current instanceof HTMLElement && from.current.isConnected) from.current.focus()
  }
}
