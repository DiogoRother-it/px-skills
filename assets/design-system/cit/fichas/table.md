# Table

**Para que serve:** mostrar registros da mesma entidade em linhas e colunas, para comparar, ordenar, selecionar e agir sobre eles.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Vários registros com os mesmos campos, que a pessoa compara | Cada item tem mais contexto visual que dados (imagem, texto longo) → **Card**, em lista ou grade |
| A pessoa busca, filtra, ordena ou age sobre um ou vários registros | São poucos pares rótulo e valor de um item só → lista de detalhe, no corpo da página ou do Sheet |
| Listagem de sistema administrativo (chamados, contratos, colaboradores) | O secundário da linha não cabe → **Sheet** de detalhe ao clicar na linha (Guia 3) |
| | Fluxo por etapas ou status visual → **Kanban** |

**Parecidos:** Guia 3 (Sheet de detalhe), Guia 4 (ações por linha), Guia 8 (carregamento com Skeleton). Padrões da documentação antiga: Página de Listagem, Tabelas com Filtros, CRUD e Estados Vazios.

## Variantes

| Variante | Identificador | Quando usar |
|---|---|---|
| Espaçada | `spaced` (padrão) | Cada linha é um card, com borda e cantos arredondados e 8px entre linhas. Listagem principal da página |
| Dividida | `divided` | Linhas coladas, com uma linha divisória embaixo. Tabela densa, muitas linhas, tabela dentro de Sheet ou card, e toda tabela que empilha no celular |

O rodapé de paginação acompanha a variante da tabela: a paginação da tabela com a mesma variante.

**Zebra e Expansão: criar as duas** (decisão 13). Zebra (linhas alternadas) é uma opção da Table (`striped`), nas duas variantes: linhas pares com fundo `muted` a 30%, com o hover e a seleção por cima. Use em tabela larga, em que o olho perde a linha. Expansão (linha que abre o detalhe embaixo) será um recurso da Table, com regra própria nesta ficha quando for desenhada. Data Grid (edição na célula, colunas configuráveis) fica fora até um produto pedir.

## Tamanhos

A Table não tem tamanho, tem **densidade**:

| Densidade | Espaço na célula | Identificador | Quando usar |
|---|---|---|---|
| Confortável | 16px nos dois eixos | `comfortable` (padrão) | Listagens com poucas colunas, leitura |
| Compacta | 8px nos dois eixos | `compact` | Muitas colunas ou muitas linhas; o primeiro recurso antes de cortar coluna. Medido no ITSM: 9 colunas ganharam 96px |

Altura da área da tabela: uma altura máxima liga a rolagem vertical dentro dela, e o cabeçalho pode ficar fixo ao rolar. Use quando a tabela divide a tela com outro bloco que precisa continuar à vista.

## Especificação

**Anatomia**

1. Área da tabela: o contêiner (com rolagem vertical quando há altura máxima).
2. Cabeçalho: a linha de rótulos das colunas; o rótulo ordenável vira botão com seta.
3. Corpo: as linhas de dados, com as células.
4. Coluna de seleção (opcional): a primeira, com checkbox.
5. Coluna de ações (opcional): a última.
6. Rodapé de totais (opcional).
7. Legenda (opcional), abaixo da tabela.
8. Linha de estado (vazio ou erro), no lugar do corpo.
9. Faixa "Selecionar todos os N resultados" (opcional), acima da tabela.
10. Barra de seleção, flutuando no rodapé da tela.
11. Paginação, logo abaixo.

**Medidas**

