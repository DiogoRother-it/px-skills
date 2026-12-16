# Empty

**Para que serve:** dizer por que uma área não tem o que mostrar e oferecer o próximo passo: lista sem nada ainda, busca ou filtro sem resultado, ou sem permissão para ver os itens.
**Status:** `beta` · **Código:** `registry/cit/ui/empty.tsx` (pronto: `EmptyState`; partes: `Empty`, `EmptyMedia`, `EmptyHeader`, `EmptyTitle`, `EmptyDescription`, `EmptyActions`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A lista, a tabela, o card ou o painel carregou e não tem nenhum item (padrão Estados Vazios) | O dado ainda está carregando → **Skeleton** (Guia 8) |
| A busca ou o filtro não achou nada | O dado não carregou por erro → **Alert** com "Tentar novamente", ou a linha de estado da **Table** com `variant="error"` (Guia 8) |
| A pessoa não tem permissão para ver os itens desta área, mas a página abre | A página inteira é proibida (o produto barra a rota) → tela de exceção "Sem permissão", não um vazio |
| Uma etapa do quadro ou um bloco do painel ficou sem itens | Um campo sem valor → "Não informado" ou o traço da regra da Table, nunca um vazio |
| | Corpo de uma tabela vazia → **Table** `TableStateRow`, que já é a linha de estado com a mesma regra |

**Parecidos:** Guia 8 (feedback). Padrão Estados Vazios da documentação antiga. Ficha da Table (tipos de vazio e linha de estado) e do Card (estado vazio do card).

## Variantes

Três tipos, pela causa do vazio (`kind`):

| Tipo | Nome no código | Quando usar | Ícone padrão |
|---|---|---|---|
| Primeiro acesso | `first-use` (padrão) | Ainda não há nenhum item. Ação de criar, quando a pessoa pode criar | Caixa de entrada, em `muted` |
| Sem resultado | `no-results` | A busca ou o filtro não achou nada. Diz o que foi buscado e oferece "Limpar filtros" | Lupa com X, em `muted` |
| Sem permissão | `no-permission` | A pessoa não tem acesso aos itens desta área. Diz a quem pedir | Cadeado, no tom de atenção (`warning`), como a tela de exceção |

Erro ao carregar **não é um tipo de vazio** (padrão Estados Vazios: distinguir vazio de erro). Use Alert ou a linha de estado da Table.

## Tamanhos

| Tamanho | Nome no código | Quando usar | Como fica |
|---|---|---|---|
| Seção | `section` (padrão) | Dentro de card, tabela, Sheet, Dialog, aba ou bloco de painel | Círculo de 48px com ícone de 24, título de 16px |
| Página | `page` | O conteúdo principal da página está vazio | Círculo de 64px com ícone de 32, título de 20px como h2, ocupa a altura livre |

O ícone conversa com as telas de exceção (círculo de 96px com ícone de 48), em escala menor: o vazio é um estado do conteúdo, não da página.

## Conteúdo

**Partes:** ícone (`EmptyMedia`), título (`EmptyTitle`), uma linha de explicação (`EmptyDescription`) e as ações (`EmptyActions`).

- **Título específico do contexto**, nunca genérico ("Sem dados"). Os textos padrão do `EmptyState` são neutros e existem para não deixar a área em branco: **troque pelo que falta**, como "Nenhum chamado ainda".
- **Sem resultado:** passe o termo em `query`, que entra no título ("Nenhum resultado para \"rede\""), e `onClearFilters`, que liga o botão "Limpar filtros".
- **Sem permissão:** diga a quem pedir quando o produto souber ("Peça acesso ao gestor do contrato"), pela `description`.
- **Uma linha** de explicação, que orienta o próximo passo. Sem parágrafo.
- **Ações:** só quando há algo que a pessoa pode fazer. Primeiro acesso, a ação de criar; sem resultado, "Limpar filtros"; sem permissão, o caminho para pedir acesso, se o produto tiver.
- **Ordem dos botões:** o secundário antes, o principal por último, à direita. No celular, empilhados na largura toda, com o principal em cima.
- **Primeiro acesso:** linguagem que encoraja ("Crie o primeiro contrato para começar").
- **Textos por prop** (ADR-0014): `title`, `description` e `labels` (padrões em pt-BR, em `DEFAULT_EMPTY_STATE_LABELS`).

| Texto | Prop | Padrão |
|---|---|---|
| Título do primeiro acesso | `labels.firstUseTitle` | "Nenhum item ainda" |
| Linha do primeiro acesso | `labels.firstUseDescription` | "Quando houver itens, eles aparecem aqui." |
| Título sem resultado | `labels.noResultsTitle` | "Nenhum resultado encontrado" |
| Título sem resultado, com termo | `labels.noResultsTitleWithQuery` | "Nenhum resultado para \"termo\"" |
| Linha sem resultado | `labels.noResultsDescription` | "Confira o que foi digitado ou limpe os filtros para ver todos os itens." |
| Botão de limpar | `labels.clearFilters` | "Limpar filtros" |
| Título sem permissão | `labels.noPermissionTitle` | "Você não tem acesso a estes itens" |
| Linha sem permissão | `labels.noPermissionDescription` | "Peça acesso a quem administra esta área." |

## Posição

- No lugar do conteúdo que faltou, centralizado na área. Cabeçalho da página, filtros, busca e abas continuam na tela: a pessoa precisa deles para sair do vazio.
- Ação de criar que já existe no cabeçalho da página continua lá. O botão do vazio repete a ação perto de onde o olho está.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Ícone no círculo, título, linha e ações | A área carregou sem itens |

O Empty não tem hover, foco nem desabilitado: quem recebe o foco são os botões dentro dele.

## Comportamento

- **Só aparece depois que a carga termina.** Enquanto carrega, é Skeleton; se falhou, é erro.
- **"Limpar filtros"** limpa a busca e os filtros e recarrega a lista. O foco vai para um lugar que continua na tela (a busca, por exemplo).
- **Vazio que vira lista:** quando o primeiro item chega (a pessoa criou), o vazio sai de uma vez, sem animação.

## Responsivo

- O texto quebra e fica centralizado em qualquer largura.
- Abaixo de 768px, os botões empilham na largura toda, com o principal em cima.

## Acessibilidade

- **O ícone fica escondido do leitor de tela.** Quem diz o que houve é o título.
- **Título como título da página** no tamanho `page` (h2 por padrão, `titleLevel` para outro nível). No `section`, é texto comum, para não encher a lista de títulos; passe `titleLevel` quando o vazio for a seção inteira.
- **Status nunca só por cor:** o tom de atenção do "sem permissão" acompanha o título que diz isso.
- Foco visível nos botões.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Nenhum chamado ainda" com "Novo chamado" | "Sem dados" |
| "Nenhum resultado para \"rede\"" com "Limpar filtros" | Lista em branco depois de filtrar |
| "Limpar filtros" (secundário) antes de "Novo contrato" (principal) | Principal à esquerda do secundário |
| Alert com "Tentar novamente" quando a lista não carregou | Vazio de primeiro acesso para um erro de servidor |
| Vazio `section` dentro do card | Vazio `page` espremido num card |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: `section` com padding de 32px em cima e embaixo e 16px dos lados; `page` com 64px em cima e embaixo e 24px dos lados, ocupando a altura livre. 16px entre ícone, texto e ações; 8px entre título e linha e entre os botões. Círculo de 48px com ícone de 24 (`section`) e de 64px com ícone de 32 (`page`), fundo `muted` e ícone `muted-foreground`; sem permissão, fundo `warning-bg` e ícone `warning`. Título em peso 600, 16px (`section`) ou 20px (`page`), em `foreground`; linha de 14px em `muted-foreground`; texto com largura máxima de 384px (`section`) ou 448px (`page`).

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Table:** a `TableStateRow` tem o desenho próprio (ícone de 32px solto, sem círculo). Alinhar ao Empty `section`. *Espera decisão: a linha de estado da Table passa a usar o Empty.*
- **Tamanhos do ícone** (48 e 64px, ícone de 24 e 32): proposta da ficha a partir das telas de exceção. *Espera decisão: a UX confirma a escala.*
- **Botão "Limpar filtros" secundário:** a proposta é secundário, porque a ação principal da página fica no cabeçalho. *Espera decisão: secundário ou principal quando é a única ação.*
- **Anúncio do sem resultado:** hoje o vazio não é anunciado ao leitor de tela. Na busca que filtra enquanto se digita, anunciar "Nenhum resultado" ajudaria. *Espera decisão: anunciar ou não.*
- **Tom do sem permissão:** usa o tom de atenção da tela de exceção. *Espera decisão: atenção ou neutro dentro de uma seção.*
