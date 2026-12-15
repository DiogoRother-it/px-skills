# Table

**Para que serve:** mostrar registros da mesma entidade em linhas e colunas, para comparar, ordenar, selecionar e agir sobre eles.
**Status:** `beta` · **Código:** `registry/cit/ui/table.tsx` (rodapé de paginação em `registry/cit/ui/pagination.tsx`, `TablePagination`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Vários registros com os mesmos campos, que a pessoa compara | Cada item tem mais contexto visual que dados (imagem, texto longo) → **Card**, em lista ou grade |
| A pessoa busca, filtra, ordena ou age sobre um ou vários registros | São poucos pares rótulo e valor de um item só → lista de detalhe, no corpo da página ou do Sheet |
| Listagem de sistema administrativo (chamados, contratos, colaboradores) | O secundário da linha não cabe → **Sheet** de detalhe ao clicar na linha (Guia 3) |
| | Fluxo por etapas ou status visual → **Kanban** |

**Parecidos:** Guia 3 (Sheet de detalhe), Guia 4 (ações por linha), Guia 8 (carregamento com Skeleton). Padrões da documentação antiga: Página de Listagem, Tabelas com Filtros, CRUD e Estados Vazios.

## Variantes

| Variante | Nome no código | Quando usar |
|---|---|---|
| Espaçada | `spaced` (padrão) | Cada linha é um card, com borda e cantos arredondados e 8px entre linhas. Listagem principal da página |
| Dividida | `divided` | Linhas coladas, com uma linha divisória embaixo. Tabela densa, muitas linhas, tabela dentro de Sheet ou card, e toda tabela que empilha no celular |

O rodapé de paginação acompanha a variante da tabela: `TablePagination` com o mesmo `variant`.

**Zebra e Expansão: criar as duas** (decisão da UX, 2026-11-26). Zebra (linhas alternadas) como opção da Table; Expansão (linha que abre o detalhe embaixo) como recurso da Table, com regra própria nesta ficha quando for desenhada. Data Grid (edição na célula, colunas configuráveis) fica fora até um produto pedir.

## Tamanhos

A Table não tem tamanho, tem **densidade** (`density`):

| Densidade | Espaço na célula | Nome no código | Quando usar |
|---|---|---|---|
| Confortável | 16px nos dois eixos | `comfortable` (padrão) | Listagens com poucas colunas, leitura |
| Compacta | 8px nos dois eixos | `compact` | Muitas colunas ou muitas linhas; o primeiro recurso antes de cortar coluna. Medido no ITSM: 9 colunas ganharam 96px |

Altura da área da tabela: `maxHeight` liga a rolagem vertical dentro dela, e `stickyHeader` fixa o cabeçalho ao rolar. Use quando a tabela divide a tela com outro bloco que precisa continuar à vista.

## Conteúdo

**Partes:** cabeçalho (`TableHeader`, `TableHead`), corpo (`TableBody`, `TableRow`, `TableCell`), rodapé de totais opcional (`TableFooter`) e legenda opcional (`TableCaption`).

- **Cabeçalho:** rótulo curto, substantivo, primeira letra maiúscula. Sem caixa alta. Não quebra linha.
- **Colunas:** só as essenciais para a tarefa. A primeira identifica o registro (número, nome).
- **Alinhamento: tudo centralizado**, cabeçalho e células, como o código já faz (decisão da UX, 2026-11-26). **Exceção: colunas de valores financeiros ou comparativos** (preço, total, saldo): os números ficam alinhados à direita entre si, num bloco que continua centralizado na coluna, com algarismos de mesma largura e o total na mesma régua. Exemplo: R$ 100,00 / R$ 1.500,00 / R$ 100.000,00 com as vírgulas uma embaixo da outra.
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
- "Marcar todos" vale para os itens **visíveis** (a página atual). Quando a ação em lote aceita todos os resultados, uma faixa acima da tabela oferece "Selecionar todos os N resultados" (decisão da UX, 2026-11-26).
- Com um ou mais selecionados, aparece a **barra de seleção** (`TableSelectionBar`), flutuando no rodapé da tela: contador ("3 selecionados"), as ações em lote e o X "Limpar seleção".
- Ações em lote (`TableSelectionAction`): ícone em cima e rótulo embaixo. Excluir em lote abre Alert Dialog.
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

- Use o **`TablePagination`**, nunca monte o rodapé à mão. Ele traz contagem, seletor de itens por página, elipse e o desenho de cada variante.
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
| Carregando | **Skeleton** no lugar do corpo (`TableSkeleton`), com o cabeçalho real e a mesma altura de linha dos dados | Primeira carga, troca de página ou filtro |
| Vazio | Linha de estado (`TableStateRow`), centralizada: ícone, título específico, descrição e ação | Ver os tipos abaixo |
| Erro | Linha de estado com `variant="error"`: ícone na cor de erro, o que houve e "Tentar novamente" | Os dados não carregaram |

**Tipos de vazio** (padrão Estados Vazios):
- **Primeiro acesso:** "Nenhum chamado ainda", com a ação de criar.
- **Sem resultado:** diz o que foi buscado e oferece "Limpar filtros".
- **Sem permissão:** diz que a pessoa não tem acesso e a quem pedir.

Título nunca genérico ("Sem dados").

## Carregamento

- Primeira carga e troca de página ou filtro: Skeleton no corpo, com 5 linhas por padrão. Passe a altura da linha de dados (`rowClassName`) para a tabela não encolher e saltar quando o dado chega.
- Cabeçalho, filtros e paginação já carregados continuam na tela (padrão Loading State).
- Uma região de anúncio avisa o leitor de tela que está carregando; o Skeleton em si fica escondido dele.
- Ação na linha que chama o servidor: o botão da linha mostra o carregamento (Guia 8); o resto da tabela continua usável.

## Comportamento

- **Teclado:** Tab passa pelos cabeçalhos ordenáveis, checkboxes e botões das linhas. Enter e Espaço ordenam e acionam.
- **Ordenação** em memória respeita a ordem alfabética do português, com números em ordem natural.
- **Trocar o tamanho da página** volta para a página 1.
- **Seleção:** trocar de página **mantém** o que foi marcado, com o contador ("3 selecionados"); mudar filtro ou busca **limpa**, porque o conjunto mudou; o X da barra limpa sempre (decisão da UX, 2026-11-26).

## Responsivo

- **No celular (abaixo de 768px),** a tabela da página empilha: o cabeçalho some e cada linha vira um cartão com rótulo à esquerda e valor à direita (`stackOnMobile`). Exige a variante `divided` e o rótulo em cada célula (`data-label`).
- **Dentro de Sheet, painel ou coluna estreita,** empilha pela largura da caixa, não da tela (`stackOnNarrow`). Três limites: 576, 672 e 768px. Meça a largura mínima da sua tabela e escolha o primeiro limite acima dela.
- No cartão empilhado, as colunas secundárias podem sair.
- Paginação no celular: "Anterior" e "Próximo" viram só a seta.
- Barra de seleção abaixo de 640px: duas linhas, contador e X em cima, ações embaixo.
- Botões de linha (24px) ficam dentro de uma área de toque de 44px.

## Acessibilidade

- Cabeçalho de coluna sempre presente, mesmo que a tabela empilhe (ele vira o `data-label` do cartão).
- Coluna ordenada anunciada pelo leitor de tela (crescente, decrescente ou sem ordem).
- **Botão só com ícone na linha: tooltip obrigatório.** O nome acessível começa pelo texto do tooltip e diz o item ("Editar chamado 123").
- Checkbox de cada linha com nome que identifica o registro.
- Carregamento anunciado por região de anúncio; Skeleton escondido do leitor de tela.
- Barra de seleção é uma barra de ferramentas com nome ("Ações da seleção").

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Cortar coluna secundária e levar o detalhe para o Sheet | Tabela com rolagem lateral |
| `TablePagination` com o mesmo `variant` da tabela | Rodapé de paginação montado à mão, sem elipse |
| "Mostrando 1 a 10 de 124 tickets" | Contagem com traço entre os números, ou só "124 itens" |
| "…" com Dropdown Menu para 3 ou mais ações | Cinco ícones soltos em cada linha |
| Ícone de lápis com tooltip "Editar" | Ícone sem tooltip |
| Skeleton com a altura da linha real | Spinner no meio da tela inteira |
| "Nenhum resultado para \"rede\"" com "Limpar filtros" | "Sem dados" |
| Empilhar no celular, com rótulo em cada valor | Encolher a tabela até a fonte ficar ilegível |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: texto de 14px; cabeçalho em peso 600, sem quebra de linha; espaço na célula de 16px (`comfortable`) ou 8px (`compact`); 8px entre as linhas na variante `spaced`, com cantos `rounded-md`. Seta de ordenação de 16px, 4px do rótulo. Linha de estado com 160px de altura e ícone de 32px. Barra de seleção a 24px do fim da tela, com no máximo a largura da tela menos 16px de cada lado. Paginação: 10, 25, 50 e 100 por página, uma página vizinha de cada lado da atual, 16px entre os blocos.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Status:** o `component-status.md` diz "sem sorting/paginação, aguarda TanStack". O código já tem `useTableSort`, `useTablePagination` e `TablePagination`, sem TanStack. A documentação antiga também diz que a ordenação e a seleção usam TanStack. Atualizar (item 3.5).
- **Zebra, Table com Expansão e Data Grid:** citados na documentação antiga, não existem no código. Tirar da documentação ou criar, conforme a UX decidir.
- **Rolagem horizontal:** a documentação proíbe, mas o contêiner da tabela tem `overflow-x-auto` como rede de segurança. Manter só como rede, sem desenho que dependa dela.
- **Alinhamento:** tudo centralizado no código. A UX decide se número vai à direita e texto à esquerda.
- **Empilhar no celular** só funciona com `divided` e `data-label`; com `spaced` não há aviso. Vale travar no tipo ou avisar.
- **Seleção** marca só os visíveis; não há "selecionar todos os resultados".
- **Nome acessível** de botão e checkbox na linha não inclui o registro; hoje depende de quem monta.

Das decisões da UX de 2026-11-26:
- Criar a opção de zebra e o recurso de linha que expande.
- Manter o centralizado e criar o alinhamento de valores (números à direita entre si, bloco centralizado, algarismos tabulares, total na mesma régua).
- Faixa "Selecionar todos os N resultados" quando a ação em lote aceitar.
- Seleção mantida ao trocar de página e limpa ao mudar filtro ou busca.

Das regras validadas em 2026-11-26:
- Botão só com ícone aceita um nome acessível mais longo que o tooltip, que começa pelo texto dele ("Mais ações do chamado 123").