| Medida | `comfortable` | `compact` | Origem |
|---|---|---|---|
| Padding da célula e do cabeçalho | 16px nos dois eixos | 8px nos dois eixos | `px-4 py-4` / `px-2 py-2` |
| Padding vertical da célula do corpo na `spaced` | 8px | 8px | `[&_tbody_td]:py-2` da variante, que vence o `py-4` da célula |
| Espaço entre linhas na `spaced` | 8px | 8px | `border-spacing-y-2` |
| Raio da linha na `spaced` | 8px nas pontas | 8px | `rounded-s-md` / `rounded-e-md` |
| Borda | 1px | 1px | `border-y`, `border-s`, `border-e` (`spaced`); `border-b` (`divided`) |
| Seta de ordenação | 16px, 4px do rótulo | | `gap-1` |
| Coluna de valores | largura mínima do bloco de números: 12 caracteres, ajustável | | `12ch` |
| Linha de estado | 160px de altura mínima (cresce com o conteúdo), ícone de 32px, 8px entre as partes, 8px acima da ação | | `h-40`, `size-8`, `gap-2`, `mt-2` |
| Legenda | 16px acima | | `mt-4` |
| Botão de ação na linha | 24px (`icon-xs`), área de toque de 44px | | Button |
| Faixa "selecionar todos" | padding 16px nas laterais e 8px em cima e embaixo, raio 8px, 8px entre as partes | | `px-4 py-2 rounded-md gap-x-2` |
| Barra de seleção | a 24px do fim da tela; largura no máximo a da tela menos 16px de cada lado; padding 24px nas laterais (16px abaixo de 640px) e 8px em cima e embaixo; raio 12px; 16px entre os blocos; separador de 32px de altura | | `bottom-6`, `max-w-[calc(100%-2rem)]`, `px-6 py-2`, `rounded-lg`, `gap-4`, `h-8 w-px` |
| Ação em lote | ícone de 20px em cima, rótulo embaixo, 4px entre eles; padding 8px nas laterais e 4px em cima e embaixo; raio 8px | | `size-5`, `gap-1`, `px-2 py-1`, `rounded-md` |
| Paginação | 10, 25, 50 e 100 por página (padrão 10); uma página vizinha de cada lado da atual; seletor de itens por página no tamanho `sm` | | Pagination |

**Cores por variante e estado**

| Parte e estado | `divided` | `spaced` |
|---|---|---|
| Fundo da linha | sem fundo | `--card` em cada célula |
| Borda | linha `--border` embaixo do cabeçalho e de cada linha (a última sem) | `--border` em volta de cada linha |
| Hover na linha | `--muted` a 50% | `--muted` a 50% nas células |
| Menu aberto na linha | `--muted` a 50% | `--muted` a 50% |
| Selecionada | `--muted` | `--muted` |
| Zebra (linhas pares) | `--muted` a 30% | `--muted` a 30% nas células |
| Cabeçalho fixo | `--background` | `--background` |
| Rodapé de totais | `--muted` a 50%, borda `--border` em cima | igual |

- Texto do cabeçalho: `--foreground`. Seta de coluna ordenável parada: `--muted-foreground`. Hover no cabeçalho ordenável: `--foreground` a 70%.
- Legenda: `--muted-foreground`.
- Linha de estado: ícone `--muted-foreground` (erro: `--destructive`), título `--foreground`, descrição `--muted-foreground`.
- Faixa "selecionar todos": fundo `--muted`.
- Barra de seleção: fundo `--background`, borda `--border`, sombra `--shadow-priority`. Ação em lote: texto `--foreground`, hover `--muted`.
- Foco (cabeçalho ordenável, ação em lote): contorno sólido de 2px em `--ring`, afastado 2px. Na Table rolável, o foco de linha fica 2px para dentro, para o contêiner não cortar a borda, como na Tree Table (decidido em 17/12/2026).

**Tipografia**

- Tabela: `text-body` (14px).
- Cabeçalho: 14px, peso 600, sem quebra de linha.
- Rodapé de totais: peso 500.
- Coluna de valores: algarismos de largura fixa (`tabular-nums`), alinhados à direita no bloco.
- Linha de estado: título 14px peso 500 (`text-label`); descrição `text-body`.
- Contador da barra de seleção: 14px peso 600. Rótulo da ação em lote: 12px peso 500 (`text-caption`).
- Contagem da paginação e legenda: `text-body` em `--muted-foreground`.

**Tempos e limites**

- Carregamento: Skeleton depois de 300ms (ficha do Skeleton), 5 linhas por padrão.
- Barra de seleção: entra com 200ms, subindo do rodapé com fade; sem animação com movimento reduzido.
- Empilhamento pela largura da caixa: limites de 576, 672 e 768px.

## Conteúdo

**Partes:** cabeçalho (com as células de cabeçalho), corpo (linhas e células), rodapé de totais opcional e legenda opcional.

