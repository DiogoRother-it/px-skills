# Tabs

**Para que serve:** trocar o conteúdo de uma área da página entre seções do mesmo assunto, sem sair da página (Dados, Histórico, Anexos).
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O conteúdo de um mesmo registro ou assunto se divide em seções claras (Dados, Histórico, Anexos) | É filtrar uma lista (Todos, Abertos, Fechados) → **Toggle Group** (Guia 2) |
| A pessoa olha uma seção de cada vez e não precisa comparar duas lado a lado | É mostrar o mesmo conteúdo de outro jeito (lista ou grade, dia ou semana) → **Toggle Group** (Guia 2) |
| Página de detalhe com conteúdo extenso (padrão Página de Detalhe) | É ir para outra página, com outro endereço → **Sidebar**, **Navbar** ou **Link** (Guia 5) |
| | São etapas em ordem, uma depois da outra → **Stepper** |
| | São vários blocos que a pessoa abre e fecha na mesma rolagem → **Accordion** (Guia 7) |
| | São mais de 7 seções → reagrupe, ou use navegação lateral na página |
| | É um formulário que se salva de uma vez → seções na mesma página, sem abas |

**Filtrar lista nunca é aba.** Se o que muda é o conjunto de itens da mesma lista, e não o tipo de conteúdo, é Toggle Group. Uma aba muda o que a pessoa está vendo; um filtro muda quais itens ela vê.

**Parecidos:** Guia 2 (ligar e escolher), Guia 7 (abrir e fechar conteúdo).

## Variantes

A variante é da fila de abas.

| Variante | Identificador | Quando usar |
|---|---|---|
| Sublinhado | `line` (padrão) | Toda aba de página e de detalhe. É o estilo do DS |
| Segmentado | `default` | **Sai do DS** (decisão 15). Na implementação, está marcada como obsoleta: ainda é aceita até sair, não use. Tabs é sempre sublinhada; a aparência segmentada é só do Toggle Group, para quem vê saber pela forma se troca de conteúdo ou filtra |

**Orientação** (do conjunto):

| Orientação | Identificador | Quando usar |
|---|---|---|
| Horizontal | `horizontal` (padrão) | Quase sempre: abas acima do conteúdo |
| Vertical | `vertical` | Página de configurações com várias seções, lista à esquerda e conteúdo à direita, a partir de 1024px |

## Tamanhos

Um só. As abas não têm tamanho no código.

## Especificação

### Anatomia

1. **Conjunto:** envolve a fila e os painéis.
2. **Fila de abas:** a linha (ou coluna, na vertical) com as abas.
3. **Aba:** ícone opcional, rótulo e contagem opcional.
4. **Ícone** (opcional), à esquerda do rótulo.
5. **Rótulo.**
6. **Contagem** (opcional): um Badge depois do rótulo.
7. **Sublinhado** da aba ativa (só na `line`).
8. **Painel:** o conteúdo de cada aba.

### Medidas

| Parte | Medida | Origem |
|---|---|---|
| Fila, altura (horizontal) | 36px; na variante linha, 44px abaixo de 768px (área de toque) | `h-9`, `max-md:h-11` |
| Fila, espaço interno | 4px; na variante linha, 8px em cima e embaixo abaixo de 768px | `p-1`, `max-md:py-2` |
| Fila `line`, espaço entre abas | 4px | `gap-1` |
| Fila `line`, altura no celular (abaixo de 768px) | 44px por dentro, com 8px de espaço interno vertical devolvidos com margem negativa de 4px | `max-md:h-11`, `max-md:py-2`, `max-md:-my-1` |
| Esmaecido na borda que rola | 24px | máscara de gradiente na fila |
| Aba, espaço interno | 8px nas laterais, 4px em cima e embaixo | `px-2`, `py-1` |
| Aba, altura | a da fila menos 1px; 28px no celular, com área de toque de 44px | `h-[calc(100%-1px)]`, `max-md:h-7` |
| Aba, espaço entre ícone, rótulo e contagem | 8px | `gap-2` |
| Aba, borda | 1px, transparente | `border border-transparent` |
| Ícone | 16px | `size-4` |
| Sublinhado | 2px de espessura, 5px abaixo da aba | `h-0.5`, `bottom-[-5px]` |
| Espaço entre a fila e o painel | 8px | `gap-2` |
| Raio, fila `default` | 12px | `rounded-lg` (`--radius` + 4px) |
| Raio, fila `line` | 0 | `rounded-none` |
| Raio, aba | 8px | `rounded-md` (`--radius`) |

### Cores por estado

