# Visually Hidden

**Para que serve:** texto que só o leitor de tela lê, fora da tela mas na árvore de acessibilidade: o nome completo de um ícone, o "(abre em nova aba)", um título de seção que estrutura a página.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Completar o nome de um controle que não é o Button ("Editar chamado 1042") | Botão só com ícone → **Button** com Tooltip (o nome sai dele, decisão 2) |
| Título de seção que existe só para o leitor de tela (o texto escondido com a tag `h2`) | Texto que todo mundo precisa ver → deixe à vista |
| | Anunciar uma mudança → **Live Region** |

## Variantes

| Variante | Identificador | Quando usar |
|---|---|---|
| Sempre escondido | padrão | Quase tudo |
| Aparece no foco | `focusable` | Um link ou botão escondido que só quem navega pelo teclado precisa ver |

## Especificação

**Anatomia**

1. O texto escondido: um `span` por padrão, ou outra tag quando o papel pede (um `h2` para um título de seção).

**Medidas**

A técnica `sr-only` do Tailwind, que mantém o texto na árvore de acessibilidade:

| Propriedade | Valor |
|---|---|
| Posição | `position: absolute` |
| Largura e altura | 1px |
| Margem | -1px |
| Espaço interno | 0 |
| Recorte | `overflow: hidden`, `clip: rect(0, 0, 0, 0)` |
| Quebra de linha | `white-space: nowrap` |
| Borda | 0 |

Na variante `focusable`, quando ele (ou algo dentro dele) recebe foco, a técnica é desfeita (`not-sr-only`) e o elemento aparece no lugar, com o desenho que a tela der a ele.

**Cores e tipografia**

Nenhuma própria: herda do lugar onde está.

## Estados

| Estado | Variante | Como fica |
|---|---|---|
| Escondido | as duas | Fora da tela, com 1px e recortado; o leitor de tela lê |
| Com foco | só `focusable` | Quando ele, ou algo dentro dele, recebe foco, a técnica é desfeita e o elemento aparece no lugar. Ao perder o foco, volta a se esconder |

O texto escondido não tem estado de hover, desabilitado nem erro: quem tem é o controle que ele completa.

## Comportamento

- Nunca é `hidden` nem `display: none`: esses tiram o texto do leitor de tela também.
- Para "Pular para o conteúdo", use o Skip Link, que já tem o desenho.

## Acessibilidade

- O texto escondido continua na árvore de acessibilidade e é lido na ordem do documento, no lugar onde está.
- Nunca leva `aria-hidden="true"`: isso o tiraria do leitor de tela, que é o único público dele.
- **A tag diz o papel.** Um título escondido de seção é um `h2` (ou o nível que a página pede) e entra na navegação por títulos do leitor de tela; um complemento de nome é texto comum (`span`).
- **Ao completar o nome de um controle, o texto à vista vem primeiro:** "Editar" à vista e "Editar chamado 1042" no nome, para que quem usa comando de voz consiga dizer o que vê (WCAG 2.5.3, rótulo no nome).
- A variante `focusable` só serve a um conteúdo que recebe foco (link ou botão). Quando ele aparece no foco, o contorno de foco é o do próprio link ou botão (decisão 18).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Editar chamado 1042" escondido ao lado do ícone | Esconder texto que diz algo diferente do que se vê |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/visually-hidden.tsx`. O componente `VisuallyHidden` é um `span` com a classe `sr-only`. A prop `render` troca a tag (`render={<h2 />}` dá o título de seção) e `focusable` (padrão `false`) acrescenta `focus:not-sr-only` e `focus-within:not-sr-only`. O Button só com ícone tira o nome da prop `tooltip` e não precisa dele.

## O que muda no código

Nada pendente.
