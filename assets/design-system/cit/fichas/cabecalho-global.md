# Cabeçalho global

**Para que serve:** a barra do topo, igual em todos os produtos do CITSmart X AI. Leva à marca e ao menu do produto, e às ações comuns: agentes, IA, busca, criar, notificações e conta, com a ajuda dentro da conta.
**Status:** `novo` · **Implementação de referência:** React (@cit), no fim da ficha (ainda não existe)

**Referência oficial:** a página "Top bar padrão CITSmart X AI" (`topbar-padrao.html`, exemplo do Autonomous), decisão do Diogo em 15/12. Ela substitui o cabeçalho do styleguide do ecossistema como referência. **O que está no arquivo vale como está**, com duas mudanças decididas depois (18/12/2026): o botão "+" de criar entra depois da Busca, e a Ajuda sai da barra para dentro do menu da conta. O arquivo é montado por JavaScript: para abrir, sirva por localhost.
**Requisitos:** "Requisito de integração do ecossistema CITSmart X AI", RQ-01 a RQ-18 e RQ-28 a RQ-32. Onde o requisito e o arquivo divergem, vale o arquivo.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Qualquer tela de produto do CITSmart X AI ou da Início | Navegar entre partes de uma mesma tela → **Tabs** (terceiro nível, RQ-01) |
| | Ações da tela (Exportar, Importar, o Novo de uma listagem) → **no conteúdo**, nunca na barra (RQ-07). A criação rápida do produto vai no **"+"** da barra |
| | Navegação lateral → **não existe mais** (decisão de 14/12). Toda navegação fica na barra |

**Um componente só.** O produto não monta a própria barra. Ele usa esta e preenche só o que é dele (ver "O que o produto preenche").

## Os dois estados oficiais

O componente tem os dois estados, e o produto escolhe um:

| Estado | Como fica | Quando |
|---|---|---|
| **Com drawer de aplicativos (padrão)** | Os nove pontos à esquerda da marca, abrindo o drawer do CITSmart com a Início e os produtos (RQ-03 e RQ-09 a RQ-12) | Padrão de todo produto |
| **Sem drawer de aplicativos** | A mesma barra, sem os nove pontos. O resto não muda | Exceção: o produto registra o motivo na seção dele do requisito |

O arquivo de referência mostra o estado sem drawer por causa de uma exceção. O drawer de aplicativos continua existindo e é o padrão (Diogo, 15/12). O drawer é um **Sheet** à esquerda: o componente `drawer` do shadcn saiu do DS (decisão 10).

## Especificação

A especificação sai desta ficha e do arquivo de referência, porque o componente ainda não existe no @cit. O que nenhum dos dois define fica como "não definido".

### Anatomia

Da esquerda para a direita, sempre nesta ordem:

| # | Parte | O que leva |
|---|---|---|
| 1 | Menu de aplicativos | Nove pontos, que abrem o drawer do CITSmart. Só no estado com drawer |
| 2 | Marca | Símbolo e nome do produto, na família "Lâmina e ponto" (RQ-28). O clique leva à home do produto |
| 3 | Menu do produto | Os domínios do produto. Cada domínio tem ícone no título e abre os subitens (as telas), que não têm ícone |
| 4 | Pílula de agentes | As tarefas dos agentes, em três fases. Sem tarefa, ela não aparece |
| 5 | Pergunte à IA | Abre o painel da IA à direita |
| 6 | Busca | Abre a busca com o chip do produto |
| 7 | Criar ("+") | Menu com o que se cria no produto (Novo chamado, Nova tarefa). Sem itens, não aparece (decidido em 18/12/2026) |
| 8 | Notificações | Sino com abas e contador |
| 9 | Conta | Idioma, tema, Ajuda e Sair, mais os itens próprios do produto. A Ajuda é um submenu da conta, não um botão na barra (decidido em 18/12/2026) |
| 10 | Faixa | 2px no verde CITSmart embaixo da barra inteira |

Nos dois estados oficiais:

| Estado | Partes, da esquerda para a direita |
|---|---|
| Com drawer de aplicativos (padrão) | 1 Menu de aplicativos · 2 Marca · 3 Menu do produto · 4 Pílula · 5 Pergunte à IA · 6 Busca · 7 Criar · 8 Notificações · 9 Conta, e a 10 Faixa embaixo |
| Sem drawer de aplicativos | 2 Marca · 3 Menu do produto · 4 Pílula · 5 Pergunte à IA · 6 Busca · 7 Criar · 8 Notificações · 9 Conta, e a 10 Faixa embaixo. Só some a parte 1 |

- **Um painel aberto por vez.** Abrir um fecha o outro.
- Na Início, a barra não tem menu do produto, pílula nem breadcrumb (RQ-02).
- Breadcrumb é opcional, fica no conteúdo e nunca aparece numa home (Derick, 02/12).

### Medidas