| Estado | Texto | Fundo | Outros |
|---|---|---|---|
| Padrão | `--foreground` a 60% (no escuro, `--muted-foreground`) | transparente | |
| Hover | `--foreground` | transparente | |
| Ativa, `line` | `--foreground` | transparente | sublinhado em `--foreground` |
| Ativa, `default` | `--foreground` | `--background` (no escuro, `--input` a 30% e borda `--input`) | sombra `--shadow-flat` |
| Foco | | | contorno de 2px em `--ring`, afastado 2px (`--focus-ring-width`, `--focus-ring-offset`) |
| Desabilitado | `--disabled-text`, sem opacidade | transparente | |
| Fila `default` | `--muted-foreground` | `--muted` | |

### Tipografia

Rótulo da aba em `text-label` (14/20px, peso 500); no código está como `text-sm font-medium`, com os mesmos valores.

## Conteúdo

- **Rótulo: substantivo curto, uma ou duas palavras.** "Dados", "Histórico", "Anexos". Sem verbo: a aba não executa ação.
- **Primeira letra maiúscula, o resto minúsculo.** Sem caixa alta, sem dois-pontos.
- **Texto não quebra linha.** Se o rótulo não cabe, ele está longo demais.
- **Ícone** de 16px, à esquerda do rótulo, opcional. Em todas as abas do grupo ou em nenhuma. Nunca aba só com ícone.
- **A primeira aba é a mais usada**, e é a que abre por padrão.

### Contagem na aba

- A contagem vai num **Badge** depois do rótulo: "Anexos 3". Variante `secondary`; `default` só quando o número pede atenção ("Pendências 2"). Regra do Badge de contagem: só o número, acima de 99 vira "99+".
- **Conta o que está dentro da aba**, e nada mais. Status com cor (`success`, `warning`) não vai na aba.
- **Com zero, sem Badge**. O número só aparece quando há o que contar (a implementação já faz isso, e o "99+").
- Contagem que muda com a pessoa na página (um anexo novo) atualiza na hora, sem recarregar.

### Muitas abas e rolagem

- **Até 7 abas visíveis** (documentação do @cit). Acima disso, reagrupe as seções ou leve para navegação lateral.
- **Quando as abas não cabem na largura** (celular, Sheet, coluna estreita), a fila **rola na horizontal**, numa linha só, e a aba ativa fica sempre à vista. Nunca quebra em duas linhas, nunca encolhe o rótulo.
- Um sinal na borda (sombra ou esmaecido) mostra que há mais abas para o lado. Na implementação, a fila rola sem barra à vista, a borda do lado que ainda rola esmaece e a aba ativa é levada à vista quando muda.
- Sem menu "Mais" escondendo abas: a pessoa perde de vista que a seção existe.

## Posição

- Abas logo abaixo do cabeçalho da página ou da superfície, alinhadas à esquerda, antes do conteúdo que elas trocam.
- Ação que vale para a página toda fica no cabeçalho da página, não na fila de abas. Ação de uma aba fica dentro do conteúdo dela.
- Abas dentro de abas, não. Se precisar de outro nível, use seções ou Accordion dentro da aba.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Texto na cor de primeiro plano a 60% | Aba não ativa |
| Hover | Texto na cor de primeiro plano cheia | Ponteiro em cima |
| Ativa | Texto cheio e sublinhado de 2px embaixo (`line`); fundo da página e sombra leve (`default`) | A aba escolhida |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Desabilitado | Texto em `--disabled-text`, sem opacidade (decisão 18), não ativa | A seção existe, mas não está disponível agora |

**Desabilitar ou esconder?** Aba de uma seção que a pessoa não tem permissão de ver some. Aba de uma seção vazia continua ativa e mostra o estado vazio dentro. Desabilitada só quando a seção depende de algo que a pessoa vai fazer nesta tela, e o motivo aparece num tooltip.

**Conteúdo da aba carregando:** Skeleton com a forma do conteúdo, só dentro da aba. A fila de abas continua na tela e usável (Guia 8). **Erro ao carregar:** Alert dentro da aba, com "Tentar novamente" (Guia 8).

## Comportamento

- **Teclado:** Tab entra na fila e para na aba ativa. Setas para os lados (ou para cima e para baixo, na vertical) andam entre as abas, e da última voltam à primeira. Home e End vão à primeira e à última. **Enter ou Espaço ativam** a aba com foco. Tab de novo sai da fila e vai para o conteúdo.
- **A aba só troca com Enter, Espaço ou clique**, não ao passar o foco com as setas. É o padrão do código e fica assim: evita carregar conteúdo do servidor a cada seta.
- **A aba ativa fica no endereço da página** (por exemplo, `?aba=historico`), para voltar, recarregar e compartilhar caindo na mesma aba. Trocar de aba troca o endereço sem criar uma entrada nova no histórico: o Voltar do navegador sai da página, e não volta pelas abas. A aba padrão fica fora do endereço, e um valor que não é aba cai na aba padrão (decidido em 21/12/2026).
- **O conteúdo das abas ocultas sai da página** (padrão do código). Por isso aba não serve para dividir formulário: o que foi digitado numa aba oculta se perde, a não ser que o produto guarde o estado.

