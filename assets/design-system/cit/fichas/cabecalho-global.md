# Cabeçalho global

**Para que serve:** a barra do topo, igual em todos os produtos do CITSmart X AI. Leva à marca e ao menu do produto, e às ações comuns: agentes, IA, busca, criar, notificações e conta, com a ajuda dentro da conta.
**Status:** `novo` · **Implementação de referência:** React (@cit), no fim da ficha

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

A especificação sai desta ficha e do arquivo de referência. O que nenhum dos dois define fica como "não definido", e o componente do @cit usa os tokens do DS nesses pontos.

### Anatomia

Da esquerda para a direita, sempre nesta ordem:

| # | Parte | O que leva |
|---|---|---|
| 1 | Menu de aplicativos | Nove pontos, que abrem o drawer do CITSmart. Só no estado com drawer |
| 2 | Marca | Símbolo e nome do produto, na família "Lâmina e ponto" (RQ-28). O clique leva à home do produto |
| 3 | Menu do produto | As abas do produto, cada uma com ícone: aba que leva direto à tela (Tickets, Problemas) ou domínio que abre as telas dele. No fim, o "Mais", com o resto das telas |
| 4 | Pílula de agentes | As tarefas dos agentes, em três fases. Sem tarefa, ela não aparece |
| 5 | Pergunte à IA | Abre o painel da IA à direita |
| 6 | Busca | Abre a busca com o chip do produto |
| 7 | Criar ("+") | Menu com o que se cria no produto (Novo chamado, Nova tarefa). Sem itens, não aparece (decidido em 18/12/2026) |
| 8 | Notificações | Sino com abas e contador |
| 9 | Conta | Nome e e-mail da pessoa, Tour guiado, os itens próprios do produto, idioma, tema, Acessibilidade (abre o painel de acessibilidade num Sheet pela direita, decidido em 18/12/2026), Ajuda e Sair. A Ajuda é um submenu da conta, não um botão na barra (decidido em 18/12/2026) |
| 10 | Faixa | 2px no verde CITSmart embaixo da barra inteira |

Nos dois estados oficiais:

| Estado | Partes, da esquerda para a direita |
|---|---|
| Com drawer de aplicativos (padrão) | 1 Menu de aplicativos · 2 Marca · 3 Menu do produto · 4 Pílula · 5 Pergunte à IA · 6 Busca · 7 Criar · 8 Notificações · 9 Conta, e a 10 Faixa embaixo |
| Sem drawer de aplicativos | 2 Marca · 3 Menu do produto · 4 Pílula · 5 Pergunte à IA · 6 Busca · 7 Criar · 8 Notificações · 9 Conta, e a 10 Faixa embaixo. Só some a parte 1 |

- **Um painel aberto por vez.** Abrir um fecha o outro.
- Na Início, a barra não tem menu do produto, pílula nem breadcrumb (RQ-02).
- Breadcrumb é opcional, fica no conteúdo e nunca aparece numa home (Derick, 02/12).
- **A troca de idioma fica só no menu da conta (avatar)**, em Idioma (decidido em 22/12/2026). Nenhuma tela, barra ou cabeçalho do produto tem outro seletor de idioma: nada de fila de botões ou seletor solto. Tela sem o cabeçalho (login, erro solto) segue o idioma guardado da pessoa ou o do navegador.
- **Ordem do menu da conta** (decidido em 29/12/2026), em três blocos separados por linha:
  1. Nome, com o e-mail embaixo; **Tour guiado**; os itens próprios do produto (Meu perfil, Configurações). Item que depende de permissão só aparece para quem tem. Sem tour nem itens próprios, este bloco fica só com o nome e o e-mail.
  2. Idioma, Tema, Acessibilidade e **Ajuda**.
  3. Sair.
