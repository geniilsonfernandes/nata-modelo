import { ChevronRight, ListTodo, Plus } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { Button, ErrorText, Field, focusOnOpen, Options, Progress } from '@/components/nata/ui'
import { Painel, Rodape } from '@/components/Painel'
import { lerTarefas, salvarTarefas, type Quando, type Tarefa } from './tarefas.dados'

const GRUPOS = [['hoje', 'Hoje'], ['depois', 'Depois']] as const
const NOVA: Tarefa = { id: '', nome: '', quando: 'hoje', feita: false }

/** Tela de exemplo: lista, progresso, formulário e exclusão */
export function Tarefas() {
  const [tarefas, setTarefas] = useState(lerTarefas)
  const [falhou, setFalhou] = useState(false)

  // original é o que estava salvo; rascunho é o que está no formulário
  const [aberto, setAberto] = useState(false)
  const [original, setOriginal] = useState(NOVA)
  const [rascunho, setRascunho] = useState(NOVA)
  const [tentou, setTentou] = useState(false)
  const [excluindo, setExcluindo] = useState(false)
  const campo = useRef<HTMLInputElement>(null)
  const titulo = useRef<HTMLHeadingElement>(null)

  const feitas = tarefas.filter((t) => t.feita).length
  const erro = rascunho.nome.trim() ? '' : 'Escreva o que precisa fazer.'
  const mudou = rascunho.nome !== original.nome || rascunho.quando !== original.quando

  const guardar = (novas: Tarefa[]) => {
    const ok = salvarTarefas(novas)
    setFalhou(!ok)
    if (ok) setTarefas(novas)
    return ok
  }
  const abrir = (t: Tarefa) => {
    setOriginal(t)
    setRascunho(t)
    setTentou(false)
    setExcluindo(false)
    setFalhou(false)
    setAberto(true)
  }
  const salvar = (e: FormEvent) => {
    e.preventDefault()
    setTentou(true)
    if (erro) return campo.current?.focus()
    const pronta = { ...rascunho, nome: rascunho.nome.trim() }
    const ok = guardar(pronta.id ? tarefas.map((t) => (t.id === pronta.id ? pronta : t)) : [...tarefas, { ...pronta, id: `${Date.now()}` }])
    if (ok) setAberto(false)
  }
  const excluir = () => {
    if (!guardar(tarefas.filter((t) => t.id !== original.id))) return
    setAberto(false)
    // a linha que abriu o painel sumiu: o foco vai para o título
    requestAnimationFrame(() => titulo.current?.focus())
  }

  const aviso = falhou && <ErrorText>Não deu para salvar. Libere espaço no aparelho e tente de novo.</ErrorText>

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <div className="flex items-center justify-between gap-3">
        <h1 ref={titulo} tabIndex={-1} className="outline-none">Tarefas</h1>
        <Button variant="primary" onClick={() => abrir(NOVA)}><Plus size={20} aria-hidden />Adicionar</Button>
      </div>
      {!aberto && aviso}

      {tarefas.length === 0 ? (
        <div className="card grid justify-items-center gap-2 py-12 text-center">
          <ListTodo size={32} strokeWidth={1.5} aria-hidden className="text-muted" />
          <h2>Nenhuma tarefa</h2>
          <p className="text-muted">Toque em Adicionar para criar a primeira.</p>
        </div>
      ) : (
        <>
          <section className="card grid gap-3">
            <p className="font-semibold">{feitas} de {tarefas.length} {tarefas.length === 1 ? 'feita' : 'feitas'}</p>
            <Progress value={(feitas / tarefas.length) * 100} label="Tarefas feitas" />
          </section>
          {GRUPOS.map(([quando, nome]) => {
            const grupo = tarefas.filter((t) => t.quando === quando)
            return grupo.length > 0 && (
              <section key={quando} className="grid grid-cols-[minmax(0,1fr)] gap-2">
                <h2>{nome}</h2>
                <ul className="card p-2">
                  {grupo.map((t) => (
                    <li key={t.id} className="flex items-center">
                      <label className="grid size-11 flex-none cursor-pointer place-items-center">
                        <input
                          type="checkbox"
                          className="check"
                          aria-label={`Feita: ${t.nome}`}
                          checked={t.feita}
                          onChange={() => guardar(tarefas.map((x) => (x.id === t.id ? { ...x, feita: !x.feita } : x)))}
                        />
                      </label>
                      <button type="button" className="row min-w-0 flex-1" onClick={() => abrir(t)}>
                        <span className={`wrap-anywhere ${t.feita ? 'text-muted line-through' : ''}`}>{t.nome}</span>
                        <ChevronRight size={20} aria-hidden />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </>
      )}

      <Painel open={aberto} onClose={() => { setAberto(false); setFalhou(false) }} title={original.id ? 'Editar tarefa' : 'Nova tarefa'} dirty={mudou}>
        {(fechar) => (
          <form noValidate className="form" onSubmit={salvar}>
            <Field label="O que fazer" error={tentou ? erro : ''}>
              {(p) => (
                <input
                  {...p}
                  ref={campo}
                  autoFocus={focusOnOpen()}
                  maxLength={120}
                  placeholder="Ex.: Ligar para o banco"
                  value={rascunho.nome}
                  onChange={(e) => setRascunho({ ...rascunho, nome: e.target.value })}
                />
              )}
            </Field>
            <Options label="Quando" options={GRUPOS} value={rascunho.quando} onChange={(quando: Quando) => setRascunho({ ...rascunho, quando })} />
            {aviso}
            {excluindo ? (
              <div role="group" aria-label="Excluir esta tarefa?" className="grid gap-3">
                <strong>Excluir esta tarefa?</strong>
                <Rodape>
                  <Button variant="danger" onClick={excluir}>Excluir</Button>
                  <Button variant="primary" autoFocus onClick={() => setExcluindo(false)}>Manter</Button>
                </Rodape>
              </div>
            ) : (
              <Rodape>
                {original.id ? (
                  <Button variant="danger" className="mr-auto" onClick={() => setExcluindo(true)}>Excluir</Button>
                ) : (
                  <Button onClick={fechar}>Cancelar</Button>
                )}
                <Button variant="primary" type="submit">{original.id ? 'Salvar' : 'Adicionar'}</Button>
              </Rodape>
            )}
          </form>
        )}
      </Painel>
    </div>
  )
}
