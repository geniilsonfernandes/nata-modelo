export type Quando = 'hoje' | 'depois'

export interface Tarefa {
  id: string
  nome: string
  quando: Quando
  feita: boolean
}

const CHAVE = 'tarefas'

const EXEMPLO: Tarefa[] = [
  { id: 'a', nome: 'Trocar o nome e o ícone do app', quando: 'hoje', feita: true },
  { id: 'b', nome: 'Criar a primeira tela', quando: 'hoje', feita: false },
  { id: 'c', nome: 'Apagar esta tela de exemplo', quando: 'depois', feita: false },
]

const valida = (t: Partial<Tarefa> | null) =>
  typeof t?.id === 'string' && typeof t.nome === 'string' && typeof t.feita === 'boolean' && (t.quando === 'hoje' || t.quando === 'depois')

export function lerTarefas(): Tarefa[] {
  try {
    const salvas = JSON.parse(localStorage.getItem(CHAVE) ?? 'null')
    return Array.isArray(salvas) ? salvas.filter(valida) : EXEMPLO
  } catch {
    return EXEMPLO
  }
}

/** Guarda só neste aparelho. Devolve false se não deu */
export function salvarTarefas(tarefas: Tarefa[]) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(tarefas))
    return true
  } catch {
    return false
  }
}
