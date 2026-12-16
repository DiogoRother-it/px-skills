# Visually Hidden

**Para que serve:** texto que só o leitor de tela lê, fora da tela mas na árvore de acessibilidade: o nome completo de um ícone, o "(abre em nova aba)", um título de seção que estrutura a página.
**Status:** `beta` · **Código:** `registry/cit/ui/visually-hidden.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Completar o nome de um controle que não é o Button ("Editar chamado 1042") | Botão só com ícone → **Button** com `tooltip` (o nome sai dele, decisão 2) |
| Título de seção que existe só para o leitor de tela (`render={<h2 />}`) | Texto que todo mundo precisa ver → deixe à vista |
| | Anunciar uma mudança → **Live Region** |

## Anatomia

`VisuallyHidden`, um `span` com a técnica `sr-only` (1px recortado). `render` troca a tag. `focusable` mostra o elemento quando ele recebe foco.

## Comportamento

- Nunca é `hidden` nem `display: none`: esses tiram o texto do leitor de tela também.
- Para "Pular para o conteúdo", use o Skip Link, que já tem o desenho.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Editar chamado 1042" escondido ao lado do ícone | Esconder texto que diz algo diferente do que se vê |

## O que muda no código

- Componente novo (decisão 20).
