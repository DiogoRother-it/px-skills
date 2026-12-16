# Virtual List

**Para que serve:** mostrar uma lista muito longa (milhares de itens) sem pesar a página: só os itens à vista existem na tela.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Milhares de itens que a pessoa rola, já carregados (itens de configuração, logs, opções de importação) | A lista vem do servidor por páginas → **Table** com paginação ou **Load More** |
| Os itens têm a mesma altura (linha do **Item**, linha de lista) | Menos de algumas centenas de itens → lista comum |
| | Os itens têm alturas diferentes → lista comum ou paginação (*a decidir*, ver abaixo) |

## Variantes e tamanhos

Uma só. Altura da área e de cada item em px.

## Especificação

**Anatomia**

1. Área rolável de altura fixa.
2. A lista inteira medida (quantidade de itens vezes a altura de cada item), para a barra de rolagem ter o tamanho certo.
3. Só os itens visíveis, mais uma folga em cima e embaixo, desenhados na posição deles.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Altura da área | do app, em px ou CSS (como `60vh`) | código |
| Altura de cada item | do app, em px, igual para todos | código |
| Folga | 6 itens em cima e 6 embaixo, além dos visíveis | código |
| Cantos da área | 8px | `rounded-md` |
| Foco da área | contorno de 2px, afastado 2px | `focus-ring` (decisão 18) |
| Preenchimento e espaço entre itens | não definido no código (é do item) | |

**Cores**

| Parte | Estado | Token |
|---|---|---|
| Área | foco | contorno `ring` |
| Área | padrão | sem fundo nem borda próprios; herda do lugar |
| Itens | todos | os do componente do item (normalmente o **Item**) |

**Tipografia**

- Não tem texto próprio: é a do item.

## Conteúdo

- Cada item é desenhado pelo app, normalmente um **Item**, com a altura igual à altura de item declarada.
- Números de contagem formatados pelo idioma (Intl), fora do componente.

## Estados

Carregando: Skeleton de lista com a mesma altura de linha. Vazio: **Empty**. O foco da área segue o padrão do DS (2px, `--ring`, afastado 2px).

## Comportamento e teclado

- A área recebe foco pelo Tab e rola com as setas, Page Up e Page Down.
- A rolagem não passa para a página quando chega na ponta da lista.
- Itens com foco próprio (botões, links) seguem o Tab; ao rolar para longe, o item focado sai da página.
- A busca do navegador (Ctrl+F) só acha o que está desenhado.

## Responsivo

A altura é do app (px ou CSS, como `60vh`). A largura acompanha o pai. A área mede a própria altura quando ela muda.

## Acessibilidade

- `role="list"` com nome (`aria-label`); cada item é `role="listitem"` e diz a posição e o total (`aria-posinset`, `aria-setsize`), porque só uma parte existe na página.
- A área rolável tem `tabindex="0"`, para rolar pelo teclado.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Altura fixa por item, igual à declarada | Item que muda de altura dentro da lista |
| Paginação quando o dado vem do servidor | Baixar 50 mil registros para rolar |
| `aria-label` com o nome da lista | Lista sem nome |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/virtual-list.tsx`. Janela própria, sem dependência.
- **Props:** `items`, `itemHeight` (px), `height` (px ou CSS), `overscan` (padrão 6), `getKey`, `renderItem` e `aria-label`. Repassa `onScroll`.
- Carregando: `ListSkeleton`. Paginação do servidor: `TablePagination`.
- Exemplo:

```tsx
<VirtualList
  aria-label="Itens de configuração"
  items={itens}
  itemHeight={56}
  height="60vh"
  getKey={(item) => item.id}
  renderItem={(item) => <Item>{item.nome}</Item>}
/>
```

## O que muda no código

- Componente novo, com janela própria e sem dependência: com altura fixa, a janela é uma conta de divisão. `@tanstack/react-virtual` entra quando um produto precisar de altura variável.
- **A decidir pela UX:** altura variável; navegação por setas entre os itens (hoje a seta rola a área); quando usar lista virtual no lugar de paginação.