| Parte | Medida | Origem |
|---|---|---|
| Padding lateral da barra | 24px à esquerda e à direita a partir de 768px, e 16px abaixo disso: sempre o mesmo padding lateral do corpo da página (fundamentos, seção 4), para a marca e o conteúdo começarem na mesma linha. Substitui os 32px anteriores | decisão do Diogo (PX), 16/12/2026 |
| Botões de ícone (nove pontos, criar, IA, busca, notificações, conta) | 40px | arquivo de referência (RQ-05) |
| Faixa embaixo da barra | 2px | arquivo de referência (RQ-04) |
| Cortes de largura | 640, 1280 e 1440px | arquivo de referência (RQ-08) |
| Altura da barra | 56px | decisão do Diogo (PX), 17/12/2026 |
| Espaços entre as partes, tamanho da marca, da pílula e dos painéis | não definidos na ficha nem no código | |

### Cores

| Parte | Token |
|---|---|
| Faixa | `--primary` (o verde CITSmart) |
| Fundo da barra, texto, hover e foco dos botões | não definidos na ficha nem no código; foco segue a decisão 18 (2px em `--ring`, afastado 2px) |
| Domínio e tela atuais | o visual do arquivo de referência; não definido em token |

### Tipografia

Não definida na ficha nem no código. O menu do produto segue a ficha do Navigation Menu (`text-label` no domínio, `text-body` na tela).

## Menu do produto

- **Domínios** no título, cada um com ícone. O clique abre os subitens do domínio.
- **Subitens** (as telas) só com texto, sem ícone.
- O domínio da tela atual fica marcado como ativo, com `aria-current="page"` na tela atual.

## Pílula e painel de agentes

| Fase | Quando |
|---|---|
| Rodando | Os agentes estão fazendo tarefas. Anel de progresso |
| Aguardando você | Uma ou mais tarefas esperam a aprovação da pessoa. A pílula ganha destaque e a contagem |
| Concluíram | As tarefas terminaram |
| (Sem tarefa) | A pílula não aparece, nem desabilitada |

- O clique abre o painel de agentes, com **três camadas no mesmo corpo**: lista de tarefas → tarefa → agente. A pessoa entra e volta entre elas sem trocar de painel.
- Na aprovação: **Recusar** antes e a **aprovação nomeada pela ação** por último, à direita (por exemplo, "Isolar servidor", nunca "Aprovar").
- Em produto sem IA funcional, a pílula não existe (Derick, 02/12).

## Ações

| Ação | Regra |
|---|---|
| Pergunte à IA | Painel à direita. A conversa é a mesma em todas as abas, e cada resposta traz a fonte (RQ-16) |
| Busca | Abre com o chip do produto e "Buscar no {Produto}". O "/" abre a busca e troca o escopo. Outros produtos só entram quando a pessoa tira o chip (RQ-13 e RQ-14) |
| Criar ("+") | Botão de ícone "+" com Tooltip "Criar". Abre um menu com os itens que o produto preenche, cada um com ícone e texto ("Novo chamado"). Com um item só, o clique já executa, sem abrir menu. Sem itens, o botão não aparece. Não leva ações da tela aberta (decidido em 18/12/2026) |
| Notificações | Abas e contador. O clique leva à tela certa (RQ-15) |
| Conta | Idioma (os 7 da casca; em árabe, a tela vira da direita para a esquerda), tema claro ou escuro (a escolha fica guardada), Ajuda e Sair, que encerra a sessão no Keycloak (RQ-06). A Ajuda é um submenu com Tour guiado, Central de Ajuda, Notas de atualização e Atalhos de teclado (decidido em 18/12/2026). O produto pode pôr itens próprios aqui |

## Integrado ou individual

| Modo | O que muda |
|---|---|
| Integrado ao ecossistema | Tudo como acima |
| Individual (sem integração) | Os cartões dos agentes mostram só o símbolo do produto. A busca fica presa no produto: chip sem ×, sem troca, "Buscar no {Produto}". As notificações são só do produto |

## Estado da operação e crise

- **Crise** (alerta máximo): as bordas da janela pulsam e um aviso aparece embaixo, em qualquer tela, até a pessoa clicar em **"Estou ciente"** (RQ-20).
- Os outros estados (tudo em dia, atenção, alerta, crítico) mudam a home e a fase da pílula. Não interrompem a pessoa.
- Com "reduzir movimento", as bordas não pulsam (RQ-32).

## Responsivo

| Largura | Como fica |
|---|---|
| 1440px ou mais | Modo normal |
| 1280 a 1439px | Modo compacto: a marca fica só com o símbolo |
| 640 a 1279px | Os domínios vão para o botão de menu |
| Abaixo de 640px | Menu em tela cheia, em acordeão, com a ajuda no pé |

- As larguras são iguais em todo produto.
- Esc fecha o menu e devolve o foco ao botão (RQ-08 e RQ-31).
- Conferir em 375, 800, 1280 e 1440px, como o arquivo oferece, além de 390, 820 e 1440 do RQ-30.

## O que é fixo e o que o produto preenche

Este é um bloco ([`blocos.md`](../blocos.md)).

**Fixo:** a ordem dos elementos, as larguras, as fases, o comportamento, os dois estados (com e sem drawer de aplicativos) e os dois modos (integrado e individual). O produto escolhe o estado e o modo, mas não monta a própria barra.

