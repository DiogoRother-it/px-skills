# Casca de página

**Para que serve:** a estrutura de toda tela de produto do CITSmart X AI: o cabeçalho global no topo, a barra de carregamento, o conteúdo com as margens do grid e o lugar dos avisos. O produto põe só o conteúdo da tela; o resto vem pronto e igual em todos.
**Status:** `novo` · **Tipo:** bloco ([`blocos.md`](../blocos.md)) · **Implementação de referência:** React (@cit), no fim da ficha (ainda não existe) · **Contrato dos espaços:** [`contratos/casca-de-pagina.schema.json`](../contratos/casca-de-pagina.schema.json)

Decidido em 18/12/2026. Junta regras que já estavam nos fundamentos e nas fichas do Cabeçalho global, do Skip Link, do Page Progress, do Page Header e do Toast, e acrescenta o espaço do topo, o fundo da página e o lugar dos avisos.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Qualquer tela de produto do CITSmart X AI ou da Início | Entrar, recuperar a senha, segundo fator → **Telas de acesso**, que têm o próprio layout |
| | O produto não pode abrir: sem conexão na abertura, manutenção, sessão expirada → **Exception State** em tela cheia |
| | Uma área dentro da tela → **Card**, **Tabs** ou **Sheet**; a casca é a página inteira |

**Uma casca só.** O produto não monta a própria estrutura de página. Ele usa esta e preenche os espaços.

## Especificação

### Anatomia

De cima para baixo:

| # | Parte | O que leva | Fonte |
|---|---|---|---|
| 1 | Pular para o conteúdo | O primeiro item da ordem do Tab; aparece só com o foco | ficha do Skip Link |
| 2 | Cabeçalho global | A barra do topo, presa ao rolar | ficha do Cabeçalho global |
| 3 | Barra de carregamento | A barra fina logo abaixo do cabeçalho, ao trocar de página | ficha do Page Progress |
| 4 | Área de conteúdo | A região principal (`main`), alvo do "Pular para o conteúdo", com o fundo da página | esta ficha |
| 4.1 | Breadcrumb | Opcional; nunca na home | ficha do Cabeçalho global |
| 4.2 | Cabeçalho da página | Título, descrição, status e as ações da tela | ficha do Page Header |
| 4.3 | Conteúdo | O que é da tela, no grid de 12 colunas | fundamentos, seção 4 |
| 5 | Avisos | O lugar dos Toasts, no canto de cima à direita, abaixo do cabeçalho | ficha do Toast |
| 6 | Painéis laterais | Pergunte à IA, agentes e notificações, que abrem à direita, por cima do conteúdo | ficha do Cabeçalho global |

### Medidas

| Parte | Medida | Token |
|---|---|---|
| Altura do cabeçalho | 56px | ficha do Cabeçalho global |
| Margem lateral do conteúdo | 16px abaixo de 768px; 24px de 768px em diante, igual ao cabeçalho. O PX pode mudar no produto dele | fundamentos, seção 4 |
| Espaço entre o cabeçalho e o início do conteúdo | 24px; 16px abaixo de 768px | `--spacing` (grid de 8px) |
| Largura máxima do conteúdo | Sem limite (padrão). O PX pode definir uma, centralizando o conteúdo em telas largas | fundamentos, seção 4 |
| Avisos | 24px abaixo do cabeçalho (80px do topo) e 24px da borda direita; abaixo de 768px, 16px abaixo do cabeçalho (72px do topo) e 16px dos lados | ficha do Toast |
| Grid do conteúdo | 12 colunas no desktop, 8 no tablet, 4 no celular | fundamentos, seção 4 |

### Cores

