# Table

**Para que serve:** mostrar registros da mesma entidade em linhas e colunas, para comparar, ordenar, selecionar e agir sobre eles.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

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

**Formatos:** Tabela (o padrão desta ficha) e Cartões, sobre os mesmos dados, com a mesma seleção, ordenação, paginação e estados. A tela troca de formato por um seletor ao lado do título (ver "Formato Cartões", decidido em 20/12/2026).

**Zebra e Expansão: criar as duas** (decisão 13). Zebra (linhas alternadas) é uma opção da Table (`striped`), nas duas variantes: linhas pares com fundo `muted` a 30%, com o hover e a seleção por cima. Use em tabela larga, em que o olho perde a linha. Expansão (linha que abre o detalhe embaixo) fica fora até um produto pedir; aí o PX desenha a regra nesta ficha (decidido em 17/12/2026). Até lá, o detalhe do registro abre no Sheet. Data Grid (edição na célula, colunas configuráveis) fica fora até um produto pedir.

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
| Botões da coluna de ações | 32px (`icon-sm`), 8px entre eles, área de toque de 44px abaixo de 768px | | Button |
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
| Menu aberto na linha (o "⋮" ou o botão direito) | `--muted` a 50% | `--muted` a 50% nas células (corrigido em 21/12/2026) |
| Selecionada | `--muted` | `--muted` nas células, por cima do hover e da zebra (corrigido em 21/12/2026) |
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

Na última coluna, **a coluna de ações** (decidido em 22/12/2026, no modelo do ITSM):

| Parte | Como fica |
|---|---|
| Cabeçalho | Rótulo visível **"Ações"**, centralizado |
| CTA da linha | **Um só por linha**, sempre à vista e sempre o primeiro: a ação mais usada (Ver, Abrir, Editar). Button Primário (`default`) só com ícone, `icon-sm` (32px), **com tooltip** |
| Secundária | Depois do CTA, no máximo uma ação à vista: Button Secundário só com ícone, `icon-sm` (32px), com tooltip. Se for Excluir, Perigo secundário (`destructive-secondary`), que abre Alert Dialog |
| Mais ações | Por último, o botão "⋮" (três pontos na vertical), Button Secundário só com ícone, `icon-sm` (32px), com tooltip "Mais ações", que abre o Dropdown Menu com as outras ações (Guia 4) |
| Espaço entre os botões | 8px |
| Posição | Presa à direita: continua à vista quando a tabela rola de lado. O mesmo fundo das outras células da linha, inclusive no hover e na linha selecionada |

**Ordem: CTA, secundária, "⋮"** (decidido em 22/12/2026, depois de pesquisa de mercado). Na linha, a ação mais importante vem primeiro, da esquerda para a direita, e o "⋮" fica sempre no fim.

> [!important] **Por que aqui o CTA vem primeiro, se nos formulários ele fica à direita?**
> São duas situações diferentes, com duas regras:
> - **Rodapé de formulário, Dialog, Sheet e cabeçalho da página:** uma fila de botões **com texto** que **encerra uma tarefa** (Cancelar, Salvar). A pessoa lê, decide e termina no fim da fila, à direita. Ali o CTA fica por último, à direita (ficha do Button).
> - **Ações de um item** (linha da tabela, cartão do formato Cartões): botões **só com ícone** que **começam uma tarefa** sobre aquele registro (Ver, Editar). A pessoa procura a ação mais usada, então ela vem primeiro, sempre no mesmo lugar em todas as linhas. O "⋮" não é uma ação: é o menu com as outras, e fica sempre no fim.
>
> É o que fazem Carbon, PatternFly, Cloudscape, SAP Fiori, Wix e Pega: nenhum deles põe o CTA à direita das secundárias na linha da tabela, e todos põem o "Mais" por último.

| A linha tem, além do CTA | Fica assim |
|---|---|
| Nada | CTA |
| Uma ação | CTA · secundária. Sem "⋮": uma ação sozinha não vai para o menu, para não custar um clique a mais |
| Duas ou mais | CTA · "⋮", ou CTA · secundária · "⋮" com a mais usada à vista. O "⋮" só aparece com pelo menos duas ações dentro |