- **Submenu Ajuda:** Central de Ajuda, Notas de atualização e Atalhos de teclado; depois de uma linha, **Política de privacidade** e **Termos de uso**, com o mesmo nome em todos os produtos. Item sem destino não aparece, e a Ajuda some se não sobrar nenhum. O Tour guiado fica fora da Ajuda. Central de Ajuda, política e termos abrem em outra aba.
- **Itens do menu da conta com ícone** (decidido em 22/12/2026): Tour guiado leva a bússola; Idioma leva a bandeira do idioma escolhido **à esquerda, no lugar do ícone**, como os outros itens (sem o ícone de idiomas e nunca solta entre o texto e a seta); Tema, o sol ou a lua do tema atual; Acessibilidade, o ícone de acessibilidade; Ajuda, o ponto de interrogação; Sair, a seta de saída. Dentro do submenu de Idioma, cada idioma tem a bandeira antes do nome; no de Tema, o sol e a lua.
- **Idiomas obrigatórios:** português (pt-BR, Brasil), inglês (en-US, Estados Unidos), espanhol (es-ES, Espanha) e árabe (ar-SA, Arábia Saudita). Cada um escrito na própria língua ("Português", "English", "Español", "العربية"). Em árabe, a tela vira da direita para a esquerda.
- **Bandeira em imagem (SVG), nunca em emoji:** o Windows não desenha bandeira em emoji e mostra as letras do país. O @cit traz as bandeiras do pacote `country-flag-icons` (licença MIT), com 18 por 12px, a proporção 3:2 do desenho (numa caixa 4:3, sobra uma faixa em cima e embaixo e a bandeira parece cortada), e contorno de 1px em `--border`.

### Medidas

| Parte | Medida | Origem |
|---|---|---|
| Padding lateral da barra | 24px à esquerda e à direita a partir de 768px, e 16px abaixo disso: sempre o mesmo padding lateral do corpo da página (fundamentos, seção 4), para a marca e o conteúdo começarem na mesma linha. Substitui os 32px anteriores | decisão do Diogo (PX), 16/12/2026 |
| Botões de ícone (nove pontos, criar, IA, busca, notificações, conta) | 40px | arquivo de referência (RQ-05) |
| Faixa embaixo da barra | 2px | arquivo de referência (RQ-04) |
| Cortes de largura | 640, 1024, 1280 e 1440px | arquivo de referência (RQ-08); 1024px decidido em 22/12/2026 |
| Painel do "Mais" | Em colunas, 784px de largura, em três colunas iguais com divisória de 1px; aberto, 1120px, em 4 colunas com 16px entre elas. Nos dois: no máximo a tela menos 32px, 16px de padding, busca de 32px, linhas de no mínimo 32px, 4px entre elas; altura até o fim da janela, com rolagem por dentro | decidido em 29/12/2026 |
| × de esquecer a última tela | 24px | decidido em 22/12/2026 |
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

Decidido em 22/12/2026, no modelo do ITSM.

**Abas do topo.** Cada item tem ícone e é de um destes dois tipos, que o produto escolhe por item:
- **Aba direta:** leva direto à tela (Tickets, Problemas, Conhecimentos).
- **Domínio:** abre um menu com as telas dele, só com texto, sem ícone.

A aba ou o domínio da tela atual fica marcado como ativo, com `aria-current="page"` na tela atual.

**Quem cede espaço primeiro** (decidido em 22/12/2026), a partir de 1024px:
1. **Abas com ícone e nome e a pílula de agentes completa**, sempre que cabem.
2. Se não cabem, **a pílula de agentes fica compacta** (o ícone, o anel e a porcentagem) e as abas continuam com o nome.
3. Se nem assim cabem, **as abas ficam só com o ícone**, com o nome no Tooltip e para o leitor de tela.

A barra nunca rola de lado, e nada passa por baixo das ações da direita. **Abaixo de 1024px**, o menu vai para a gaveta (ver Responsivo) e a pílula volta a ser a completa.

### O "Mais"

O "Mais" fica no fim das abas e leva o resto das telas do produto. **O produto decide o que vai nele:** um Acesso rápido opcional e a árvore de módulos (módulo › grupo › tela). Não é o lugar das abas que não cabem: as abas encolhem para o ícone.