| Parte | Token |
|---|---|
| Fundo da página (atrás do conteúdo) | `--page`: #f4f4f5 no claro, #09090b no escuro |
| Fundo do cabeçalho | `--background` (branco no claro) |
| Cards e superfícies sobre a página | `--card` (branco no claro, #141417 no escuro) |
| Texto | `--foreground`; o secundário, `--muted-foreground` (5,4:1 sobre `--page` no claro) |

Elementos com fundo `--muted` ficam dentro de um card, nunca direto sobre a página: no claro, `--muted` e `--page` são o mesmo cinza.

### Sombra

O cabeçalho ganha `shadow-header-bottom` só depois que a página rola; no topo, fica sem sombra (fundamentos, seção 7).

## Estados

| Estado | Como fica |
|---|---|
| Carregando a página nova | A barra de carregamento aparece abaixo do cabeçalho. A página antiga fica até a nova estar pronta; depois de 300ms sem dados, o esqueleto da nova aparece (ficha do Page Progress) |
| Página não encontrada, sem permissão, erro do sistema | O Exception State ocupa a área de conteúdo; o cabeçalho continua, para a pessoa ir a outro lugar |
| Sem conexão na abertura, manutenção, sessão expirada | O Exception State em tela cheia, sem a casca |

## Comportamento

- O cabeçalho fica preso no topo ao rolar; o conteúdo rola por baixo dele.
- Abrir um painel lateral não tira a pessoa da página: o painel fica por cima, e Esc fecha e devolve o foco a quem o abriu.

## Responsivo

| Largura | Como fica |
|---|---|
| Abaixo de 768px | Margem de 16px, grid de 4 colunas, avisos na largura da tela |
| 768 a 1023px | Margem de 24px, grid de 8 colunas |
| 1024px ou mais | Margem de 24px, grid de 12 colunas |

O cabeçalho segue as larguras da ficha dele (640, 1280 e 1440px).

## Acessibilidade

- Regiões: o cabeçalho é `header`, o menu do produto é `nav` com nome, a área de conteúdo é `main` com o id que o "Pular para o conteúdo" usa. Um `main` só por página.
- Um `h1` por página: o título do cabeçalho da página.
- Os avisos ficam numa região com `aria-live`, com nome ("Avisos").
- A ordem do Tab segue a ordem visual: pular para o conteúdo, cabeçalho, conteúdo (fundamentos, seção 9).

## O que é fixo e o que o produto preenche

Este é um bloco ([`blocos.md`](../blocos.md)). O contrato completo está em [`contratos/casca-de-pagina.schema.json`](../contratos/casca-de-pagina.schema.json).

**Fixo:** a ordem das partes, o fundo da página, o espaço do topo, o lugar dos avisos, o grid e as regiões de acessibilidade.

**O produto preenche:**

| Espaço | O que leva | Obrigatório | Formato | Sem o dado |
|---|---|---|---|---|
| `cabecalho` | Os espaços do Cabeçalho global | Sim | contrato do Cabeçalho global | Não existe tela de produto sem cabeçalho |
| `breadcrumb` | O caminho até a tela atual | Não | lista de itens com rótulo e destino; o último é a tela atual, sem destino | Não aparece. Na home, nunca aparece |
| `pagina` | O título, a descrição, o status e as ações da tela | O título, sim | contrato do Page Header | Sem descrição, status ou ações, a parte não aparece |
| `conteudo` | O conteúdo da tela | Sim | livre, no grid | |
| `largura-maxima` | Limite de largura do conteúdo, em px | Não | número | Sem limite |
| `margem-lateral` | Margem do conteúdo, se o produto quiser outra | Não | número em px, no grid de 8px, para 768px ou mais | 24px (16px abaixo de 768px) |
| `excecao` | Uma exceção no lugar do conteúdo | Não | contrato do Exception State | Mostra o conteúdo |

**Quando falta um dado:** a parte daquele espaço não aparece, e o resto da casca continua igual.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Usar a casca e preencher os espaços | Montar a estrutura da página no produto |
| Conteúdo em cards ou direto na página, sobre o `--page` | Fundo próprio da página, fora do token |
| Mudar a margem ou a largura máxima pelo espaço do contrato | Padding próprio no cabeçalho ou no conteúdo |
| Avisos pelo Toast da casca | Toast em outro canto ou cobrindo o cabeçalho |

## Implementação React (@cit)

**Ainda não existe.** Será montada sobre o Skip Link, o Cabeçalho global (que também ainda não existe), o Page Progress, o Page Header e o Toaster do `sonner` do @cit. Hoje o Toaster já sai abaixo do cabeçalho: `offset` de 80px no topo e 24px à direita, e `mobileOffset` de 72px no topo e 16px dos lados. O token já existe como `--page` (classe `bg-page`).

## O que muda no código

- **Componente novo** no @cit, com os espaços do contrato.
- **Cabeçalho global** precisa existir antes (ficha dele).
