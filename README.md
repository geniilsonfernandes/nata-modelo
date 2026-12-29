# Modelo de app com a Nata

Ponto de partida para apps com a [Nata](https://nata-ui.vercel.app): menu, tema claro e escuro, ícone e uma tela de exemplo. Usa Vite, React, TypeScript e Tailwind.

## Começar um app

1. Crie a pasta do app, trocando `meu-app` pelo nome dela:

   ```bash
   npx degit geniilsonfernandes/nata-modelo meu-app
   ```

2. Dentro dela, rode `npm install` e `npm run dev`.
3. Troque "Meu app" em `index.html`, `public/manifest.webmanifest` e `src/App.tsx`, e `meu-app` em `package.json`.
4. Troque o símbolo em `public/icone.svg` e rode `npm run icones`.
5. Crie sua tela em `src/telas/`, coloque-a em `src/telas.ts` e apague `Tarefas.tsx` e `tarefas.dados.ts`.

## Onde fica cada coisa

| Arquivo | Para quê |
|---|---|
| `src/telas.ts` | lista de telas; o menu sai daqui |
| `src/telas/Tarefas.tsx` | exemplo: lista, progresso, formulário e exclusão |
| `src/telas/tarefas.dados.ts` | leitura e gravação do exemplo, só neste aparelho |
| `src/telas/Ajustes.tsx` | escolha do tema |
| `src/components/Painel.tsx` | janela no computador, gaveta no celular |
| `src/components/nata/` | peças da Nata; pode mudar à vontade |
| `src/index.css` | cores no Tailwind e estilo do menu |

## Mais peças

```bash
npx shadcn@latest add https://nata-ui.vercel.app/r/gaveta-dupla.json
```

Também há `pizza`. As cores já mudam com o tema: use `bg-surface`, `text-muted` e as outras da Nata, sem `dark:`.

## Licença

[MIT](LICENSE).