**Fechado:** o botão "Mais" com a seta para baixo. Ele fica marcado quando a tela atual mora nele.

**Aberto: dois formatos** (decidido em 29/12/2026). **O produto declara o formato** e fica nele: o menu não muda de forma quando entra uma tela nova.

| Formato | Identificador | Quando usar | Como fica |
|---|---|---|---|
| **Aberto** | `open` | Rolagem pequena ou média: tudo cabe em até **duas alturas do painel** numa tela de 14 polegadas (cerca de 100 telas), em no máximo três camadas (módulo › grupo › tela). Modelo do Hive | Tudo à vista. Cada módulo é uma seção, com ícone e título, separada por linha. Dentro, 4 colunas: o grupo vira subtítulo cinza, com as telas embaixo |
| **Em colunas** | `columns` | Acima disso: mais telas ou uma quarta camada. Modelo do GRC-SEC e do ITSM (296 telas, 4 camadas) | Três colunas lado a lado: módulos (com o Acesso rápido em cima), grupos e telas |

**Nos dois formatos:**
- Abre para baixo, alinhado pelo fim do botão "Mais"; se não cabe, encosta do outro lado. Nunca passa da altura da janela: rola por dentro, e a página não.
- **Busca única no alto**, "Pesquise aqui", em todos os módulos. Cada resultado diz o caminho ("Processos › Gerência de Portfólio e Catálogo"). Sem resultado: "Nenhuma tela encontrada". Ao abrir, o foco vai para ela.
- A tela atual fica marcada, com um **ponto verde** ("você está aqui" para o leitor de tela), e o painel já abre rolado até ela.
- **Nome longo quebra linha**, nunca é cortado.
- Acesso rápido é opcional: telas soltas, com ícone, antes dos módulos.

**Só em colunas:**
- A **seta ›** em `--muted-foreground` diz que o item tem telas dentro; o grupo mostra quantas.
- Troca de coluna por **clique ou pelas setas do teclado**, nunca ao passar o mouse.
- Abre no caminho da tela atual (o módulo e o grupo dela, com o ponto verde nos dois). Fora do "Mais", abre no primeiro módulo, e a terceira coluna diz "Escolha um grupo para ver as telas".
- Um módulo sem grupos ocupa as duas colunas da direita com as telas dele.
- A quarta camada (subgrupo) vira título dentro da terceira coluna, sem mais uma coluna.
- Cada coluna rola por si.

**O "Mais" lembra o último:**
- Depois de abrir uma tela pelo "Mais", o botão vira **dividido**: "Mais ▾ | nome da tela". Ele continua assim nas abas fixas.
- "Mais" abre o menu. O nome volta direto à última tela, **como a pessoa a deixou** (filtros, busca, item aberto). Isso é do produto: a rota guarda o estado ou a tela o restaura.
- Um **×** de 24px à direita do nome ("Esquecer {tela}") esquece a tela, e o botão volta a ser só "Mais", sem navegar.
- Quando falta espaço, o nome da tela encolhe, cortado com reticências, e aparece inteiro no Tooltip.
- Sem lista de "Recentes" no menu e sem aba nova no cabeçalho.
- Uma tela sem item próprio conta como a tela-mãe (a visão do contrato acende "Mais | Portfólio").
- Uma tela do "Mais" que também é uma aba fixa abre a aba fixa e não vira o atalho.
- O verde do atalho é só o hover.

## Pílula e painel de agentes

| Fase | Quando | Como fica |
|---|---|---|
| Rodando | Os agentes estão fazendo tarefas | Contorno `--border`, fundo `--background`. Ponto de 8px no verde da IA (`--agents-ai`), pulsando; "1 tarefa ·" e o robô com o número de agentes; divisor; anel no verde da IA (`--agents-ai-ring`) e a porcentagem |
| Aguardando você | Uma ou mais tarefas esperam a aprovação da pessoa | Fundo âmbar (`--agents-waiting-bg`), borda `--agents-waiting-border`, texto `--agents-waiting-ink`, hover `--agents-waiting-hover`; ícone de mão, "1 aguardando você", divisor, anel âmbar (`--agents-waiting-ring`) e a porcentagem. A borda chama, pulsando |
| Concluíram | As tarefas terminaram | Texto `--muted-foreground`, check no teal da plataforma (`--agents-done-ink`), "Agentes concluíram" e 100% |
| (Sem tarefa) | | A pílula não aparece, nem desabilitada |

