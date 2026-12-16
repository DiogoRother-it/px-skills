# Skip Link

**Para que serve:** o "Pular para o conteúdo", primeiro elemento da página na ordem do Tab, que leva o foco ao conteúdo principal sem passar pelos itens do cabeçalho global.
**Status:** `beta` · **Código:** `registry/cit/ui/skip-link.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Em toda casca de app com cabeçalho global, uma vez, antes dele | Ir a uma seção da mesma página → **Page Toc** |
| | Ir a outra página → **Link** |

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Link | `SkipLink`, `href="#conteudo"` | Sim |
| Alvo | o `<main id="conteudo">` da casca (`targetId` muda o id) | Sim |

## Variantes

Nenhuma.

## Conteúdo

- "Pular para o conteúdo" (padrão, por `children`).

## Estados

| Estado | Como fica |
|---|---|
| Sem foco | Escondido (só para o leitor de tela) |
| Com foco | Botão Primário no canto de cima à esquerda (à direita em RTL), por cima de tudo, com o contorno de foco (decisão 18) |

## Comportamento

- Primeiro Tab da página mostra o link; Enter leva o foco ao conteúdo principal. O alvo recebe `tabindex="-1"` se faltar, e o próximo Tab segue do conteúdo.
- O salto é direto, sem rolagem animada.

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

## Medidas

Do código, hoje: Primário com 16px por 8px de espaço interno, texto de 14px, 16px das bordas da tela.

## A decidir pela UX

- Outros atalhos além do conteúdo ("Pular para a busca", "Pular para o menu do produto").

## O que muda no código

- Componente novo (decisão 20). Falta pôr na casca do `@cit/app` junto do cabeçalho global, quando ele existir.