- **Cabeçalho:** rótulo curto, substantivo, primeira letra maiúscula. Sem caixa alta. Não quebra linha.
- **Colunas:** só as essenciais para a tarefa. A primeira identifica o registro (número, nome).
- **Alinhamento: tudo centralizado**, cabeçalho e células, como o código já faz.
- **Dados quantitativos: coluna centralizada, valores alinhados.** Nas colunas de dados quantitativos (valores, quantidades, totais, percentuais), a coluna continua centralizada e os números ficam alinhados à direita entre si, num bloco que continua centralizado na coluna, com algarismos de mesma largura e o total na mesma régua. Exemplo: R$ 100,00 / R$ 1.500,00 / R$ 100.000,00 com as vírgulas uma embaixo da outra. Todas as células da coluna e o total usam o mesmo bloco de valor, com a mesma largura mínima (padrão 12 caracteres), larga o bastante para o maior valor.
- **Texto longo** na célula: corta com reticências e mostra o texto inteiro no tooltip, ou no Sheet de detalhe.
- **Célula sem valor:** em coluna de texto, "Não informado". Em coluna de número ou valor, um traço, com "Sem valor" para o leitor de tela. Zero nunca vira traço: zero é 0 ou 0,00.
- **Status** na célula usa Badge, com texto na cor `-ink` (decisão 6).

### Ordenação

- Só nas colunas em que ordenar ajuda a tarefa (data, número, nome, status). Não ponha em todas.
- O cabeçalho ordenável vira botão, com a seta ao lado do rótulo. Ciclo por clique: crescente, decrescente, sem ordem.
- Seta dupla cinza na coluna ordenável parada; seta para cima ou para baixo na coluna ativa. Uma coluna ativa por vez.
- Lista paginada no servidor ordena no servidor, sobre todos os resultados. Nunca ordene só a página visível.

### Seleção

- Checkbox na primeira coluna, e no cabeçalho um checkbox que marca todos, com o estado "alguns" (traço) quando a seleção é parcial.
- "Marcar todos" vale para os itens **visíveis** (a página atual). Quando a ação em lote aceita todos os resultados, uma faixa acima da tabela oferece "Selecionar todos os N resultados" (decisão 13). Selecionados todos, a faixa diz isso e oferece "Limpar seleção".
- Com um ou mais selecionados, aparece a **barra de seleção**, flutuando no rodapé da tela: contador ("3 selecionados"), as ações em lote e o X "Limpar seleção". A barra é a [Bulk Actions Bar](bulk-actions-bar.md): um desenho só, com o anúncio e o foco dela (decidido em 17/12/2026).
- Ações em lote: ícone em cima e rótulo embaixo. Excluir em lote abre Alert Dialog.
- Só ponha seleção quando há ação em lote.

### Ações por linha

Dois formatos, na última coluna:

| Formato | Quando usar |
|---|---|
| Botões só com ícone, `ghost`, tamanho `icon-xs` (24), **com tooltip** | Até 2 ações frequentes, que a pessoa usa em quase toda linha (Editar, Ver) |
| **Dropdown Menu** no botão "…" | 3 ou mais ações, ou ações raras (Guia 4) |

- Pode combinar: 1 ou 2 ícones e o "…" com o resto.
- Excluir na linha como botão: **Perigo secundário** (`destructive-secondary`). No Dropdown Menu: item `destructive`, por último.
- Clicar na linha toda pode abrir o Sheet de detalhe (documentação antiga). Nesse caso, os botões da linha não disparam o clique da linha.
- **Context Menu** (botão direito na linha) é atalho e repete as ações do "…", nunca é o único caminho (Guia 4).

### Paginação

- Use a **paginação da tabela** do DS, nunca monte o rodapé à mão. Ela traz contagem, seletor de itens por página, elipse e o desenho de cada variante.
- Contagem em texto: "Mostrando 1 a 10 de 124 resultados". O "resultados" muda para o que é contado ("tickets", "colaboradores"). Sem travessão.
- Itens por página: um Select com 10, 25, 50 e 100. Padrão 10.
- Elipse quando as páginas não cabem: primeira, última e uma vizinha de cada lado da atual.
- Lista curta, que cabe numa página: sem paginação (documentação antiga).
- Variante `spaced`: o rodapé é um card compacto. Variante `divided`: faixa com linha em cima, contagem à esquerda e controles à direita.

### Sem rolagem horizontal

