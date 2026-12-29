import { useState } from 'react'
import { Options } from '@/components/nata/ui'
import { lerTema, salvarTema, type Tema } from '@/tema'

const TEMAS = [['sistema', 'Automático'], ['light', 'Claro'], ['dark', 'Escuro']] as const

export function Ajustes() {
  const [tema, setTema] = useState(lerTema)
  const trocar = (t: Tema) => {
    setTema(t)
    salvarTema(t)
  }
  return (
    <div className="grid gap-6">
      <h1 className="flex min-h-11 items-center">Ajustes</h1>
      <section className="card grid gap-3">
        <h2>Tema</h2>
        <Options label="Tema" options={TEMAS} value={tema} onChange={trocar} />
        <p className="hint">Automático segue o aparelho.</p>
      </section>
    </div>
  )
}
