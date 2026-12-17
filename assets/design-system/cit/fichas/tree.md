# Tree

**Para que serve:** navegar e escolher um item numa hierarquia (pastas, categorias, organograma), pelo mouse ou pelo teclado de árvore, com seleção simples ou múltipla.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Escolher a categoria de um chamado numa árvore de três níveis | A lista tem um nível só → **Select**, **Combobox** ou **Radio Group** (Guia 1) |
| Navegar por pastas de documentos ou por um organograma | São telas do produto → **cabeçalho global** e **Navigation Menu** (decisão de 14/12: sem menu lateral) |
| Marcar várias pessoas ou unidades de uma estrutura (seleção múltipla) | São registros com vários campos para comparar → **Table** |
| | São blocos de conteúdo que abrem e fecham → **Accordion** ou **Collapsible** (Guia 7) |

**Parecidos:** Guia 1 (escolher valores), Guia 7 (abrir e fechar conteúdo). A Sidebar continua no @cit para casos específicos, mas não é a navegação de produto; a árvore escolhe dados, não leva a telas.

## Variantes

| Variante | Identificador | Quando usar |
|---|---|---|
| Seleção simples (padrão) | `single` | Escolher um item: a categoria, a pasta de destino |
| Seleção múltipla | `multiple` | Marcar vários: pessoas de um organograma, unidades |

## Tamanhos

Sem tamanhos. Linha de 32px no computador e 44px no celular.

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | **Árvore** (`role="tree"`) | Sim |
| 2 | **Item**, a linha (`role="treeitem"`) | Sim |
| 3 | **Seta de abrir e fechar**, desenhada quando o item tem filhos | Só em item com filhos; sem filhos, o lugar dela fica vazio |
| 4 | **Caixa de marcar**, desenhada na seleção múltipla | Só na múltipla |
| 5 | **Ícone** do item, 16px | Não |
| 6 | **Rótulo** | Sim |

Os itens vêm por dados: cada item tem um identificador, um rótulo, um ícone opcional, os filhos e se está desabilitado. Só os visíveis são desenhados, em lista plana, com o nível, a posição e o total de irmãos ditos ao leitor de tela.

### Medidas

| Parte | Medida | Origem |
|---|---|---|
| Linha, altura mínima | 32px; 44px abaixo de 768px | `min-h-8`, `max-md:min-h-11` |
| Espaço entre as linhas | 4px | `gap-1` |
| Linha, espaço no começo | 8px no primeiro nível, mais 24px por nível | `--spacing` × (2 + 6 por nível) |
| Linha, espaço no fim | 8px | `pe-2` |
| Linha, raio | 8px | `rounded-md` (`--radius`) |
| Espaço entre seta, caixa, ícone e rótulo | 8px | `gap-2` |
| Seta | 16px | `size-4` |
| Caixa de marcar | 16px, raio de 4px, borda de 1px, check de 14px | `size-4`, `rounded-[4px]`, `size-3.5` |
| Ícone | 16px | `size-4` |
| Rótulo, espaço vertical | 4px | `py-1` |
| Seta, giro ao abrir | 90 graus; sem animação com movimento reduzido | `rotate-90` |

### Cores por estado

| Estado | Texto | Fundo | Caixa de marcar (múltipla) |
|---|---|---|---|
| Padrão | `--foreground`; seta e ícone em `--muted-foreground` | transparente | borda `--input`, sombra `--shadow-flat` (no escuro, fundo `--input` a 30%) |
| Hover | `--foreground` | `--muted` | |
| Foco | | | contorno de 2px em `--ring`, afastado 2px, só na linha |
| Escolhido (simples) | `--accent-foreground`, peso 500 | `--accent` | |
| Marcado (múltipla) | `--foreground` | transparente | fundo e borda `--primary`, check em `--primary-foreground` |
| Desabilitado | `--disabled-text`, sem hover | transparente | fundo e borda `--disabled-fill`, check em `--disabled-text`, sem sombra |

### Tipografia

Rótulo em `text-body` (14/20px, peso 400; no código, `text-sm`). Escolhido na simples, peso 500.

## Conteúdo

- Rótulo curto, primeira letra maiúscula, sem ponto final.
- Ícone opcional e decorativo (pasta, pessoa). Ou todos os itens do mesmo nível têm ícone, ou nenhum.
- Recuo de 24px por nível.
- Item desabilitado continua visível e alcançável pelo teclado, mas não pode ser escolhido.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Texto `foreground` | Sempre |
| Hover | Fundo `muted` | Ponteiro em cima |
| Foco | Contorno de 2px na cor `--ring`, afastado 2px (decisão 18), só na linha | Navegando pelo teclado |
| Escolhido (simples) | Fundo `accent`, texto `accent-foreground` em peso 500 | Item escolhido |
| Marcado (múltipla) | Caixa no Primário com o check | Item marcado |
| Aberto | Seta virada para baixo e filhos à vista | Item com filhos aberto |
| Alguns (múltipla) | Caixa do pai no estado "alguns" | Parte dos filhos marcada |
| Carregando filhos | Skeleton de uma linha dentro do nó, no lugar dos filhos | Filhos que vêm do servidor ao abrir |
| Erro nos filhos | Mensagem de erro com "Tentar novamente" dentro do nó | Os filhos não carregaram |
| Desabilitado | Texto `--disabled-text`, caixa em `--disabled-fill` (decisão 18), sem hover | Item marcado como desabilitado |

