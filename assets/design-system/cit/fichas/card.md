# Card

**Para que serve:** agrupar numa superfície informações do mesmo assunto, ou representar um item numa lista ou grade, como uma métrica, um produto ou um chamado no quadro.
**Status:** `stable` · **Código:** `registry/cit/ui/card.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Um bloco de informações do mesmo assunto precisa se separar do resto da página (resumo do contrato, dados do solicitante) | São vários registros com os mesmos campos, para comparar → **Table** |
| Cada item de uma lista ou grade tem mais contexto visual que dados: imagem, texto, status (padrão Listagem em cards) | É uma condição que vale para a página ou seção (aviso, erro ao carregar) → **Alert** (Guia 8) |
| Indicador ou métrica de painel, com valor e variação (padrão Dashboard) | É só para dar borda a uma área da página → seção com título, sem card |
| Item de quadro por etapa (padrão Kanban) | É uma tarefa secundária que abre por cima → **Sheet** (Guia 3) |
| | É um card dentro de outro card → **Card** `ghost` ou seção com título dentro do card |

**Parecidos:** Guia 5 (card que leva a outra página é link), Guia 8 (carregamento com Skeleton). Padrões da documentação antiga: Dashboard, Kanban, Listagem.

## Três usos

A documentação do @cit fala em três cards. No código é um só componente; o uso muda só a composição.

| Uso | O que tem | Exemplo |
|---|---|---|
| **Resumo (métrica)** | Título, valor em destaque, variação (`CardMetricDelta`), gráfico opcional | "Chamados abertos 128, +12%" |
| **Informativo** | Título, descrição e conteúdo de leitura, sem ação principal | Dados do solicitante |
| **Interativo** | Clicável por inteiro, ou com ações próprias (ver "Card clicável ou card com ações") | Produto na vitrine, chamado no quadro |

## Variantes

| Variante | Nome no código | Quando usar |
|---|---|---|
| Elevado | `elevated` (padrão) | Card sobre o fundo da página: painéis, grades, blocos do detalhe |
| Plano | `flat` | Card sobre uma superfície que já se destaca (Sheet, painel, outro bloco), ou grade densa em que a sombra pesa |
| Fantasma | `ghost` | Agrupamento discreto dentro de outra superfície, sem borda |

### Acento (`accent`)

Cor semântica do card. O acento **reforça**; quem diz o status é o texto ou um Badge dentro do card. Nunca um card só com cor.

| Acento | Nome no código | Quando usar |
|---|---|---|
| Sem acento | `none` (padrão) | Quase sempre |
| Informação | `info` | Item novo ou em análise |
| Sucesso | `success` | Item concluído, dentro do prazo |
| Atenção | `warning` | Item perto do prazo, pendente de alguém |
| Erro | `destructive` (hoje `danger` no código) | Item atrasado, recusado ou com falha (decisão 5) |

**Onde a cor aparece** (`accentPlacement`):

| Posição | Nome no código | Quando usar |
|---|---|---|
| Barra à esquerda | `left` (padrão) | Cards de status em lista ou quadro (Kanban) |
| Barra no topo | `top` | Cards de métrica em grade, quando a cor marca o tipo do indicador |
| Tinta | `tint` | Destacar um card entre outros iguais, como o plano recomendado. Um por grade |

Mesmo status, mesma cor, no produto inteiro, igual ao Badge. Não misture posições de acento na mesma grade.

## Tamanhos

O Card não tem tamanho, tem **densidade** (`density`):

| Densidade | Espaço interno | Nome no código | Quando usar |
|---|---|---|---|
| Confortável | 24px | `comfortable` (padrão) | Blocos do detalhe, métricas, cards de leitura |
| Compacta | 16px | `compact` | Grades com muitos cards, quadro Kanban, card dentro de Sheet |

Uma densidade por grade.

## Conteúdo

**Partes:** `CardHeader` (cabeçalho), `CardTitle` (título), `CardDescription` (descrição), `CardAction` (ação no canto do cabeçalho), `CardContent` (corpo), `CardFooter` (rodapé), `CardMedia` (imagem de capa, de ponta a ponta no topo) e `CardMetricDelta` (variação de uma métrica).

- **Título:** substantivo curto, primeira letra maiúscula, o resto minúsculo. Até duas linhas; depois, corta com reticências e mostra o texto inteiro no tooltip.
- **Descrição:** uma ou duas linhas, só quando ajuda a decidir ou a entender.
- **Status** dentro do card usa Badge, com texto na cor `-ink` (decisão 6).
- **Métrica:** o valor é o maior texto do card. A variação usa `CardMetricDelta`, com seta e valor ("+12%"). A cor segue a direção (subir é bom); quando subir é ruim (taxa de erro, chamados atrasados), inverta com `sentiment`. A seta e o sinal dizem a direção; a cor só reforça.
- **Imagem:** `CardMedia` no topo, de ponta a ponta. Imagem sem texto importante dentro dela.
- **Rodapé:** botões com a regra da fila: secundário antes, primário por último à direita. Um primário por card, no máximo.

## Card clicável ou card com ações

Um card tem **um só jeito** de ser usado: ou ele inteiro é o alvo, ou ele tem ações explícitas. A documentação do @cit pede evitar pontos clicáveis conflitantes.

| Forma | Quando | Como fica |
|---|---|---|
| **Clicável inteiro** (`interactive`) | O card tem um destino só: abrir o detalhe, o Sheet ou outra página | Cursor de mão, sombra maior no hover, anel de foco. **Sem botões, links ou campos dentro** |
| **Com ações** | O card tem mais de uma coisa a fazer, ou a ação não é "abrir" | Card sem `interactive`. Ações no `CardAction` (botão "…" `ghost` `icon-sm` com Dropdown Menu) ou no `CardFooter` (botões) |

- **Clicável que leva a outra página é link** (Guia 5): muda o endereço, então abre com Ctrl+clique em nova aba e é anunciado como link.
- **Clicável que abre Sheet ou Dialog é botão** (Guia 5).
- **Clicável com uma ação extra:** só o botão "…" no canto do cabeçalho, que não dispara o clique do card, como na linha da Table. Mais que isso, vira card com ações.
- **Seleção** (marcar vários cards) não existe no código. Até existir, use Table para seleção em lote.

## Posição

- Cards em grade: mesma altura na mesma linha, 16px entre eles em grade compacta e 24px em grade confortável.
- Ação que vale para a grade toda fica no cabeçalho da página ou da seção, não num card.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Fundo `card`, borda e sombra leve (`elevated`) | Sempre |
| Hover | Sombra maior | Só no card clicável inteiro |
| Foco | Anel de 3px a 50% | Card clicável inteiro, navegando pelo teclado |
| Carregando | Skeleton com a forma do card: título, valor, linhas do texto (Guia 8) | Conteúdo vindo do servidor |
| Vazio | O card fica, com uma frase do que falta e a ação para resolver ("Sem chamados nesta etapa") | Métrica ou bloco sem dado |
| Erro | O card fica, com a mensagem e "Tentar novamente" no lugar do conteúdo | O dado do card não carregou |

O Card não tem desabilitado. Card que não serve agora não aparece.

**Métrica sem valor:** um traço, com "Sem valor" para o leitor de tela. Zero nunca vira traço (regra da Table).

## Comportamento

- **Teclado no card clicável inteiro:** Tab chega, Enter abre (Espaço também, quando é botão).
- **Card com ações:** o card não recebe foco; o Tab passa pelas ações de dentro.
- Cards de painel carregam cada um por si, sem esperar os outros (padrão Dashboard).

## Responsivo

- Grade de cards: 1 coluna abaixo de 640, 2 a partir de 640, 3 a partir de 1024, 4 a partir de 1280, conforme o tamanho do card.
- No celular, o card ocupa a largura toda e o rodapé empilha os botões, com o primário em cima.
- Botão "…" no canto (32px) dentro de uma área de toque de 44px.

## Acessibilidade

- **O título é um título da página** (h2 ou h3, conforme a hierarquia), para quem navega por títulos.
- **Card clicável inteiro:** papel de link ou de botão, com o nome vindo do título do card.
- **Acento e cor de variação** nunca são o único sinal: o texto ou a seta dizem o mesmo.
- Imagem com texto alternativo quando informa algo; decorativa fica escondida do leitor de tela.
- Foco sempre visível.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Card de chamado clicável inteiro que abre o Sheet | Card clicável com três botões dentro |
| Badge "Atrasado" e barra `destructive` à esquerda | Só a barra vermelha, sem texto |
| `sentiment` invertido em "Chamados atrasados +8%" | Seta para cima verde em taxa de erro que subiu |
| Table para comparar 40 contratos | Grade de 40 cards com os mesmos campos |
| Seção com título dentro do card | Card dentro de card |
| Skeleton com a forma da métrica | Spinner no meio do card |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: cantos de 12px (`rounded-lg`). Espaço interno e espaço entre as partes de 24px (`comfortable`) ou 16px (`compact`). Cabeçalho com 8px entre título e descrição. Título em peso 600; descrição de 14px na cor `muted-foreground`. Barra de acento de 4px; tinta com a cor a 8% no fundo e 25% na borda. `elevated` com sombra `shadow-sm` e `shadow-md` no hover do clicável; `ghost` com fundo `muted` a 40%, sem borda. Variação da métrica em 14px peso 500, seta de 16px a 4px do valor.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Cor de erro:** o acento `danger` vira `destructive` (decisão 5).
- **Texto da variação** (`CardMetricDelta`) usa `text-success` e `text-destructive`; passa a `-ink` (decisão 6).
- **Sombras:** `shadow-sm` e `shadow-md` são do Tailwind; trocar pelas do DS (`shadow-card`, `shadow-priority`), item 3.5.
- **Card clicável:** `interactive` só muda o visual. Papel, foco, Enter e Espaço ficam com quem monta, e um `div` com `onClick` não funciona no teclado. Proposta: o card clicável vira link ou botão de verdade (por `render` ou com o título como alvo estendido), e o "…" do canto não dispara o clique do card.
- **Título:** `CardTitle` é um `div`, não um título. Abrir o nível de título por prop.
- **Documentação:** diz que as variações "são composição" e não conhece `variant`, `accent`, `density` nem `interactive`. Os fundamentos dão 8px de raio para "cards simples" e 12px para "destacados"; o código usa 12px sempre, e a decisão 8 trata o card como 12px. Corrigir os fundamentos.
- **Seleção de cards** não existe. Criar só se um produto pedir.
- **Contraste do `ghost`:** fundo `muted` a 40% sobre o fundo da página pode não separar o bloco; conferir.