**Medidas da pílula** (styleguide do ecossistema): 32px de altura, raio total, 12px nas laterais (medida própria da pílula, fora da grade de 8, decisão de 15/12/2026), 8px entre as partes, texto de 14px peso 500, divisor de 1px por 16px, anel de 16px.

**Completa e compacta:**
- **Completa:** o ícone da fase, o texto (rodando: "1 tarefa ·" e o robô com o número de agentes; nas outras fases, "1 aguardando você" ou "Agentes concluíram"), o divisor, o anel e a porcentagem.
- **Compacta:** o ícone da fase, o anel e a porcentagem. Ela entra só quando o espaço falta, antes de as abas perderem o nome (ver Menu do produto).
- Abaixo de 640px: o ícone da fase e a porcentagem.
- Com movimento reduzido, o ponto e a borda não pulsam.

As cores do verde da IA, do âmbar e do teal são **reservadas** (styleguide do ecossistema): não mudam com a marca do produto. O nome completo da fase vai para o leitor de tela em toda largura.

- **Os painéis fazem parte do bloco** (decidido em 18/12/2026): o painel de agentes e o da IA vêm prontos no cabeçalho, e o produto decide se tem cada um. Sem tarefas de agentes, não há pílula nem painel; sem IA, não há o botão nem o painel.
- O clique abre o painel de agentes, com **três camadas no mesmo corpo**: lista de tarefas → tarefa → agente. A pessoa entra e volta entre elas sem trocar de painel.
- Na aprovação: **Recusar** antes e a **aprovação nomeada pela ação** por último, à direita (por exemplo, "Isolar servidor", nunca "Aprovar").
- Em produto sem IA funcional, a pílula não existe (Derick, 02/12).

## Ações

| Ação | Regra |
|---|---|
| Pergunte à IA | Painel à direita. A conversa é a mesma em todas as abas, e cada resposta traz a fonte (RQ-16) |
| Busca | Abre com o chip do produto e "Buscar no {Produto}". O "/" (fora de campo de texto) e Ctrl/Cmd+K (em qualquer lugar) abrem a busca, que é a paleta da tela; o "/" troca o escopo. Outros produtos só entram quando a pessoa tira o chip (RQ-13 e RQ-14) |
| Criar ("+") | Botão de ícone "+" com Tooltip "Criar". Abre um menu com os itens que o produto preenche, cada um com ícone e texto ("Novo chamado"). Com um item só, o clique já executa, sem abrir menu. Sem itens, o botão não aparece. Não leva ações da tela aberta (decidido em 18/12/2026) |
| Notificações | Abas e contador. O clique leva à tela certa (RQ-15) |
| Conta | Idioma, com a bandeira de cada um (português, inglês, espanhol e árabe obrigatórios; em árabe, a tela vira da direita para a esquerda), tema claro ou escuro (a escolha fica guardada), Ajuda e Sair, que encerra a sessão no Keycloak (RQ-06). O Tour guiado é o primeiro item, e a Ajuda é um submenu com Central de Ajuda, Notas de atualização, Atalhos de teclado, Política de privacidade e Termos de uso (decidido em 29/12/2026). O produto pode pôr itens próprios logo depois do tour |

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
| 1024 a 1279px | As abas ficam com ícone e nome; só com o ícone, e o nome no Tooltip, quando os nomes não cabem (decidido em 22/12/2026) |
| 640 a 1023px | As abas, os domínios e o "Mais" vão para o botão de menu (gaveta) |
| Abaixo de 640px | Menu em tela cheia, em acordeão, com a ajuda no pé. Os nove pontos saem da barra e os aplicativos ficam no topo da gaveta do menu; a pílula fica só com o anel, a contagem ou o check (decidido em 18/12/2026) |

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
| `menu` | As abas: rótulo, ícone e o destino (aba direta) ou as telas (domínio) | Não | As abas não aparecem (como na Início) |
| `mais` | O formato (`aberto` ou `colunas`), Acesso rápido (telas com ícone, opcional), a árvore de módulos (módulo › grupo › tela) e a tela atual | Não | O "Mais" não aparece |
| `agentes` | Tarefas, com título, fase (`rodando`, `aguardando`, `concluida`), progresso, agentes, passos e a aprovação | Não | A pílula e o painel de agentes não aparecem |
| `ia` | A conversa do painel e as sugestões de pergunta | Não | O Pergunte à IA e o painel não aparecem |
| `busca` | As telas que a busca encontra | Não | A busca não aparece |
| `criar` | Itens do "+", com rótulo, ícone e destino | Não | O "+" não aparece |
| `notificacoes` | Título, texto, data, destino, lida e aba | Não | O sino não aparece |
| `conta` | Nome, e-mail e foto da pessoa e os itens próprios do produto | Não | Só os itens padrão (idioma, tema, Ajuda, Sair) |
| `ajuda` | Se o produto tem tour, notas de atualização e atalhos, e os destinos da Central de Ajuda, da Política de privacidade e dos Termos de uso | Não | O item sem o dado não aparece |
| `crise` | Desde quando, o que aconteceu, o impacto e o que os agentes fazem | Não | O aviso não aparece |