- **Posições fixas:** a coluna reserva o espaço de cada posição usada na tabela, alinhado à esquerda dentro da coluna. A linha sem secundária ou sem "⋮" deixa o espaço vazio, e o CTA cai na mesma coluna em todas as linhas.
- Nunca mais de um botão Primário na linha, e nunca mais de uma secundária à vista.
- Excluir, quando está no "⋮", é item `destructive`, por último. Nos dois casos, abre Alert Dialog.
- Clicar na linha toda pode abrir o Sheet de detalhe (documentação antiga). Nesse caso, os botões da linha não disparam o clique da linha.
- **Context Menu** (botão direito na linha) é atalho e repete as ações do "⋮", nunca é o único caminho (Guia 4).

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
| Menu aberto | A linha fica com o fundo do hover enquanto o "⋮" está aberto | Dropdown Menu aberto na linha |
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
- Os botões da coluna de ações (32px) ficam dentro de uma área de toque de 44px abaixo de 768px.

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
| CTA, a secundária e o "⋮" nessa ordem | Cinco ícones soltos em cada linha, ou dois botões Primários |
| Uma ação extra sozinha à vista | Um "⋮" com uma ação só dentro |
| Ícone de lápis com tooltip "Editar" | Ícone sem tooltip |
| Skeleton com a altura da linha real | Spinner no meio da tela inteira |
| "Nenhum resultado para \"rede\"" com "Limpar filtros" | "Sem dados" |
| Empilhar no celular, com rótulo em cada valor | Encolher a tabela até a fonte ficar ilegível |

## Formato Cartões

A Table tem dois formatos sobre os mesmos dados: **Tabela** (linhas e colunas, o resto desta ficha) e **Cartões**, em que cada registro é um cartão de largura cheia com três faixas (decidido em 20/12/2026). Nasceu da Listagem de tickets do ITSM. Não é o [Record Cards](record-cards.md): aquele é a grade de cartões para tela estreita, sem seleção em lote.

### Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa trabalha a fila registro a registro e cada um tem contexto que não cabe numa linha (o caminho "Serviço › Atividade", um resumo, indicadores) | A pessoa compara muitos registros coluna a coluna → formato **Tabela** |
| A mesma tela precisa dos dois jeitos de ler, e a pessoa escolhe | Poucos campos e uma ou duas ações, em grade, sem seleção → **Record Cards** |
| A fila tem estados que pedem ação (vencido, a vencer) e eles precisam saltar aos olhos | Fluxo por etapas → **Kanban** |

### O que os dois formatos dividem

Os dois formatos são a mesma Table, e a troca de formato não perde nada (decidido em 20/12/2026):

- **Seleção:** o mesmo conjunto de marcados. No formato Cartões, cada cartão tem o checkbox no começo da faixa 1, e o "marcar todos da página" fica numa linha acima da lista, à esquerda, porque não há cabeçalho.
- **Barra de seleção:** a mesma [Bulk Actions Bar](bulk-actions-bar.md), com as mesmas ações em lote.
- **Ordenação:** o mesmo campo e a mesma direção. No formato Cartões, sem cabeçalho de coluna, a ordem é escolhida no "Ordenar por", um botão secundário `sm` com menu, na mesma linha do "marcar todos", à direita.
- **Paginação:** a mesma paginação da tabela, variante `spaced`, logo abaixo.
- **Estados:** carregando, vazio, sem resultado e erro, com os mesmos textos (ver "Estados" abaixo).

### O seletor de formato

- Fica ao lado do título da página, à direita dele: um **Toggle Group** com dois itens só com ícone, Tabela (ícone de tabela) e Cartões (ícone de cartões empilhados), cada um com tooltip ("Tabela", "Cartões"). Nome do grupo para o leitor de tela: "Formato da lista".
- A ordem dos itens é fixa, Tabela e depois Cartões, seja qual for o formato inicial.
- **O produto escolhe com qual formato a tela abre.** Depois, vale a escolha da pessoa, guardada no navegador por tela (uma chave por tela, como "chamados:formato") (decidido em 20/12/2026).
- No celular o seletor continua, e a pessoa escolhe o formato; a Tabela rola de lado (decidido em 20/12/2026).
- Acima dos cartões, numa linha: "Marcar todos" à esquerda e "Ordenar por" à direita. O seletor mostra sempre Tabela e depois Cartões. O menu do botão direito no cartão é do produto (confirmado em 20/12/2026).

### Especificação do cartão

**Anatomia**

