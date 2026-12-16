# Empty

**Para que serve:** dizer por que uma área não tem o que mostrar e oferecer o próximo passo: lista sem nada ainda, busca ou filtro sem resultado, ou sem permissão para ver os itens.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A lista, a tabela, o card ou o painel carregou e não tem nenhum item (padrão Estados Vazios) | O dado ainda está carregando → **Skeleton** (Guia 8) |
| A busca ou o filtro não achou nada | O dado não carregou por erro → **Alert** com "Tentar novamente", ou a linha de estado da **Table** no tipo erro (Guia 8) |
| A pessoa não tem permissão para ver os itens desta área, mas a página abre | A página inteira é proibida (o produto barra a rota) → tela de exceção "Sem permissão", não um vazio |
| Uma etapa do quadro ou um bloco do painel ficou sem itens | Um campo sem valor → "Não informado" ou o traço da regra da Table, nunca um vazio |
| | Corpo de uma tabela vazia → a **linha de estado da Table**, que já segue a mesma regra |

**Parecidos:** Guia 8 (feedback). Padrão Estados Vazios da documentação antiga. Ficha da Table (tipos de vazio e linha de estado) e do Card (estado vazio do card).

## Variantes

Três tipos, pela causa do vazio:

| Tipo | Identificador | Quando usar | Ícone padrão |
|---|---|---|---|
| Primeiro acesso | `first-use` (padrão) | Ainda não há nenhum item. Ação de criar, quando a pessoa pode criar | Caixa de entrada, em `muted` |
| Sem resultado | `no-results` | A busca ou o filtro não achou nada. Diz o que foi buscado e oferece "Limpar filtros" | Lupa com X, em `muted` |
| Sem permissão | `no-permission` | A pessoa não tem acesso aos itens desta área. Diz a quem pedir | Cadeado, no tom de atenção (`warning`), como a tela de exceção |

Erro ao carregar **não é um tipo de vazio** (padrão Estados Vazios: distinguir vazio de erro). Use Alert ou a linha de estado da Table.

## Tamanhos

| Tamanho | Identificador | Quando usar | Como fica |
|---|---|---|---|
| Seção | `section` (padrão) | Dentro de card, tabela, Sheet, Dialog, aba ou bloco de painel | Círculo de 48px com ícone de 24, título de 16px |
| Página | `page` | O conteúdo principal da página está vazio | Círculo de 64px com ícone de 32, título de 20px como h2, ocupa a altura livre |

O ícone conversa com as telas de exceção (círculo de 96px com ícone de 48), em escala menor: o vazio é um estado do conteúdo, não da página.

## Especificação

**Anatomia**

1. Contêiner: coluna centralizada, no lugar do conteúdo.
2. Ícone: dentro de um círculo de fundo suave (ou uma ilustração própria, sem moldura).
3. Título.
4. Linha de explicação.
5. Ações (opcional): a fila de botões.

**Medidas**

| Medida | `section` | `page` | Origem |
|---|---|---|---|
| Padding vertical | 32px | 64px | `py-8` / `py-16` |
| Padding lateral | 16px | 24px | `px-4` / `px-6` |
| Altura | pelo conteúdo | ocupa a altura livre | `flex-1` no `page` |
| Espaço entre ícone, texto e ações | 16px | 16px | `gap-4` |
| Espaço entre título e linha | 8px | 8px | `gap-2` |
| Espaço entre os botões | 8px | 8px | `gap-2` |
| Círculo do ícone | 48px | 64px | `size-12` / `size-16`, `rounded-full` |
| Ícone | 24px | 32px | `size-6` / `size-8` |
| Largura máxima do texto | 384px | 448px | `max-w-sm` / `max-w-md` |

**Cores por tipo**

| Tipo | Fundo do círculo | Ícone | Título | Linha |
|---|---|---|---|---|
| `first-use` e `no-results` | `--muted` | `--muted-foreground` | `--foreground` | `--muted-foreground` |
| `no-permission` | `--warning-bg` | `--warning` | `--foreground` | `--muted-foreground` |

Link dentro da linha: sublinhado, afastado 4px; no hover, cor `--primary`.

**Tipografia**

- Título: peso 600; 16px no `section` (`text-base font-semibold`, o mesmo que `text-title-4`) e 20px no `page` (`text-xl`, o mesmo que `text-title-2`).
- Linha: `text-body` (14px).
- Texto centralizado e com quebra equilibrada (`text-wrap: balance`).

**Tempos e limites**

- Aparece só depois que a carga termina. Não há tempo próprio: antes disso vale o Skeleton (ver a ficha do Skeleton).
- Uma linha de explicação; até dois botões (secundário e principal).

## Conteúdo

**Partes:** ícone, título, uma linha de explicação e as ações.