Em resumo, o produto preenche só isto:
- o símbolo e o nome do produto;
- as abas e os domínios do menu, o que vai no "Mais" (Acesso rápido e módulos) e o formato dele;
- as tarefas, os agentes, os passos e os textos de cada um;
- os itens do "+" (o que se cria no produto e para onde cada um leva);
- as sugestões da IA, as telas da busca e as notificações;
- os itens próprios do menu da conta e a central de ajuda;
- o texto do aviso de crise: há quanto tempo, o que aconteceu, o impacto e o que os agentes fazem.

**Quando falta um dado:** a parte correspondente não aparece. Sem itens de criar, o "+" não aparece; sem tarefas, a pílula não aparece.

**Menu da conta: o PX informa o que o produto já tem** (decidido em 29/12/2026). O que o produto ainda não tem fica oculto: nada de item desabilitado, "em breve" ou link vazio. Quando o conteúdo ficar pronto, o item aparece no lugar dele. O PX responde, por produto:

| Item | O que informar |
|---|---|
| Tour guiado | Se o produto tem um tour pronto |
| Itens próprios (Meu perfil, Configurações) | Nome, ícone, endereço e quem pode ver |
| Central de Ajuda | O endereço, se existir |
| Notas de atualização | Se o produto publica as notas |
| Atalhos de teclado | Se o produto tem atalhos |
| Política de privacidade | O endereço, se existir |
| Termos de uso | O endereço, se existir |

Se nenhum item da Ajuda existir, a Ajuda some inteira. A linha entre os blocos só aparece quando há conteúdo dos dois lados.

## Acessibilidade

- A barra é um `<header>`, e o menu do produto fica num `<nav>` com nome ("Navegação do {Produto}").
- Todo botão de ícone tem nome acessível e Tooltip com o mesmo texto. O botão de nove pontos se chama "Abrir os aplicativos".
- Tela atual com `aria-current="page"`, não só a cor.
- Aba só com o ícone: o nome fica no Tooltip e no texto para o leitor de tela.
- No "Mais", a busca tem nome ("Pesquisar telas do Mais"). Seta para baixo na busca entra na lista, e seta para cima no primeiro item volta para a busca. Em colunas, a seta para a direita entra na coluna seguinte (e abre o módulo ou o grupo) e a seta para a esquerda volta ao item que a abriu; em árabe, ao contrário. Módulo e grupo dizem se estão abertos (`aria-expanded`). O nome da última tela diz "Voltar para {tela}" e o × diz "Esquecer {tela}".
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