1. Lista: os cartões empilhados, um por linha.
2. Cartão: superfície clicável, com a borda lateral de 4px.
3. Faixa 1, identificação: seleção, ícone de prioridade (opcional), identificador como link, contexto em níveis ("Serviço › Atividade"), meta opcional com ícones pequenos e divisores finos e, na ponta direita, o status (ponto e rótulo).
4. Faixa 2, campos: colunas de largura fixa, iguais em todos os cartões da página, cada campo com rótulo pequeno sobre o valor; uma coluna flexível fica com a sobra; no fim, a coluna fixa das ações.
5. Ações: na ordem da linha da Tabela: o primário só com ícone (o CTA, "Ver"), a secundária, se houver, e o "⋮" com o menu.
6. Faixa 3, rodapé (opcional): uma linha com um texto cortado à esquerda e indicadores pequenos à direita.

**Medidas**

| Medida | Valor | Origem |
|---|---|---|
| Largura do cartão | a da lista inteira | |
| Espaço entre cartões | 8px | `gap-2` |
| Borda | 1px; a lateral esquerda sempre 4px | `border`, `border-l-4` |
| Raio | 8px | `rounded-md` |
| Faixa 1 | 32px de altura, 16px nas laterais, 8px entre os itens | `h-8`, `px-4`, `gap-x-2` |
| Divisor da faixa 1 | 1px de largura, 16px de altura | `w-px`, `h-4` |
| Ícones da faixa 1 (prioridade, meta, seta do contexto) | 16px, 8px do texto | `size-4`, `gap-2` |
| Ponto do status | 8px, redondo, 8px do rótulo | `size-2`, `gap-2` |
| Faixa 2 a partir de 1024px | 56px de altura, 16px nas laterais, 16px entre colunas | `h-14`, `px-4`, `gap-x-4` |
| Colunas da faixa 2 | larguras fixas em múltiplos de 8px, a mesma lista para todos os cartões da página; a coluna flexível perto do fim; a das ações por último, com largura fixa | molde de colunas da lista |
| Coluna das ações | botões de 32px (`icon-sm`), 8px entre eles; largura fixa que cabe o maior conjunto de botões da página | Button |
| Faixa 3 | 40px de altura mínima, 16px nas laterais, 16px entre o texto e os indicadores, linha de 1px em cima | `min-h-10`, `px-4`, `gap-4`, `border-t` |

Exemplo de molde, do ITSM: 152, 208, 160 e 144px, a coluna flexível e 112px para as ações (três botões de 32px e dois espaços de 8px). A largura das ações é fixa de propósito: com largura automática, o cartão com um botão a mais desalinhava todas as colunas.

**Cores por parte e estado**

| Parte e estado | Token |
|---|---|
| Fundo do cartão | `--card` |
| Borda (e a lateral, quando não há estado) | `--border` |
| Sombra | `--shadow-card` |
| Hover | borda `--primary` a 60% e sombra `--shadow-priority` (a lateral de estado mantém a cor) |
| Foco | contorno de 2px em `--ring`, afastado 2px |
| Selecionado | fundo `--muted`, como a linha selecionada da Tabela (decidido em 20/12/2026) |
| Lateral `destructive` (vencido) | `--destructive` |
| Lateral `warning` (a vencer) | `--warning` |
| Identificador | `--primary-ink`, sublinhado (decidido em 21/12/2026) |
| Contexto: níveis de cima e seta | `--muted-foreground` |
| Contexto: último nível | `--foreground` |
| Meta e divisor | `--muted-foreground` e `--border` |
| Rótulo do status | `--foreground` |
| Ponto do status | `--muted-foreground` (neutro), `--info`, `--success`, `--warning` ou `--destructive` |
| Rótulo do campo | `--muted-foreground` |
| Valor do campo | `--foreground`; campo vazio em `--muted-foreground` |
| Fundo da faixa 3 | `--muted` a 50% |
| Lista | sobre o fundo `--page` da tela |

**Tipografia**

- Faixa 1: 12px (`text-caption`). Identificador: 14px peso 600, algarismos de mesma largura. Último nível do contexto: peso 600. Rótulo do status: peso 500.
- Faixa 2: rótulo 12px; valor 12px peso 500. O campo que identifica a pessoa ou o objeto (o solicitante, por exemplo): valor 14px peso 600. Como no ITSM (decidido em 20/12/2026).
- Faixa 3: 12px, uma linha só.

### Conteúdo do cartão

