# Card

**Para que serve:** agrupar numa superfície informações do mesmo assunto, ou representar um item numa lista ou grade, como uma métrica, um produto ou um chamado no quadro.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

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

A documentação do @cit fala em três cards. É um componente só; o uso muda só a composição.

| Uso | O que tem | Exemplo |
|---|---|---|
| **Resumo (métrica)** | Título, valor em destaque, variação da métrica, gráfico opcional | "Chamados abertos 128, +12%" |
| **Informativo** | Título, descrição e conteúdo de leitura, sem ação principal | Dados do solicitante |
| **Interativo** | Clicável por inteiro, ou com ações próprias (ver "Card clicável ou card com ações") | Produto na vitrine, chamado no quadro |

## Variantes

| Variante | Identificador | Quando usar |
|---|---|---|
| Elevado | `elevated` (padrão) | Card sobre o fundo da página: painéis, grades, blocos do detalhe |
| Plano | `flat` | Card sobre uma superfície que já se destaca (Sheet, painel, outro bloco), ou grade densa em que a sombra pesa |
| Fantasma | `ghost` | Agrupamento discreto dentro de outra superfície, sem borda |

### Acento

Cor semântica do card. O acento **reforça**; quem diz o status é o texto ou um Badge dentro do card. Nunca um card só com cor.

| Acento | Identificador | Quando usar |
|---|---|---|
| Sem acento | `none` (padrão) | Quase sempre |
| Informação | `info` | Item novo ou em análise |
| Sucesso | `success` | Item concluído, dentro do prazo |
| Atenção | `warning` | Item perto do prazo, pendente de alguém |
| Erro | `destructive` | Item atrasado, recusado ou com falha (decisão 5). `danger` ainda é aceito como sinônimo obsoleto |

**Onde a cor aparece** (posição do acento):

| Posição | Identificador | Quando usar |
|---|---|---|
| Barra à esquerda | `left` (padrão) | Cards de status em lista ou quadro (Kanban) |
| Barra no topo | `top` | Cards de métrica em grade, quando a cor marca o tipo do indicador |
| Tinta | `tint` | Destacar um card entre outros iguais, como o plano recomendado. Um por grade |

Mesmo status, mesma cor, no produto inteiro, igual ao Badge. Não misture posições de acento na mesma grade.

## Tamanhos

O Card não tem tamanho, tem **densidade**:

| Densidade | Espaço interno | Identificador | Quando usar |
|---|---|---|---|
| Confortável | 24px | `comfortable` (padrão) | Blocos do detalhe, métricas, cards de leitura |
| Compacta | 16px | `compact` | Grades com muitos cards, quadro Kanban, card dentro de Sheet |

Uma densidade por grade.

## Especificação

**Anatomia**

1. Contêiner: a superfície do card.
2. Barra de acento (opcional): à esquerda ou no topo.
3. Mídia (opcional): imagem de capa de ponta a ponta no topo.
4. Cabeçalho: título, descrição e, no canto, a ação.
5. Corpo: o conteúdo.
6. Rodapé (opcional): os botões.
7. Variação da métrica (opcional, no card de resumo): seta e valor.

**Medidas**

| Medida | `comfortable` | `compact` | Origem |
|---|---|---|---|
| Altura | pelo conteúdo | pelo conteúdo | |
| Padding vertical do card | 24px | 16px | `py-6` / `py-4` |
| Padding lateral de cabeçalho, corpo e rodapé | 24px | 16px | `px-6` / `px-4` |
| Espaço entre as partes | 24px | 16px | `gap-6` / `gap-4` |
| Espaço entre título e descrição | 8px | 8px | `gap-2` |
| Cabeçalho e rodapé com linha divisória | 24px entre a linha e o conteúdo | 24px | `pb-6` / `pt-6` |
| Raio | 12px | 12px | `rounded-lg` (`--radius` + 4px) |
| Borda | 1px (`elevated` e `flat`); sem borda no `ghost` | | `border` |
| Barra de acento | 4px | 4px | `w-1` / `h-1` |
| Variação da métrica | seta de 16px, 4px até o valor | | `gap-1` |
| Botão "…" no canto | 32px (`icon-sm`), área de toque de 44px | | |