`registry/cit/ui/global-header.tsx`, instalado com `npx shadcn add @cit/global-header`. Cada espaço do contrato é uma prop: `product`, `appsDrawer` (o `estado`; `true` é com drawer), `apps` (conteúdo do drawer, vem do ecossistema), `mode`, `menu`, `agents` (`tasks`, `onApprove`, `onReject`; o painel de três camadas vem pronto), `ai` (`content` é a conversa, mostrada no painel à direita), `search`, `create`, `notifications`, `account`, `languages`, `theme`, `help`, `onSignOut` e `crisis`. Prop ausente: a parte não aparece.

```tsx
<GlobalHeader
  product={{ name: "ITSM", symbol: <Headset />, href: "/" }}
  apps={[{ label: "Início", href: "/inicio" }, { label: "ITSM", href: "/", current: true }]}
  menu={[
    { label: "Tickets", icon: <FileText />, href: "/tickets", current: true },
    { label: "Relatórios", icon: <Folder />, screens: [{ label: "Painéis", href: "/paineis" }] },
  ]}
  more={{
    layout: "columns",
    currentHref: rotaAtual,
    quickAccess: [{ label: "Itens de configuração", href: "/cmdb", icon: <Building2 /> }],
    modules: [
      {
        label: "Processos",
        children: [
          { label: "Gerência de Portfólio e Catálogo", children: [{ label: "Portfólio", href: "/portfolio" }] },
        ],
      },
    ],
  }}
  ai={{ content: <ConversaDaIa /> }}
  agents={{ tasks: tarefas, onApprove: aprovar, onReject: recusar }}
  search={{ items: telasDaBusca }}
  create={[{ label: "Novo ticket", icon: <Plus />, href: "/tickets/novo" }]}
  notifications={{ items: notificacoes, tabs: [{ value: "minhas", label: "Minhas" }] }}
  account={{ name: usuario.nome, email: usuario.email, items: itensDoProduto }}
  theme={{ value: tema, onChange: setTema }}
  help={{ onTour: iniciarTour, helpCenterHref: "/ajuda", privacyHref: "/privacidade", termsHref: "/termos" }}
  onSignOut={sair}
  progress={<PageProgress loading={carregando} />}
  renderLink={(p) => <Link to={p.href} {...p} />}
/>
```

- **Acessibilidade e atalho:** `accessibility` liga o item "Acessibilidade" no menu da conta, que abre o `AccessibilitySheet`; Ctrl/Cmd+K abre a busca, além do "/".
- **O que já faz sozinho:** a ordem, os 56px, a faixa de 2px, 24px dos lados (16px abaixo de 768px), a sombra só depois de rolar, as larguras (marca só com o símbolo de 1280 a 1439px, menu na gaveta abaixo de 1024px, gaveta em tela cheia com a ajuda no pé e os aplicativos no topo abaixo de 640px), o "/" que abre a busca, o chip do produto (sem × no modo `standalone`), o "+" que executa direto com um item só, as abas só com o ícone quando os nomes não cabem, o "Mais" (nos dois formatos de `more.layout`, com busca, "você está aqui" e o botão dividido que lembra a última tela, guardada no `sessionStorage`), o painel de agentes (lista, tarefa e agente, com a aprovação e Esc devolvendo o foco à pílula), o painel da IA, o contador do sino e o aviso de crise com as bordas pulsando (paradas com movimento reduzido).
- **Textos:** todos trocáveis por `labels`, com pt-BR por padrão (ADR-0014).
- **Roteador:** `renderLink` troca o `<a>` pelo link do roteador do produto.
- **Demonstração:** prancha 12 da vitrine, com dados do ITSM.

## O que muda no código

Nada pendente na ficha. O componente `global-header` segue a ficha, com os painéis, o "Mais" e as larguras.