- **Status:** no formato Cartões, ponto de 8px na cor do status e o rótulo escrito por extenso, na ponta direita da faixa 1. No formato Tabela, o status continua no **Badge** (decidido em 20/12/2026).
- **Borda lateral de estado:** opcional, 4px, só para estado que pede ação: `destructive` (vencido) e `warning` (a vencer). Sem estado, a lateral fica na cor da borda (decidido em 20/12/2026). **Nunca é o sinal único:** o estado também aparece escrito no cartão (o texto do prazo, por exemplo, "Venceu há 2 h").
- **Campos:** os mesmos em todos os cartões da página e na mesma ordem, para a mesma informação cair sempre no mesmo lugar. Rótulo curto. Valor de uma linha, cortado com reticências, com o texto inteiro no tooltip. Sem valor: "Não informado".
- **Ações:** a mesma ordem da linha do formato Tabela: um primário só por cartão, só com ícone e tooltip; depois, no máximo uma secundária à vista; por último, o "⋮", com o mesmo menu da linha. O "⋮" só aparece com pelo menos duas ações dentro.
- **Rodapé:** um texto de uma linha (um resumo ou a descrição) e indicadores pequenos (anexos, vínculos) com nome para o leitor de tela. Se o rodapé aparece, e se os indicadores ficam nele ou na ponta direita da primeira faixa, é escolha do PX para o produto (decidido em 20/12/2026). Sem texto nem indicador, o rodapé não aparece.
- O que é do produto (o significado do prazo, do resumo, dos indicadores) entra nos espaços: o DS fixa a forma, não o negócio.

### Estados do formato Cartões

| Estado | Como fica |
|---|---|
| Carregando | Cartões de esqueleto com a altura dos reais (faixa 1 de 32px e faixa 2 de 56px), 5 por padrão, escondidos do leitor de tela; o "marcar todos", o "Ordenar por" e a paginação continuam na tela |
| Vazio, sem resultado e sem permissão | O **Empty** `section` numa caixa com a borda, o raio e a sombra do cartão, com os mesmos textos e ações do formato Tabela |
| Erro | O mesmo, com o ícone em `--destructive` e "Tentar novamente" |

### Comportamento do cartão

- **O cartão inteiro é clicável** e abre o detalhe. Ele recebe foco pelo Tab, e o Enter abre.
- Os controles de dentro (seleção, identificador, botões, "⋮") são alcançados pelo Tab, cada um na sua vez, e o clique ou o Enter neles faz só a ação deles: não abre o cartão.
- Quem arrasta o mouse para selecionar um texto do cartão não abre o detalhe.
- O botão direito no cartão pode abrir o mesmo menu do "⋮" (Context Menu), como atalho; nunca é o único caminho.

### Responsivo do cartão

- **A partir de 1024px:** a faixa 2 usa o molde de colunas fixas.
- **De 640 a 1023px:** a faixa 2 vira uma grade de 4 colunas iguais; a coluna flexível ocupa 3 e divide a linha com as ações.
- **Abaixo de 640px:** a ponta direita da faixa 1 (meta e status) desce para uma linha própria, para o status nunca ser cortado, e os divisores soltos somem; a faixa 2 vira uma grade de 2 colunas, com a coluna flexível e as ações em linhas próprias.

### Acessibilidade do cartão

- A lista é uma lista (`ul` e `li`, com `role="list"`), com nome ("Chamados").
- O cartão é um `article` focável, com nome acessível que diz o registro e o que importa dele: "Chamado 18458, Wi-Fi sem acesso, Em atendimento, prazo: venceu há 2 h".
- O checkbox de seleção tem nome que identifica o registro ("Selecionar chamado 18458").
- O status não é só cor: o rótulo vem escrito. A borda lateral não é só cor: o estado vem escrito.
- Ícone de prioridade e item de meta com nome para o leitor de tela ("Prioridade alta", "Recebido em"); o divisor e a seta do contexto ficam escondidos dele.
- Botões só com ícone com tooltip, e o nome acessível diz o registro ("Ver chamado 18458").

### Faça / Não faça no formato Cartões