## Responsivo

- No celular (abaixo de 768), a fila rola na horizontal (ver "Muitas abas e rolagem").
- Abas na vertical viram horizontais abaixo de 1024.
- Área de toque de no mínimo 44px de altura no celular: a aba tem 28px e fica dentro de uma área de 44px, por dentro da fila (que cresce sem mudar o layout).

## Acessibilidade

- A fila tem `role="tablist"`, cada aba `role="tab"` com `aria-selected` e `aria-controls`, e cada painel `role="tabpanel"` ligado à sua aba por `aria-labelledby`.
- **Mais de uma fila de abas na mesma página:** cada uma com nome acessível ("Seções do chamado").
- **A contagem faz parte do nome da aba** e o leitor de tela lê "Anexos, 3": a vírgula vai num texto só para o leitor de tela.
- Ícone decorativo, escondido do leitor de tela; o nome vem do rótulo.
- Foco sempre visível. Nunca tire o contorno de foco.
- O painel também é parada de Tab (o Tab que sai da fila cai nele) e mostra o mesmo contorno de foco das abas (corrigido em 21/12/2026).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Dados, Histórico, Anexos no detalhe do chamado | Abas "Todos", "Abertos", "Fechados" para filtrar a lista (é Toggle Group) |
| "Anexos" com Badge "3" | "Anexos (3)" no texto do rótulo |
| Fila que rola de lado no celular, com a ativa à vista | Abas quebrando em duas linhas |
| Rótulo "Histórico" | Rótulo "Ver histórico do chamado" |
| Skeleton só dentro da aba que carrega | Tela inteira carregando ao trocar de aba |
| Formulário longo em seções na mesma página | Formulário dividido em abas com um Salvar só |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/tabs.tsx`, sobre o Tabs do Base UI.

| Parte | Componente | Props |
|---|---|---|
| Conjunto | `Tabs` | `orientation` (`horizontal` ou `vertical`), `value`, `defaultValue`, `onValueChange` |
| Fila | `TabsList` | `variant` (`line`, padrão, ou `default`, `@deprecated`) |
| Aba | `TabsTrigger` | `value`, `count` (contagem), `countVariant` (`secondary`, padrão, ou `default`), `disabled`, `disabledReason` (o motivo no tooltip; corrigido em 21/12/2026) |
| Painel | `TabsContent` | `value` |
| Aba no endereço | `useTabsUrlState` | `defaultValue`, `param` (padrão "aba"), `values` (as abas que existem); devolve `value` e `onValueChange` para o `Tabs` |

```tsx
<Tabs defaultValue="dados">
  <TabsList aria-label="Seções do chamado">
    <TabsTrigger value="dados">Dados</TabsTrigger>
    <TabsTrigger value="historico">Histórico</TabsTrigger>
    <TabsTrigger value="anexos" count={3}>Anexos</TabsTrigger>
  </TabsList>
  <TabsContent value="dados">…</TabsContent>
</Tabs>
```

O que o React já faz sozinho:
- Os papéis e a ligação entre aba e painel vêm do Base UI.
- O `disabledReason` desabilita a aba e mostra o motivo num Tooltip no hover e no foco (a aba segue alcançável pelo ponteiro e pelas setas), e o motivo vira a descrição da aba para o leitor de tela (`aria-describedby`), como no item bloqueado do Dropdown Menu (corrigido em 21/12/2026). Dependência do registro: `tooltip`.
- O `count` some com zero, vira "99+" acima de 99 e põe a vírgula só para o leitor de tela.
- O `TabsList` mede a rolagem (`data-overflow`), esmaece a borda do lado que ainda rola e leva a aba ativa à vista quando ela muda, mexendo só na rolagem da fila.
- A área de toque de 44px no celular é um pseudoelemento da aba, por dentro da fila.
- O `useTabsUrlState` segue a regra decidida em 21/12/2026: lê o parâmetro do endereço, troca com `history.replaceState` (mantendo o `history.state` do roteador) e acompanha o voltar e o avançar (`popstate`); na aba padrão, tira o parâmetro do endereço; valor fora de `values` cai no `defaultValue`. Com TanStack Router e `search` validado, use o parâmetro do roteador com a mesma regra.
- A variante `default` (segmentada) está marcada `@deprecated` (decisão 15) e sai do código quando os produtos deixarem de usar.

## O que muda no código

Nada pendente.
