# Filter Panel

**Para que serve:** reunir a busca e os filtros de uma lista: a faixa acima da lista (`FilterBar`) e o painel de filtros avançados com "Limpar" e "Aplicar" (`FilterPanel`), mostrando quantos filtros estão ativos.
**Status:** `beta` · **Código:** `registry/cit/ui/filter-panel.tsx` (fichas dos filtros ativos em `filter-chip.tsx`, contagem anunciada pelo `live-region.tsx`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Listagem com busca, filtros rápidos e filtros avançados (padrão Tabelas com Filtros) | Um filtro só, que aplica na hora → **Toggle Group**, **Select** ou **Button** com `active` na faixa |
| Filtros que valem juntos, só depois de "Aplicar" (decisão 14) | Busca e ir a uma tela → **Command** |
| | Editar um registro → **Sheet** de edição |

**Parecidos:** Guia 3 (Sheet para filtrar). Decisão 14: os rápidos aplicam na hora, na faixa; os avançados ficam no Sheet pela direita e aplicam com "Aplicar".

## Anatomia

**Faixa (`FilterBar`)**, de cima para baixo:

| Parte | Prop | Obrigatória |
|---|---|---|
| Busca, à esquerda | `search` (Input com ícone de busca), dentro de `role="search"` | Não |
| Filtros rápidos | `children` | Não |
| Botão "Filtros" | `panel` (o `FilterPanel`), no fim | Não |
| Fichas dos filtros ativos | `chips` (`FilterChips`) | Não |
| Contagem de resultados, à direita | `resultCount` ("124 chamados"), anunciada quando muda | Não |

**Painel (`FilterPanel`)**: botão Secundário "Filtros" com ícone e a contagem de ativos num Badge; Sheet pela direita, tamanho `sm`, com título "Filtros", os campos (`children`) e o rodapé: "2 filtros ativos" à esquerda, "Limpar" (Secundário) e "Aplicar" (Primário) por último.

## Variantes

| Variante | Prop | Quando usar |
|---|---|---|
| Sheet (padrão) | `layout="sheet"` | Toda listagem: os avançados ficam no Sheet (decisão 14) |
| À vista | `layout="inline"` | Os filtros são o assunto da tela (relatório, busca avançada). A partir de 768px ficam num card na página; abaixo, viram o botão com o Sheet |

## Conteúdo

- Título do painel e rótulo do botão: "Filtros". Botões: "Limpar" e "Aplicar" (Sheet: título com o objeto da tarefa).
- Contagem do botão: só os filtros que estão **valendo**, não o rascunho.
- Contagem de resultados: "124 chamados", com o nome do que é contado.
- Campos: Field com Select, Combobox, Date Picker, Checkbox (as fichas de cada um).

## Estados

| Estado | Como fica |
|---|---|
| Sem filtro ativo | Botão "Filtros" sem contagem |
| Com filtros ativos | Badge Primário com o número no botão; nome acessível "Filtros, 2 ativos"; fichas embaixo da faixa |
| Painel aberto | Sheet pela direita, com fundo escurecido |

## Comportamento

- **O painel não guarda valores.** Quem monta mantém o rascunho, copia os filtros valendo para ele ao abrir e copia de volta no `onApply`. Fechar sem aplicar descarta o rascunho.
- "Aplicar" chama `onApply` e fecha. "Limpar" chama `onClear` (zera o rascunho) e não fecha.
- Esc e o X fecham sem aplicar; o foco volta ao botão "Filtros".
- Mudar filtro ou busca limpa a seleção da Table (ficha da Table).

## Responsivo

- Abaixo de 768px, o Sheet ocupa a largura toda e os botões do rodapé ficam empilhados, com "Aplicar" em cima (ficha do Sheet).
- A faixa quebra em linhas: a busca ocupa a primeira, os filtros e o botão vêm embaixo.

## Acessibilidade

- Busca dentro de `role="search"`; o Input precisa de nome (`aria-label` ou rótulo).
- O número do Badge é escondido do leitor de tela; o botão diz "Filtros, 2 ativos".
- A contagem de resultados é uma região de anúncio (`LiveRegion` visível): o leitor de tela ouve "12 chamados" quando muda, sem o foco sair do campo.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Filtros rápidos na faixa, avançados no painel | Todos os filtros no painel, inclusive os mais usados |
| "Limpar" antes de "Aplicar", "Aplicar" à direita | "Aplicar" à esquerda |
| Contagem de ativos no botão | Botão "Filtros" que não mostra que há filtro valendo |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar**.

Do código, hoje: faixa com 8px entre as peças; botão de 40px; painel `sm` (320px com o piso de 35vw do Sheet); 16px entre os campos.

## A decidir pela UX

- "Limpar" só zera o rascunho (como está) ou limpa e aplica na hora?
- Depois de "Limpar filtros" nas fichas, para onde vai o foco (hoje: o grupo some e o foco não é levado a lugar nenhum).
- A variante à vista (`inline`) é aceita no DS, ou toda listagem usa só o Sheet?
- No celular, Sheet pela direita (como está, decisão 13) ou Responsive Dialog vindo de baixo?

## O que muda no código

- Componentes novos (decisão 20). Os padrões da documentação já citavam "Filter Bar", sem componente.