Regra da documentação antiga: **a tabela não rola de lado.** Se as colunas não cabem:
1. **Priorizar:** fica só o essencial para a tarefa.
2. **Densidade compacta** (`compact`).
3. **Realocar:** o secundário vai para o tooltip ou para o Sheet de detalhe.
4. **Empilhar:** em caixa estreita, cada linha vira um cartão (ver "Responsivo").
5. Se ainda não cabe, a tela pede outra abordagem (cards, agrupamento), não uma tabela mais larga.

## Posição

- Acima da tabela: busca à esquerda, filtros rápidos, "Filtros" que abre o Sheet de filtros, e a contagem de resultados (padrão Tabelas com Filtros).
- A ação principal da página ("Novo chamado") fica no cabeçalho da página, à direita, não dentro da tabela.
- Ações por linha na última coluna. Seleção na primeira.
- Paginação logo abaixo da tabela.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Linhas no fundo do card (`spaced`) ou com divisória (`divided`) | Sempre |
| Hover na linha | Fundo um tom acima | Ponteiro em cima |
| Menu aberto | A linha fica com o fundo do hover enquanto o "…" está aberto | Dropdown Menu aberto na linha |
| Selecionada | Fundo `muted` | Checkbox marcado |
| Carregando | **Skeleton** no lugar do corpo, com o cabeçalho real e a mesma altura de linha dos dados | Primeira carga, troca de página ou filtro |
| Vazio | Linha de estado com o **Empty** `section`: ícone, título específico, descrição e ação (decidido em 17/12/2026) | Ver os tipos abaixo |
| Erro | Linha de estado no tipo erro: ícone na cor de erro, o que houve e "Tentar novamente" | Os dados não carregaram |

**Tipos de vazio** (padrão Estados Vazios):
- **Primeiro acesso:** "Nenhum chamado ainda", com a ação de criar.
- **Sem resultado:** diz o que foi buscado e oferece "Limpar filtros".
- **Sem permissão:** diz que a pessoa não tem acesso e a quem pedir.

Título nunca genérico ("Sem dados").

## Carregamento

- Primeira carga e troca de página ou filtro: Skeleton no corpo, com 5 linhas por padrão, na altura da linha de dados, para a tabela não encolher e saltar quando o dado chega.
- Cabeçalho, filtros e paginação já carregados continuam na tela (padrão Loading State).
- Uma região de anúncio avisa o leitor de tela que está carregando; o Skeleton em si fica escondido dele.
- Ação na linha que chama o servidor: o botão da linha mostra o carregamento (Guia 8); o resto da tabela continua usável.

## Comportamento

- **Teclado:** Tab passa pelos cabeçalhos ordenáveis, checkboxes e botões das linhas. Enter e Espaço ordenam e acionam.
- **Ordenação** em memória respeita a ordem alfabética do português, com números em ordem natural.
- **Trocar o tamanho da página** volta para a página 1.
- **Seleção:** trocar de página **mantém** o que foi marcado, com o contador ("3 selecionados"); mudar filtro ou busca **limpa**, porque o conjunto mudou; o X da barra limpa sempre (decisão 13).

## Responsivo

- **No celular (abaixo de 768px),** a tabela da página empilha: o cabeçalho some e cada linha vira um cartão com rótulo à esquerda e valor à direita. Exige a variante `divided` e o rótulo em cada célula (`data-label`).
- **Dentro de Sheet, painel ou coluna estreita,** empilha pela largura da caixa, não da tela. Três limites: 576, 672 e 768px. Meça a largura mínima da sua tabela e escolha o primeiro limite acima dela.
- No cartão empilhado, as colunas secundárias podem sair.
- Paginação no celular: "Anterior" e "Próximo" viram só a seta.
- Barra de seleção abaixo de 640px: duas linhas, contador e X em cima, ações embaixo.
- Botões de linha (24px) ficam dentro de uma área de toque de 44px.

## Acessibilidade

