import { ListTodo, Settings, type LucideIcon } from 'lucide-react'
import type { ComponentType } from 'react'
import { Ajustes } from './telas/Ajustes'
import { Tarefas } from './telas/Tarefas'

export interface Tela {
  /** endereço da tela: #/id */
  id: string
  nome: string
  icone: LucideIcon
  componente: ComponentType
}

/** O menu sai desta lista. A primeira tela é a que abre; no celular cabem até cinco. */
export const telas: [Tela, ...Tela[]] = [
  { id: 'tarefas', nome: 'Tarefas', icone: ListTodo, componente: Tarefas },
  { id: 'ajustes', nome: 'Ajustes', icone: Settings, componente: Ajustes },
]
