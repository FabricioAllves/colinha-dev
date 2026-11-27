# Colinha.dev

Revisão tech para entrevistas de **Node.js, React e React Native**, com foco em System Design.

**Acesse:** https://fabricioallves.github.io/entrevista-fullstack/

## O que tem

- **4 trilhas**: Frontend (React), Backend (Node.js), Mobile (React Native) e Full Stack (React + Node.js)
- **2 níveis**: Júnior/Pleno ou Sênior, que mudam as seções e o que o entrevistador espera
- **69 aulas** com diagramas que se montam passo a passo, linhas do tempo para problemas de concorrência, código, tabelas e a resposta de entrevista
- **Teste rápido** no fim de cada aula
- **Simulações interativas**: concorrência no estoque, idempotência, Circuit Breaker, Rate Limiting, cache, Event Loop, lista virtualizada, sincronização offline e mais
- **Simulado** com 23 flashcards (filtrável pela trilha), **resumo rápido** e **plano de estudo**

O progresso fica salvo no navegador (localStorage).

## Estrutura

```
index.html          página e estilos
app.js              motor: rotas, diagramas, passos, simulações, trilhas
extras.js           início, resumo, simulado, plano de estudo
tracks.js           trilhas por stack e nível
content/*.js        aulas por módulo
```

Site estático, sem build: basta abrir o `index.html` por um servidor local (por exemplo `python3 -m http.server`).

> Os exemplos de código são didáticos e simplificados. O conteúdo de React Native e os cenários de busca e app offline foram escritos à parte da conversa original.