**Cores por variante e estado**

| Variante | Fundo | Borda | Sombra | Texto |
|---|---|---|---|---|
| `elevated` | `--card` | `--border` | `--shadow-card` | `--card-foreground` |
| `flat` | `--card` | `--border` | nenhuma | `--card-foreground` |
| `ghost` | `--muted` a 40% | nenhuma | nenhuma | `--card-foreground` |

- **Hover do card clicável inteiro:** sombra `--shadow-priority`.
- **Foco do card clicável:** contorno sólido de 2px em `--ring`, afastado 2px.
- **Acento em barra:** a barra na cor do status (`--info`, `--success`, `--warning`, `--destructive`).
- **Acento em tinta:** fundo com a cor do status a 8% sobre `--card`, borda com a cor a 25% sobre `--card`.
- **Descrição:** `--muted-foreground`.
- **Variação da métrica:** positiva em `--success-ink`, negativa em `--destructive-ink`, neutra em `--muted-foreground`.

**Tipografia**

- Título: peso 600, linha igual ao tamanho (`font-semibold leading-none`). O tamanho não é definido no código (herda do contêiner); a escala do ds-foundations aponta `text-title-4` para título de card.
- Descrição: `text-body` (14px).
- Variação da métrica: 14px, peso 500 (`text-label`).
- Valor da métrica: não definido no card (quem monta o card de resumo define; o Metric Card usa `text-title-1`).

## Conteúdo

**Partes:** cabeçalho, título, descrição, ação no canto do cabeçalho, corpo, rodapé, mídia (imagem de capa, de ponta a ponta no topo) e variação da métrica.

- **Título:** substantivo curto, primeira letra maiúscula, o resto minúsculo. Até duas linhas; depois, corta com reticências e mostra o texto inteiro no tooltip.
- **Descrição:** uma ou duas linhas, só quando ajuda a decidir ou a entender.
- **Status** dentro do card usa Badge, com texto na cor `-ink` (decisão 6).
- **Métrica:** o valor é o maior texto do card. A variação tem seta e valor ("+12%"). A cor segue a direção (subir é bom); quando subir é ruim (taxa de erro, chamados atrasados), inverta o sentido da cor. A seta e o sinal dizem a direção; a cor só reforça.
- **Imagem:** no topo, de ponta a ponta. Imagem sem texto importante dentro dela.
- **Conteúdo encostado na borda:** gráfico, tabela, lista ou imagem que precisa da largura inteira do card vai no corpo sem o padding lateral (0 no lugar dos 24px), e o cabeçalho e o rodapé continuam com o padding. Só para esse conteúdo: texto e campos ficam sempre com o padding.
- **Rodapé:** botões com a regra da fila: secundário antes, primário por último à direita. Um primário por card, no máximo.

## Card clicável ou card com ações

Um card tem **um só jeito** de ser usado: ou ele inteiro é o alvo, ou ele tem ações explícitas. A documentação do @cit pede evitar pontos clicáveis conflitantes.

| Forma | Quando | Como fica |
|---|---|---|
| **Clicável inteiro** | O card tem um destino só: abrir o detalhe, o Sheet ou outra página | Cursor de mão, sombra maior no hover, contorno de foco. **Sem botões, links ou campos dentro** |
| **Com ações** | O card tem mais de uma coisa a fazer, ou a ação não é "abrir" | Card não clicável. Ações no canto do cabeçalho (botão "…" `ghost` `icon-sm` com Dropdown Menu) ou no rodapé (botões) |

