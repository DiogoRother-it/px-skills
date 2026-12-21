# Virtual List

**Para que serve:** mostrar uma lista muito longa (milhares de itens) sem pesar a página: só os itens à vista existem na tela.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Mais de 200 itens que a pessoa percorre, já carregados (itens de configuração, logs, opções de importação) | A lista vem do servidor por páginas → **Table** com paginação ou **Load More** |
| Itens da mesma altura (linha do **Item**, linha de lista) ou de alturas diferentes, com estimativa de altura | Até 200 itens → paginação |
| | A pessoa busca na lista, em vez de percorrer → paginação, não lista virtual |

Lista virtual no lugar da paginação só acima de 200 itens, numa lista que a pessoa percorre e não busca; abaixo disso, paginação (decidido em 17/12/2026).

## Variantes e tamanhos

Uma só. Altura da área e de cada item em px. Itens de altura variável são aceitos, com uma estimativa de altura por item (decidido em 17/12/2026).

## Especificação

**Anatomia**

1. Área rolável de altura fixa.
2. A lista inteira medida (quantidade de itens vezes a altura de cada item), para a barra de rolagem ter o tamanho certo.
3. Só os itens visíveis, mais uma folga em cima e embaixo, desenhados na posição deles.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Altura da área | do app, em px ou CSS (como `60vh`) | código |
| Altura de cada item | do app, em px: igual para todos, ou estimada e medida item a item na lista de altura variável | código |
| Folga | 6 itens em cima e 6 embaixo, além dos visíveis | código |
| Cantos da área | 8px | `rounded-md` |
| Foco da área | contorno de 2px, afastado 2px | `focus-ring` (decisão 18) |
| Preenchimento e espaço entre itens | não se aplicam: são do item | |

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

- A área recebe foco pelo Tab. As setas para cima e para baixo levam o foco de item em item, rolando até ele, e Home e End vão ao primeiro e ao último (decidido em 17/12/2026); Page Up e Page Down rolam a área. Teclas dentro de um botão ou campo do item ficam com eles.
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
| Altura por item igual à declarada, ou estimativa de altura na lista de altura variável | Item que muda de altura sem estimativa |
| Paginação quando o dado vem do servidor | Baixar 50 mil registros para rolar |
| `aria-label` com o nome da lista | Lista sem nome |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/virtual-list.tsx`. Janela própria, sem dependência: com altura fixa, a janela é uma conta de divisão; com altura variável, a soma das alturas medidas.
- **Props:** `items`, `itemHeight` (px, todos iguais) ou `estimateItemHeight` (altura variável), `height` (px ou CSS), `overscan` (padrão 6), `getKey`, `renderItem` e `aria-label`. Repassa `onScroll` e `onKeyDown`.
- **Altura variável:** `estimateItemHeight` no lugar do `itemHeight`, em px, um número para todos ou uma função por item. Cada item começa com a estimativa e é medido quando aparece (ResizeObserver); a medida fica guardada pela chave do `getKey`. Quando um item acima da área visível muda de altura, a rolagem compensa a diferença, e o que está à vista não pula. A barra de rolagem se acerta conforme os itens são medidos: quanto mais perto da média real a estimativa, menos ela mexe.
- Cada item (`role="listitem"`) recebe o foco pelas setas (`tabindex="-1"`), com o contorno de 2px para dentro, para a área rolável não cortar.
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

<VirtualList
  aria-label="Comentários"
  items={comentarios}
  estimateItemHeight={72}
  height="60vh"
  getKey={(c) => c.id}
  renderItem={(c) => <Comentario {...c} />}
/>
```

## O que muda no código

Nada pendente.
