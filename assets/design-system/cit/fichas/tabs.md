# Tabs

**Para que serve:** trocar o conteúdo de uma área da página entre seções do mesmo assunto, sem sair da página (Dados, Histórico, Anexos).
**Status:** `stable` · **Código:** `registry/cit/ui/tabs.tsx`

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

| Variante | Nome no código | Quando usar |
|---|---|---|
| Sublinhado | `line` (padrão, no `TabsList`) | Toda aba de página e de detalhe. É o estilo do DS |
| Segmentado | `default` (no `TabsList`) | **Sai do DS** (decisão 15). No código, `@deprecated`: ainda aceita até sair, não use. Tabs é sempre sublinhada; a aparência segmentada é só do Toggle Group, para quem vê saber pela forma se troca de conteúdo ou filtra |

**Orientação** (`orientation`, no `Tabs`):

| Orientação | Quando usar |
|---|---|
| Horizontal (padrão) | Quase sempre: abas acima do conteúdo |
| Vertical | Página de configurações com várias seções, lista à esquerda e conteúdo à direita, a partir de 1024px |

## Tamanhos

Um só. As abas não têm tamanho no código.

## Conteúdo

**Partes:** `Tabs` (o conjunto), `TabsList` (a fila de abas), `TabsTrigger` (cada aba) e `TabsContent` (o conteúdo de cada aba).

- **Rótulo: substantivo curto, uma ou duas palavras.** "Dados", "Histórico", "Anexos". Sem verbo: a aba não executa ação.
- **Primeira letra maiúscula, o resto minúsculo.** Sem caixa alta, sem dois-pontos.
- **Texto não quebra linha.** Se o rótulo não cabe, ele está longo demais.
- **Ícone** de 16px, à esquerda do rótulo, opcional. Em todas as abas do grupo ou em nenhuma. Nunca aba só com ícone.
- **A primeira aba é a mais usada**, e é a que abre por padrão.

### Contagem na aba

- A contagem vai num **Badge** depois do rótulo, pela prop `count` do `TabsTrigger`: "Anexos 3". Variante `secondary`; `default` só quando o número pede atenção ("Pendências 2"), com `countVariant="default"`. Regra do Badge de contagem: só o número, acima de 99 vira "99+".
- **Conta o que está dentro da aba**, e nada mais. Status com cor (`success`, `warning`) não vai na aba.
- **Com zero, sem Badge**. O número só aparece quando há o que contar (o `count` faz isso, e o "99+").
- Contagem que muda com a pessoa na página (um anexo novo) atualiza na hora, sem recarregar.

### Muitas abas e rolagem

- **Até 7 abas visíveis** (documentação do @cit). Acima disso, reagrupe as seções ou leve para navegação lateral.
- **Quando as abas não cabem na largura** (celular, Sheet, coluna estreita), a fila **rola na horizontal**, numa linha só, e a aba ativa fica sempre à vista. Nunca quebra em duas linhas, nunca encolhe o rótulo.
- Um sinal na borda (sombra ou esmaecido) mostra que há mais abas para o lado. No código, a fila rola sem barra à vista, a borda do lado que ainda rola esmaece e a aba ativa é levada à vista quando muda.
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
- **A aba ativa fica no endereço da página** (por exemplo, `?aba=historico`), para voltar, recarregar e compartilhar caindo na mesma aba.
- **O conteúdo das abas ocultas sai da página** (padrão do código). Por isso aba não serve para dividir formulário: o que foi digitado numa aba oculta se perde, a não ser que o produto guarde o estado.

## Responsivo

- No celular (abaixo de 768), a fila rola na horizontal (ver "Muitas abas e rolagem").
- Abas na vertical viram horizontais abaixo de 1024.
- Área de toque de no mínimo 44px de altura no celular: a aba tem 28px e fica dentro de uma área de 44px, por dentro da fila (que cresce sem mudar o layout).

## Acessibilidade

- Os papéis de lista de abas, aba e painel vêm do componente, junto com a ligação entre cada aba e o seu painel.
- **Mais de uma fila de abas na mesma página:** cada uma com nome acessível ("Seções do chamado").
- **A contagem faz parte do nome da aba** e o leitor de tela lê "Anexos, 3" (o `count` põe a vírgula só para o leitor de tela).
- Ícone decorativo, escondido do leitor de tela; o nome vem do rótulo.
- Foco sempre visível. Nunca tire o contorno de foco.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Dados, Histórico, Anexos no detalhe do chamado | Abas "Todos", "Abertos", "Fechados" para filtrar a lista (é Toggle Group) |
| "Anexos" com Badge "3" | "Anexos (3)" no texto do rótulo |
| Fila que rola de lado no celular, com a ativa à vista | Abas quebrando em duas linhas |
| Rótulo "Histórico" | Rótulo "Ver histórico do chamado" |
| Skeleton só dentro da aba que carrega | Tela inteira carregando ao trocar de aba |
| Formulário longo em seções na mesma página | Formulário dividido em abas com um Salvar só |

## Medidas

Geradas do código, nunca escritas à mão: altura da fila, padding de cada aba, espessura e cor do sublinhado e token de cada parte, em cada estado. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: fila de 36px de altura com 4px de espaço interno e 4px entre as abas (`line`); aba com 8px de padding lateral e 4px vertical, texto de 14px peso 500, 8px entre ícone, rótulo e Badge; ícone de 16px. Sublinhado de 2px na cor de primeiro plano, 5px abaixo da aba. No celular, a fila sublinhada tem 44px por dentro (8px de espaço interno, devolvidos com margem negativa) e a aba 28px. Esmaecido de 24px na borda que rola. Segmentado (`@deprecated`) com fundo `muted`, cantos de 12px na fila e 8px na aba. 8px entre a fila e o conteúdo.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Aba na URL:** não há apoio no componente; depende de cada produto.
- A variante segmentada (`default`) sai de vez quando os produtos deixarem de usar (hoje `@deprecated`, decisão 15).