- **Clicável que leva a outra página é link** (Guia 5): muda o endereço, então abre com Ctrl+clique em nova aba e é anunciado como link. O card inteiro é um elemento `a` com `href`.
- **Clicável que abre Sheet ou Dialog é botão** (Guia 5): o card inteiro é um elemento `button` com `type="button"`.
- **Clicável com uma ação extra:** só o botão "…" no canto do cabeçalho, que não dispara o clique do card, como na linha da Table. Mais que isso, vira card com ações. O alvo é o título (um link), que estende a área de clique ao card todo; a ação do canto fica por cima e não dispara o card.
- **Seleção** (marcar vários cards) não existe no código. Até existir, use Table para seleção em lote.

## Posição

- Cards em grade: mesma altura na mesma linha, 16px entre eles em grade compacta e 24px em grade confortável.
- Ação que vale para a grade toda fica no cabeçalho da página ou da seção, não num card.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Fundo `card`, borda e sombra leve (`elevated`) | Sempre |
| Hover | Sombra maior | Só no card clicável inteiro |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Card clicável inteiro, navegando pelo teclado |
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
| Sentido da cor invertido em "Chamados atrasados +8%" | Seta para cima verde em taxa de erro que subiu |
| Table para comparar 40 contratos | Grade de 40 cards com os mesmos campos |
| Seção com título dentro do card | Card dentro de card |
| Skeleton com a forma da métrica | Spinner no meio do card |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/card.tsx`. Exporta `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`, `CardMedia`, `CardMetricDelta` e `cardVariants`.

| Prop | Parte da regra |
|---|---|
| `variant` | `elevated` (padrão), `flat`, `ghost` |
| `accent` | `none` (padrão), `info`, `success`, `warning`, `destructive`; `danger` é `@deprecated` |
| `accentPlacement` | `left` (padrão), `top`, `tint` |
| `density` | `comfortable` (padrão), `compact` |
| `interactive` | card clicável inteiro (cursor, sombra no hover, anel de foco) |
| `render` | troca o elemento do card ou do título por um link ou botão |
| `level` (no `CardTitle`) | o nível do título, de 2 a 6. Omitido, é um `div` |
| `direction` e `sentiment` (no `CardMetricDelta`) | a direção (`up`, `down`, `neutral`) e o sentido da cor (`auto`, `positive`, `negative`, `neutral`) |

- Partes: `CardHeader` (cabeçalho), `CardTitle` (título), `CardDescription` (descrição), `CardAction` (ação no canto), `CardContent` (corpo), `CardFooter` (rodapé), `CardMedia` (capa) e `CardMetricDelta` (variação).
- Clicável que leva a outra página: `<Card interactive render={<a href="…" />}>`.
- Clicável que abre Sheet ou Dialog: `<Card interactive render={<button type="button" />}>`.
- Clicável com o "…": o alvo é o título, `<CardTitle render={<a href="…" />}>`, com um `after` que cobre o card; o `CardAction` fica com `relative z-20`, por cima.
- A barra de acento só liga `overflow-hidden` no card quando existe, para não cortar menus e tooltips dos cards sem acento.
- A tinta usa `color-mix(in oklab, <cor> 8%, var(--card))` no fundo e 25% na borda.

```tsx
<Card accent="destructive" density="compact" interactive render={<button type="button" />}>
  <CardHeader>
    <CardTitle level={3}>Chamado 4821</CardTitle>
    <CardDescription>Impressora do 3º andar</CardDescription>
  </CardHeader>
  <CardContent><Badge variant="destructive">Atrasado</Badge></CardContent>
</Card>

<CardMetricDelta direction="up" sentiment="negative">+8%</CardMetricDelta>
```

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Seleção de cards** não existe. Criar só se um produto pedir.
- **Contraste do `ghost`:** fundo `muted` a 40% sobre o fundo da página pode não separar o bloco; conferir. *Decidido em 17/12/2026: o `ghost` usa o fundo `--muted` cheio, sem os 40%.*