**Contrato dos espaços:** [`contratos/cabecalho-global.schema.json`](../contratos/cabecalho-global.schema.json).

| Espaço | O que leva | Obrigatório | Sem o dado |
|---|---|---|---|
| `produto` | Nome, símbolo e o destino da home | Sim | |
| `estado` | `com-drawer` (padrão) ou `sem-drawer` | Não | Com drawer |
| `modo` | `integrado` (padrão) ou `individual` | Não | Integrado |
| `menu` | Domínios, cada um com rótulo, ícone e as telas (rótulo e destino) | Não | O menu não aparece (como na Início) |
| `agentes` | Tarefas, com título, fase (`rodando`, `aguardando`, `concluida`), agentes e passos | Não | A pílula não aparece |
| `ia` | As sugestões de pergunta | Não | O Pergunte à IA não aparece |
| `busca` | As telas que a busca encontra | Não | A busca não aparece |
| `criar` | Itens do "+", com rótulo, ícone e destino | Não | O "+" não aparece |
| `notificacoes` | Título, texto, data, destino, lida e aba | Não | O sino não aparece |
| `conta` | Nome e foto da pessoa e os itens próprios do produto | Não | Só os itens padrão (idioma, tema, Ajuda, Sair) |
| `ajuda` | O destino da Central de Ajuda | Não | A Central de Ajuda não aparece no submenu |
| `crise` | Desde quando, o que aconteceu, o impacto e o que os agentes fazem | Não | O aviso não aparece |

Em resumo, o produto preenche só isto:
- o símbolo e o nome do produto;
- os domínios e as telas do menu;
- as tarefas, os agentes, os passos e os textos de cada um;
- os itens do "+" (o que se cria no produto e para onde cada um leva);
- as sugestões da IA, as telas da busca e as notificações;
- os itens próprios do menu da conta e a central de ajuda;
- o texto do aviso de crise: há quanto tempo, o que aconteceu, o impacto e o que os agentes fazem.

**Quando falta um dado:** a parte correspondente não aparece. Sem itens de criar, o "+" não aparece; sem tarefas, a pílula não aparece.

## Acessibilidade

- A barra é um `<header>`, e o menu do produto fica num `<nav>` com nome ("Navegação do {Produto}").
- Todo botão de ícone tem nome acessível e Tooltip com o mesmo texto. O botão de nove pontos se chama "Abrir os aplicativos".
- Tela atual com `aria-current="page"`, não só a cor.
- Todo fluxo pelo teclado; Esc fecha o painel aberto e devolve o foco a quem o abriu (RQ-31).
- Contraste AA em claro e escuro (RQ-30).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Usar o componente e preencher só o que é do produto | Montar uma barra própria para o produto |
| Ações da tela no conteúdo; criação rápida do produto no "+" | Botão "Novo" ou "Exportar" solto na barra |
| Esconder a pílula sem tarefa ou sem IA | Mostrar a pílula vazia ou desabilitada |
| Aprovação nomeada pela ação, à direita de Recusar | Botão "Aprovar" genérico |
| Um painel aberto por vez | IA e notificações abertas ao mesmo tempo |
| Itens próprios do produto no menu da conta | Botão extra do produto na barra, ou a Ajuda como botão separado |

## Requisito de integração

RQ-04, RQ-05 e RQ-08 foram atualizados em 15/12 para seguir o arquivo de referência: domínios com subitens e faixa de 2px embaixo da barra; "Pergunte à IA", o conteúdo da ajuda e os botões de 40px; e as larguras de 640, 1280 e 1440px.

## Implementação React (@cit)

**Ainda não existe.** Hoje há só o `Navbar` genérico (`registry/cit/ui/navbar.tsx`), que serve de base, com `NavbarLink` e `NavbarMobile`. O componente novo será montado sobre `Navbar`, `NavigationMenu`, `DropdownMenu`, `Sheet`, `Command`, `Tooltip` e `Skeleton`.

## O que muda no código

- **Componente novo** no @cit, montado sobre `Navbar`, `Navigation Menu`, `Dropdown Menu`, `Sheet`, `Command`, `Tooltip` e `Skeleton`, com os dois estados (com drawer de aplicativos, o padrão, e sem drawer) e os dois modos (integrado e individual).
- **`NavbarLink` ativo:** hoje pinta o fundo `accent`. Seguir o arquivo de referência.
- **Cortes:** o `NavbarMobile` troca em 768px (`md`). A barra usa 640, 1280 e 1440px.
- **Botões de ícone:** 40px.
- **Criar ("+") e Ajuda na conta:** o componente novo já nasce com o "+" depois da Busca e com a Ajuda como submenu da conta.
- **Pílula e painel de agentes:** componentes novos, com as três fases e as três camadas.
- **Aviso de crise:** componente novo, com as bordas pulsando e o "Estou ciente".
- **`sidebar`:** **continua no @cit** (Diogo, 15/12), mas não é a navegação de produto do CITSmart X AI, que fica na barra (decisão de 14/12). Tirar a Sidebar dos exemplos de navegação de produto do CITSmart X AI.
