# Skip Link

**Para que serve:** o "Pular para o conteúdo", primeiro elemento da página na ordem do Tab, que leva o foco ao conteúdo principal sem passar pelos itens do cabeçalho global.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Em toda casca de app com cabeçalho global, uma vez, antes dele | Ir a uma seção da mesma página → **Page Toc** |
| | Ir a outra página → **Link** |

## Variantes

Nenhuma.

## Especificação

**Anatomia**

| Parte | O que é | Obrigatória |
|---|---|---|
| 1. Link | Um `<a href="#conteudo">` | Sim |
| 2. Alvo | O `<main id="conteudo">` da casca (o id pode mudar) | Sim |

**Medidas** (com foco; sem foco, escondido pela técnica `sr-only`)

| Item | Valor | Origem |
|---|---|---|
| Espaço interno | 16px dos lados, 8px em cima e embaixo | `px-4 py-2` |
| Posição | fixa, 16px do topo e 16px do início da tela (à esquerda; à direita em RTL) | `fixed top-4 start-4` |
| Altura mínima abaixo de 768px | 44px (área de toque), texto centralizado na vertical | `min-h-11`, `content-center` |
| Raio | 8px | `rounded-md` |
| Camada | por cima de tudo | `--z-tour` (100) |

**Cores**

| Estado | Token |
|---|---|
| Com foco | fundo `primary`, texto `primary-foreground`, sombra `--shadow-priority` |
| Foco pelo teclado | contorno do tema (`focus-ring`, 2px com 2px de afastamento, decisão 18) |

**Tipografia**

| Peça | Estilo |
|---|---|
| Texto | 14px, peso 500: `text-label`, no código `text-sm font-medium` |

## Conteúdo

- "Pular para o conteúdo" (padrão; o texto pode mudar).

## Estados

| Estado | Como fica |
|---|---|
| Sem foco | Escondido (só para o leitor de tela) |
| Com foco | Botão Primário no canto de cima à esquerda (à direita em RTL), por cima de tudo, com o contorno de foco (decisão 18) |

## Comportamento

- Primeiro Tab da página mostra o link; Enter leva o foco ao conteúdo principal. O alvo recebe `tabindex="-1"` se faltar, e o próximo Tab segue do conteúdo.
- O salto é direto, sem rolagem animada.
- **Um atalho só: "Pular para o conteúdo".** Não há outros atalhos ("Pular para a busca", "Pular para o menu do produto") (decidido em 17/12/2026).

## Responsivo

- No celular, 44px de altura (área de toque).

## Acessibilidade

- É um link de verdade (`<a href>`), o primeiro da página.
- O alvo é o `<main>`: um por página.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Um Skip Link na casca, antes do cabeçalho | Um em cada página |
| `<main id="conteudo">` na casca | Apontar para um id que não existe |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/skip-link.tsx`. O componente `SkipLink` gera o `href` a partir de `targetId` (padrão `conteudo`); o texto vem por `children` (padrão "Pular para o conteúdo"). No clique, põe `tabindex="-1"` no alvo se faltar, move o foco e chama `scrollIntoView({ block: "start" })`, sem animação. Um `onClick` do produto roda antes e pode cancelar com `preventDefault`.

Na casca: a Casca de página (`page-shell`) já põe o `SkipLink` antes do `GlobalHeader`, com o alvo no `<main>` dela, e a casca do `@cit/app` usa a Casca de página como layout padrão.

## O que muda no código

Nada pendente.