| Faça | Não faça |
|---|---|
| O mesmo molde de colunas em todos os cartões da página | Colunas que mudam de largura de um cartão para o outro |
| Borda lateral vermelha e "Venceu há 2 h" escrito | Só a borda vermelha |
| Ponto e rótulo "Em atendimento" na ponta direita | Badge no formato Cartões, ou só o ponto |
| Um primário só por cartão, antes do "⋮" | Três botões primários no cartão |
| Manter a seleção e a ordem ao trocar de formato | Limpar a seleção ao trocar de Tabela para Cartões |
| Rodapé de uma linha, cortado | Rodapé que quebra em várias linhas e muda a altura do cartão |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/table.tsx`. O rodapé de paginação é o `TablePagination`, em `registry/cit/ui/pagination.tsx`.

Partes: `Table`, `TableHeader`, `TableHead`, `TableActionsHead`, `TableActionsCell`, `TableBody`, `TableRow`, `TableCell`, `TableFooter`, `TableCaption`, `TableSkeleton`, `TableStateRow`, `TableSelectAllBanner`, `TableSelectionBar`, `TableSelectionAction` e o hook `useRowSelection`.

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

- Seleção: o `useRowSelection` mantém a seleção entre páginas e limpa quando muda o `resetKey` (passe nele a busca e os filtros); o `allResults` liga a faixa `TableSelectAllBanner`. O checkbox da linha usa `sel.rowCheckboxProps(id, "Chamado 123")`, que dá o estado e o nome acessível com o registro ("Selecionar Chamado 123"; o texto troca pela opção `selectRowLabel`).
- Barra de ações em lote: a `BulkActionsBar` (ficha própria). A `TableSelectionBar` está `@deprecated`: aceita as mesmas props e monta a `BulkActionsBar` por dentro, até a próxima versão maior.
- Linha de estado: a `TableStateRow` monta o Empty `section` dentro da célula (ícone em círculo de 48px; no erro, o ícone em `--destructive`).
- Com `stackOnMobile` ou `stackOnNarrow` e a variante `spaced`, a Table avisa no console do desenvolvimento (não trava no tipo).
- Coluna de ações: `TableActionsHead` (rótulo "Ações", presa à direita) e `TableActionsCell` (botões na ordem CTA, secundária e "⋮", com 8px entre eles; `slots` reserva o espaço da linha com mais botões, de 1 a 3, padrão 2, e os botões ficam alinhados à esquerda nele, presa à direita, com o mesmo fundo das outras células, e o clique nela não chega à linha). O cabeçalho "Ações" tem o mesmo fundo dos outros cabeçalhos (transparente). Quando a tabela rola de lado, defina `--table-surface` no contêiner com a cor que está atrás dela (`var(--page)` na página, `var(--card)` dentro de um Card): o cabeçalho preso fica opaco nessa cor e os rótulos que passam por baixo não aparecem. Dentro: o CTA `<Button size="icon-sm" tooltip="Ver" aria-label="Ver chamado 123">` e o `<DropdownMenuMoreTrigger variant="secondary" aria-label="Mais ações do chamado 123" />` dentro do `DropdownMenu`.
- O empilhamento usa o `@utility table-stack`, que vem no `css` do item do registry.

```tsx
<Table variant="divided" density="compact" stackOnMobile>
  <TableHeader>
    <TableRow>
      <TableHead sortDirection="asc" onSort={ordenar}>Abertura</TableHead>
      <TableHead>Total</TableHead>
      <TableActionsHead />
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell data-label="Abertura">12/11/2026</TableCell>
      <TableCell data-label="Total" numeric>R$ 1.500,00</TableCell>
      <TableActionsCell>
        <Button size="icon-sm" tooltip="Ver" aria-label="Ver chamado 123"><EyeIcon /></Button>
        <DropdownMenu>
          <DropdownMenuMoreTrigger variant="secondary" aria-label="Mais ações do chamado 123" />
          <DropdownMenuContent align="end">…</DropdownMenuContent>
        </DropdownMenu>
      </TableActionsCell>
    </TableRow>
  </TableBody>
