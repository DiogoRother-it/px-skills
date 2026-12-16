# Virtual List

**Para que serve:** mostrar uma lista muito longa (milhares de itens) sem pesar a página: só os itens à vista existem na tela.
**Status:** `beta` · **Código:** `registry/cit/ui/virtual-list.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Milhares de itens que a pessoa rola, já carregados (itens de configuração, logs, opções de importação) | A lista vem do servidor por páginas → **Table** com `TablePagination` ou **Load More** |
| Os itens têm a mesma altura (linha do **Item**, linha de lista) | Menos de algumas centenas de itens → lista comum |
| | Os itens têm alturas diferentes → lista comum ou paginação (*a decidir*, ver abaixo) |

## Anatomia

Uma área rolável de altura fixa (`height`), com a lista inteira medida (itens vezes `itemHeight`) e só os itens visíveis, mais uma folga (`overscan`), desenhados.

## Variantes e tamanhos

Uma só. Altura da área e de cada item em px.

## Conteúdo

- Cada item é desenhado por `renderItem`, normalmente um **Item**, com altura igual ao `itemHeight`.
- Números de contagem por Intl, fora do componente.

## Estados

Carregando: `ListSkeleton` com a mesma altura de linha. Vazio: **Empty**. O foco da área segue o padrão do DS (2px, `--ring`, afastado 2px).

## Comportamento e teclado

- A área recebe foco pelo Tab e rola com as setas, Page Up e Page Down.
- Itens com foco próprio (botões, links) seguem o Tab; ao rolar para longe, o item focado sai da página.
- A busca do navegador (Ctrl+F) só acha o que está desenhado.

## Responsivo

A altura é do app (px ou CSS, como `60vh`). A largura acompanha o pai.

## Acessibilidade

- `role="list"` com nome (`aria-label`); cada item diz a posição e o total (`aria-posinset`, `aria-setsize`), porque só uma parte existe na página.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Altura fixa por item, igual ao `itemHeight` | Item que muda de altura dentro da lista |
| Paginação quando o dado vem do servidor | Baixar 50 mil registros para rolar |
| `aria-label` com o nome da lista | Lista sem nome |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: folga de 6 itens em cima e embaixo; cantos de 8px na área.

## O que muda no código

- Componente novo, com janela própria e sem dependência: com altura fixa, a janela é uma conta de divisão. `@tanstack/react-virtual` entra quando um produto precisar de altura variável.
- **A decidir pela UX:** altura variável; navegação por setas entre os itens (hoje a seta rola a área); quando usar lista virtual no lugar de paginação.