## Comportamento e teclado

O teclado segue o padrão de árvore do WAI-ARIA. Um só item fica na ordem do Tab; dentro da árvore, andam as setas.

| Tecla | Faz |
|---|---|
| ↓ e ↑ | Próximo e anterior visível |
| → | Abre o item fechado; no aberto, vai ao primeiro filho |
| ← | Fecha o item aberto; no filho, volta ao pai |
| Home e End | Primeiro e último visível |
| Enter e Espaço | Escolhem o item (na múltipla, marcam e desmarcam) |
| `*` | Abre todos os irmãos do item |
| Letras | Vão ao próximo item visível que começa com o que foi digitado |
| Ctrl+A ou Cmd+A | Na múltipla, marca todos os visíveis |

- Clique na linha: escolhe (ou marca). Clique na seta: abre ou fecha, sem escolher.
- Escolher **não** acompanha o foco: andar com as setas só move o foco; a escolha é por Enter, Espaço ou clique (decidido em 17/12/2026).
- Na múltipla, marcar o pai marca todos os filhos; com só parte dos filhos marcada, o pai fica no estado "alguns" (decidido em 17/12/2026).
- Filhos que vêm do servidor ao abrir: o carregando e o erro ficam dentro do nó, como na Tree Table. Carregando é um Skeleton de uma linha; o erro tem "Tentar novamente" no próprio nó (decidido em 17/12/2026).
- **Busca:** a árvore pode ter busca. A busca filtra os itens e abre os pais até cada item achado (decidido em 17/12/2026).
- O estado aberto não fica guardado entre visitas (decidido em 17/12/2026).
- A seta gira com animação; com movimento reduzido, não anima.

## Responsivo

- Linha de 44px de altura abaixo de 768px (área de toque, decisão 18).
- A árvore ocupa a largura de onde está; texto longo corta com reticências.

## Acessibilidade

- `role="tree"` com nome (`aria-label` ou `aria-labelledby`); itens com `aria-level`, `aria-setsize`, `aria-posinset`, `aria-expanded` (só com filhos) e `aria-selected`.
- Na múltipla, `aria-multiselectable` na árvore. A caixa de marcar é só desenho: o estado é o `aria-selected` da linha.
- Desabilitado com `aria-disabled`, e continua alcançável.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Árvore para escolher a categoria de três níveis | Árvore como menu de telas do produto |
| Nome da árvore ("Categorias") | Árvore sem nome para o leitor de tela |
| Item indisponível desabilitado, com o motivo por perto | Item indisponível escondido sem explicação |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/tree.tsx`, feito no @cit, sem biblioteca de árvore.

| Prop | O que é |
|---|---|
| `items` | Os itens, cada um um `TreeNode`: `id`, `label`, `textValue` (texto para a busca por letra quando o `label` não é texto), `icon`, `children`, `disabled` |
| `selectionMode` | `single` (padrão) ou `multiple` |
| `selected`, `defaultSelected`, `onSelectedChange` | Os ids escolhidos |
| `expanded`, `defaultExpanded`, `onExpandedChange` | Os ids abertos |
| `aria-label` | Nome da árvore, quando não há título visível ligado por `aria-labelledby` |

```tsx
<Tree
  aria-label="Categorias"
  items={categorias}
  defaultExpanded={["rede"]}
  onSelectedChange={setCategoria}
/>
```

O que o React já faz sozinho:
- Achata a árvore e desenha só os visíveis, com `aria-level`, `aria-setsize`, `aria-posinset`, `aria-expanded` e `aria-selected` em cada linha.
- Todo o teclado da tabela acima, com um só item na ordem do Tab (`tabIndex` móvel).
- O clique na seta abre e fecha sem escolher; a seta não é um botão à parte, para não criar um segundo ponto de Tab por linha.
- O recuo de cada nível vai por estilo em linha (`padding-inline-start`), calculado pelo nível.

## O que muda no código

- Componente novo (decisão 20).
- Na múltipla, marcar o pai marca os filhos, com o estado "alguns" no pai (decidido em 17/12/2026). Hoje cada item é independente.
- Filhos carregados do servidor ao abrir, com Skeleton de uma linha e erro com "Tentar novamente" dentro do nó (decidido em 17/12/2026). Hoje os filhos vêm todos nos dados.
- Busca que filtra e abre até o item achado (decidido em 17/12/2026). Hoje só existe a busca por letra do teclado.
- As medidas foram lidas do código. A tabela gerada pelo script de medidas da `px-handoff` sobre a vitrine do @cit ainda está **a gerar**.