</Table>
<TablePagination variant="divided" itemLabel="tickets" … />
```

### Formato Cartões

**Arquivo:** `registry/cit/ui/table-cards.tsx`. Usa os mesmos hooks da Table (`useRowSelection`, `useTableSort`, `useTablePagination`), a `BulkActionsBar` e o `TablePagination`.

| Parte | O que é |
|---|---|
| `useTableFormat(storageKey, defaultFormat, { cardsOnNarrow })` | o formato (`"table"` ou `"cards"`), guardado no navegador pela chave; `defaultFormat` é o formato com que a tela abre; abaixo de 640px devolve `"cards"` (desligue com `cardsOnNarrow: false`) |
| `TableFormatToggle` | o seletor ao lado do título (`value`, `onValueChange`, `labels` com `group`, `table` e `cards`); some abaixo de 640px |
| `TableCards` | a lista (`ul`); `columns` é o molde da faixa 2 (lista de larguras ou a string do grid), que vira a variável `--table-card-columns` |
| `TableCard` | o cartão (`li` com o `article`); `onOpen` liga o clique e o Enter; `aria-label` obrigatório com `onOpen`; `tone`: `default`, `warning`, `destructive`; `selected` |
| `TableCardHeader` | a faixa 1 |
| `TableCardLink` | o identificador: `a` com `href`, ou `button` |
| `TableCardPath` | o contexto em níveis (`items`) |
| `TableCardSeparator` | o divisor fino |
| `TableCardMeta` | ícone e valor, com `label` no tooltip e no leitor de tela |
| `TableCardEnd` | a ponta direita da faixa 1 |
| `TableCardStatus` | ponto e rótulo; `tone`: `neutral`, `info`, `success`, `warning`, `destructive` |
| `TableCardFields` e `TableCardField` | a faixa 2 e o campo (`label`, `primary`, `fill` para a coluna flexível, `emptyLabel`) |
| `TableCardActions` | a coluna das ações |
| `TableCardFooter` | a faixa 3 (`icon`, `text` e os indicadores como filhos) |
| `TableCardsSkeleton` | carregando (`rows`, `footer`) |
| `TableCardsState` | vazio e erro (`icon`, `title`, `description`, `action`, `variant`) |
| `TableCardsSort` | o "Ordenar por" (`options`, `value` e `onValueChange` ligados a `sort.state` e `sort.setSort`, `labels`) |

- Cliques e Enter que nascem num controle de dentro do cartão (link, botão, checkbox, item de menu, mesmo num portal) não chamam o `onOpen`; não precisa de `stopPropagation`.
- O `TableCard` não traz o Context Menu pronto (confirmado em 20/12/2026): o produto que quiser o atalho do botão direito envolve o cartão no `ContextMenu`, com o mesmo menu do "⋮".
- O `useTableSort` ganhou o `setSort`, para o "Ordenar por" mudar o mesmo estado do cabeçalho da Tabela.
- Exemplo completo na vitrine, prancha 14.

```tsx
const [formato, setFormato] = useTableFormat("chamados:formato", "cards")
const sort = useTableSort(chamados)
const pg = useTablePagination(sort.sorted)
const sel = useRowSelection(pg.pageItems, (c) => c.id)

<h1>Chamados</h1>
<TableFormatToggle value={formato} onValueChange={setFormato} />
{formato === "cards" ? (
  <TableCards columns={["152px", "160px", "144px", "minmax(0,1fr)", "72px"]} aria-label="Chamados">
    {pg.pageItems.map((c) => (
      <TableCard key={c.id} aria-label={`Chamado ${c.numero}, ${c.situacao}`}
        tone={c.vencido ? "destructive" : "default"} selected={sel.isSelected(c.id)}
        onOpen={() => abrir(c)}>
        <TableCardHeader>
          <Checkbox {...sel.rowCheckboxProps(c.id, `chamado ${c.numero}`)} />
          <TableCardLink onClick={() => abrir(c)}>{c.numero}</TableCardLink>
          <TableCardSeparator />
          <TableCardPath items={[c.servico, c.atividade]} />
          <TableCardEnd>
            <TableCardStatus tone="info">{c.situacao}</TableCardStatus>
          </TableCardEnd>
        </TableCardHeader>
        <TableCardFields>
          <TableCardField label="Solicitante" primary>{c.solicitante}</TableCardField>
          <TableCardField label="Responsável">{c.responsavel}</TableCardField>
          <TableCardField label="Prazo">{c.prazo}</TableCardField>
          <TableCardField label="Unidade" fill>{c.unidade}</TableCardField>
          <TableCardActions>
            <Button size="icon-sm" tooltip="Ver" aria-label={`Ver chamado ${c.numero}`}><Eye /></Button>
          </TableCardActions>
        </TableCardFields>
        <TableCardFooter icon={<FileText />} text={c.descricao} />
      </TableCard>
    ))}
  </TableCards>
) : (
  <Table variant="spaced">…</Table>
)}
```

## O que muda no código

Nada pendente.