- Cabeçalho de coluna sempre presente, mesmo que a tabela empilhe (ele vira o `data-label` do cartão).
- Coluna ordenada anunciada pelo leitor de tela (`aria-sort`: `ascending`, `descending` ou `none`).
- **Botão só com ícone na linha: tooltip obrigatório.** O nome acessível começa pelo texto do tooltip e diz o item ("Editar chamado 123"): tooltip "Editar" e `aria-label="Editar chamado 123"` (o `aria-label` vence o tooltip no nome).
- Checkbox de cada linha com nome que identifica o registro.
- Carregamento anunciado por região de anúncio; Skeleton escondido do leitor de tela.
- Barra de seleção é uma barra de ferramentas (`role="toolbar"`) com nome ("Ações da seleção"). A faixa "selecionar todos" é `role="status"`.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Cortar coluna secundária e levar o detalhe para o Sheet | Tabela com rolagem lateral |
| Paginação da tabela com a mesma variante | Rodapé de paginação montado à mão, sem elipse |
| "Mostrando 1 a 10 de 124 tickets" | Contagem com traço entre os números, ou só "124 itens" |
| "…" com Dropdown Menu para 3 ou mais ações | Cinco ícones soltos em cada linha |
| Ícone de lápis com tooltip "Editar" | Ícone sem tooltip |
| Skeleton com a altura da linha real | Spinner no meio da tela inteira |
| "Nenhum resultado para \"rede\"" com "Limpar filtros" | "Sem dados" |
| Empilhar no celular, com rótulo em cada valor | Encolher a tabela até a fonte ficar ilegível |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/table.tsx`. O rodapé de paginação é o `TablePagination`, em `registry/cit/ui/pagination.tsx`.

Partes: `Table`, `TableHeader`, `TableHead`, `TableBody`, `TableRow`, `TableCell`, `TableFooter`, `TableCaption`, `TableSkeleton`, `TableStateRow`, `TableSelectAllBanner`, `TableSelectionBar`, `TableSelectionAction` e o hook `useRowSelection`.

| Prop | Parte da regra |
|---|---|
| `variant` (`Table` e `TablePagination`) | `spaced` (padrão) ou `divided` |
| `density` | `comfortable` (padrão) ou `compact` |
| `striped` | zebra |
| `maxHeight` | altura máxima, liga a rolagem vertical (ex.: 320 ou "60vh") |
| `stickyHeader` | cabeçalho fixo ao rolar |
| `stackOnMobile` | empilha abaixo de 768px de tela (com `divided` e `data-label` nas células) |
| `stackOnNarrow` | empilha pela largura da caixa: `"xl"` (576), `"2xl"` (672), `"3xl"` (768); `true` é `"xl"` |
| `numeric` e `valueWidth` (`TableCell`) | a coluna de valores; `valueWidth` padrão `12ch` |
| `sortDirection` (`TableHead`) | `"asc"`, `"desc"` ou `null`; vira `aria-sort` |
| `rowClassName` (`TableSkeleton`) | a altura da linha real |
| `variant="error"` (`TableStateRow`) | a linha de estado de erro |
| `itemLabel` (`TablePagination`) | o que é contado ("tickets"); padrão "resultados" |

- Seleção: o `useRowSelection` mantém a seleção entre páginas e limpa quando muda o `resetKey` (passe nele a busca e os filtros); o `allResults` liga a faixa `TableSelectAllBanner`.
- Botão de linha: `<Button variant="ghost" size="icon-xs" tooltip="Editar" aria-label="Editar chamado 123">`.
- O empilhamento usa o `@utility table-stack`, que vem no `css` do item do registry.

```tsx
<Table variant="divided" density="compact" stackOnMobile>
  <TableHeader>
    <TableRow>
      <TableHead sortDirection="asc" onSort={ordenar}>Abertura</TableHead>
      <TableHead>Total</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell data-label="Abertura">12/11/2026</TableCell>
      <TableCell data-label="Total" numeric>R$ 1.500,00</TableCell>
    </TableRow>
  </TableBody>
</Table>
<TablePagination variant="divided" itemLabel="tickets" … />
```

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Linha que expande** (decisão 13): ainda não existe no código. *Decidido em 17/12/2026: fica fora até um produto pedir; aí o PX desenha.*
- **Empilhar no celular** só funciona com `divided` e `data-label`; com `spaced` não há aviso. Vale travar no tipo ou avisar. *Decidido em 17/12/2026: só avisar, sem travar no tipo.*
- **Barra de seleção:** a `TableSelectionBar` dá lugar à `BulkActionsBar` (decidido em 17/12/2026). Falta trocar.
- **Linha de estado:** a `TableStateRow` passa a usar o Empty `section` (decidido em 17/12/2026). Falta trocar o desenho próprio dela.
- **Nome acessível** do checkbox na linha não inclui o registro; hoje depende de quem monta.