- **Título específico do contexto**, nunca genérico ("Sem dados"). Os textos padrão do vazio pronto são neutros e existem para não deixar a área em branco: **troque pelo que falta**, como "Nenhum chamado ainda".
- **Sem resultado:** o termo buscado entra no título ("Nenhum resultado para \"rede\""), e o botão "Limpar filtros" aparece quando a tela sabe limpar.
- **Sem permissão:** diga a quem pedir quando o produto souber ("Peça acesso ao gestor do contrato"), na linha de explicação.
- **Uma linha** de explicação, que orienta o próximo passo. Sem parágrafo.
- **Ações:** só quando há algo que a pessoa pode fazer. Primeiro acesso, a ação de criar; sem resultado, "Limpar filtros"; sem permissão, o caminho para pedir acesso, se o produto tiver.
- **Ordem dos botões:** o secundário antes, o principal por último, à direita. No celular, empilhados na largura toda, com o principal em cima.
- **Primeiro acesso:** linguagem que encoraja ("Crie o primeiro contrato para começar").
- **Todos os textos podem ser trocados** (ADR-0014). Os padrões, em pt-BR:

| Texto | Padrão |
|---|---|
| Título do primeiro acesso | "Nenhum item ainda" |
| Linha do primeiro acesso | "Quando houver itens, eles aparecem aqui." |
| Título sem resultado | "Nenhum resultado encontrado" |
| Título sem resultado, com termo | "Nenhum resultado para \"termo\"" |
| Linha sem resultado | "Confira o que foi digitado ou limpe os filtros para ver todos os itens." |
| Botão de limpar | "Limpar filtros" |
| Título sem permissão | "Você não tem acesso a estes itens" |
| Linha sem permissão | "Peça acesso a quem administra esta área." |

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

- **O ícone fica escondido do leitor de tela** (`aria-hidden="true"`). Quem diz o que houve é o título.
- **Título como título da página** no tamanho `page` (h2 por padrão, com outro nível quando a hierarquia pedir). No `section`, é texto comum, para não encher a lista de títulos; vira título quando o vazio for a seção inteira.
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

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/empty.tsx`. Pronto: `EmptyState`. Partes: `Empty`, `EmptyMedia`, `EmptyHeader`, `EmptyTitle`, `EmptyDescription`, `EmptyActions` (e `EmptyContent`, herdada do shadcn). Exporta também `DEFAULT_EMPTY_STATE_LABELS`.

| Prop do `EmptyState` | Parte da regra |
|---|---|
| `kind` | o tipo: `first-use` (padrão), `no-results`, `no-permission` |
| `size` | `section` (padrão) ou `page` |
| `icon` | troca o ícone do tipo |
| `title`, `description` | o título e a linha; sem eles, os padrões do tipo |
| `titleLevel` | o nível do título (2 a 6). Padrão: 2 no `page`, sem nível no `section` |
| `query` | o termo buscado, que entra no título do `no-results` |
| `onClearFilters` | liga o botão "Limpar filtros" (secundário) no `no-results` |
| `action`, `secondaryAction` | o botão principal e o secundário |
| `labels` | os textos padrão, em pt-BR; passe só os que quer trocar |

| Texto | Chave em `labels` |
|---|---|
| Título do primeiro acesso | `firstUseTitle` |
| Linha do primeiro acesso | `firstUseDescription` |
| Título sem resultado | `noResultsTitle` |
| Título sem resultado, com termo | `noResultsTitleWithQuery` (função que recebe o termo) |
| Linha sem resultado | `noResultsDescription` |
| Botão de limpar | `clearFilters` |
| Título sem permissão | `noPermissionTitle` |
| Linha sem permissão | `noPermissionDescription` |

- O `EmptyMedia` tem `variant` (`default`, sem moldura, ou `icon`, no círculo) e `tone` (`neutral` ou `warning`).
- O `EmptyTitle` aceita `level`; sem ele, é um `div`.
- O `EmptyActions` empilha com `flex-col-reverse` abaixo de 768px, para o principal ficar em cima.
- Na Table, a linha de estado é a `TableStateRow` (`variant="error"` para o erro).

```tsx
<EmptyState
  kind="no-results"
  query="rede"
  onClearFilters={limparFiltros}
  action={<Button>Novo contrato</Button>}
/>
```

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Table:** a `TableStateRow` tem o desenho próprio (ícone de 32px solto, sem círculo). Alinhar ao Empty `section`. *Espera decisão: a linha de estado da Table passa a usar o Empty.*
- **Tamanhos do ícone** (48 e 64px, ícone de 24 e 32): proposta da ficha a partir das telas de exceção. *Espera decisão: a UX confirma a escala.*
- **Botão "Limpar filtros" secundário:** a proposta é secundário, porque a ação principal da página fica no cabeçalho. *Espera decisão: secundário ou principal quando é a única ação.*
- **Anúncio do sem resultado:** hoje o vazio não é anunciado ao leitor de tela. Na busca que filtra enquanto se digita, anunciar "Nenhum resultado" ajudaria. *Espera decisão: anunciar ou não.*
- **Tom do sem permissão:** usa o tom de atenção da tela de exceção. *Espera decisão: atenção ou neutro dentro de uma seção.*
