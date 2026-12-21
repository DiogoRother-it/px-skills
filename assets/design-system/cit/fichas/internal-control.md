# Internal Control

**Para que serve:** mostrar, dentro do produto, o que já foi entregue em cada versão e o que falta (backlog de PX e de arquitetura), para quem acompanha o produto até a homologação. Some em produção.
**Status:** `stable` (0.0.0), "painel de homologação publicado como item" · **Implementação de referência:** React (@cit), no fim da ficha

## Para quem é e onde aparece

- **Para quem:** a equipe que constrói e acompanha o produto. O código chama de "painel interno de acompanhamento", com versões e backlogs. Não é para a pessoa que usa o produto no dia a dia.
- **Quando:** só em desenvolvimento e homologação. Em produção o painel some e fica só a **Nota de Atualização**, para quem usa o produto (componente à parte, ainda não existe no @cit).
- **Onde:** no item "Controle interno" do menu "Mais opções" (o botão "⋮") do cabeçalho, como no protótipo da Vitrine. O item só aparece fora de produção. Quem esconde o item é o produto, não o componente, por uma variável de ambiente que diga o ambiente de verdade (homologação incluída), nunca pela marca de "servidor de desenvolvimento" do empacotador, que some no build de homologação.
- **O que mostra:** é um modelo genérico. Cada produto passa os próprios dados; sem dados, o painel mostra um exemplo fixo.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O produto está em desenvolvimento ou homologação e a equipe precisa ver o que entrou em cada versão do ITSM | O produto está em produção → **Nota de Atualização** (componente a criar) |
| Quem homologa precisa ir direto à tela de uma história ("Abrir no app") | É avisar quem usa o produto de uma novidade → **Toast** ou **Alert** (Guia 8) |
| A equipe quer o backlog de PX e as dependências de arquitetura à vista no próprio produto | É acompanhar o trabalho do time fora do produto → a ferramenta de gestão do time, não o produto |

**Parecidos:** nenhum guia. É uma **composição**: Dialog (tamanho `lg`) com Tabs, Accordion, Table e Button. As regras de cada peça valem dentro dele.

## Variantes

Uma só. O que muda de um produto para outro são os dados e os textos (todos trocáveis, padrão em pt-BR).

**Status das histórias** (fixos no código):

| Status | Identificador | Cor |
|---|---|---|
| Implementado | `implementado` | Sucesso. Na aba Atualizações não aparece: implementado é o normal |
| Parcial | `parcial` | Aviso |
| Planejado | `planejado` | Informação |
| Fora do escopo | `boundary` | Neutro: Badge `secondary`, com o texto "Fora do escopo" (decidido em 18/12/2026 e 20/12/2026) |
| Faltando entendimento | `faltando-entendimento` | Erro (`destructive`) |

## Especificação

### Anatomia

| # | Parte | O que leva |
|---|---|---|
| 1 | **Painel**: Responsive Dialog de tamanho `lg` (no celular, o painel de baixo) | O painel inteiro |
| 2 | **Cabeçalho** do Dialog | Ícone de histórico, título, etiqueta do ambiente ("Homologação"), botão Exportar (só com a ação de exportar) e a descrição |
| 3 | **Abas**: Tabs com três abas | Atualizações, Backlog PX e Backlog Arquitetura, cada uma com ícone e contagem |
| 4 | **Atualizações**: Accordion, um bloco por versão | Número, data, título da versão e quantas histórias; dentro, uma linha por história |
| 5 | **Linha de história** (peça interna) | Código da história, chip do fluxo, status em Badge (só se não estiver implementada), título e "Abrir no app" (Link) |
| 6 | **Backlog PX**: Table `divided`, empilhada no celular | Código, fluxo, história e status |
| 7 | **Backlog Arquitetura**: Table `divided`, empilhada no celular | Código, fluxo, item e dependência |
| 8 | **Vazio**: Empty `section` | Uma frase por aba |

### Medidas

As peças do DS (Dialog, Tabs, Accordion, Table, Button) têm as medidas das suas fichas. As próprias do painel:

| Parte | Medida | Origem |
|---|---|---|
| Painel, largura máxima | 768px; abaixo de 640px, a largura da tela menos 32px | Dialog `lg` (`max-w-3xl`) |
| Cabeçalho, espaço entre ícone, título, etiqueta e Exportar | 8px | `gap-2` |
| Cabeçalho, espaço reservado para o X | 32px à direita | `pe-8` |
| Ícone do título | 16px | tamanho 16 no ícone |
| Etiqueta do ambiente | Badge `secondary` | ficha do Badge |
| Exportar | Button `secondary` `sm` (32px), ícone de 16px | ficha do Button |
| Ícone das abas | 16px | tamanho 16 no ícone |
| Contagem da aba | a contagem do Tabs: Badge `secondary` depois do rótulo, sem contagem quando é zero (corrigido em 21/12/2026) | ficha do Tabs |
| Conteúdo de cada aba | 16px acima; rola no corpo do Dialog (`DialogBody`), com cabeçalho e abas do Dialog fixos | `mt-4` |
| Faixa da versão, espaço entre as partes | 8px | `gap-2` |
| Linhas de história, espaço entre elas | 4px | `gap-1` |
| Linha de história | 8px de espaço interno, raio de 8px, 4px entre o código e o título | `px-2 py-2`, `rounded-md`, `mb-1` |
| Status | Badge da cor do status | ficha do Badge |
| Chip de fluxo | 8px por 4px de espaço interno, raio de 4px | `px-2 py-1`, `rounded-sm` |
| "Abrir no app" | Link `standalone`, sem ícone, com área de toque mínima | ficha do Link |
| Colunas da tabela | 80px (código), 112px (fluxo), 160px (status), 224px (dependência) | `w-20`, `w-28`, `w-40`, `w-56` |
| Vazio | o Empty `section` | ficha do Empty |

### Cores

| Parte | Texto | Fundo |
|---|---|---|
| Ícone do título | `--primary` | |
| Contagem da aba | as do Badge `secondary` (corrigido em 21/12/2026) | |
| Chip de fluxo | `--muted-foreground` | `--muted` |
| Etiqueta do ambiente | as do Badge `secondary` | |
| Código e data da versão, contagem de histórias | `--muted-foreground` | |
| Número da versão, título da história | `--foreground` | |
| Linha de história, hover | | `--muted` a 50% |
| "Abrir no app" | as do Link | |
| Status `implementado` | Badge `success` | |
| Status `parcial` | Badge `warning` | |
| Status `planejado` | Badge `info` | |
| Status `boundary` | Badge `secondary` (decidido em 18/12/2026) | |
| Status `faltando-entendimento` | Badge `destructive` | |
| Vazio | as do Empty | |

### Tipografia

| Parte | Estilo | No código |
|---|---|---|
| Título | o do Dialog (`text-title-3`, 18px peso 600) | `DialogTitle` |
| Descrição | a do Dialog | |
| Etiqueta do ambiente | `font-mono text-code` (12/16px) | `font-mono text-xs` |
| Número da versão | mono de 14px em peso 700; não há estilo do tema com esse par | `font-mono text-sm font-bold` |
| Data, título da versão, contagem de histórias | `text-body-sm` (12/16px) | `text-xs` |
| Código da história | mono de 12px em peso 600; não há estilo do tema com esse par | `font-mono text-xs font-semibold` |
| Chip de fluxo | 12px em peso 600; não há estilo do tema com esse par | `text-xs font-semibold` |
| Título da história, células de texto, vazio | `text-body` (14/20px) | `text-sm` |
| "Abrir no app" | `text-caption` (12/16px, peso 500), a do Link no tamanho 12 | `text-xs font-medium` |

## Conteúdo

- **Título:** "Controle interno". Primeira letra maiúscula, o resto minúsculo.
- **Etiqueta do ambiente:** o nome do ambiente em que o painel está ("Homologação").
- **Descrição:** diz que o painel é interno e some em produção. Use o texto padrão.
- **Versão:** número, data e um título curto do que entrou ("Abertura de chamado pelo portal").
- **História:** código do backlog (CHM-04), fluxo ("Chamados") e título no formato de quem usa ("Reabrir chamado encerrado").
- **Dependência de arquitetura:** o que falta e de quem depende ("Depende do serviço de SLA do backend").
- **Vazio:** frase específica por aba ("Nenhuma versão registrada.", "Backlog de PX vazio.", "Sem dependências de arquitetura.").
- **Cor do fluxo:** neutra no DS. Cor por fluxo fica no produto e não entra no DS (decidido em 17/12/2026).

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Não aparece | Padrão |
| Aberto | Dialog grande, aba Atualizações escolhida, a versão mais recente aberta | Depois do clique no item do menu |
| Aba vazia | Empty `section` com a frase da aba | Sem versões, sem backlog de PX ou sem dependências |
| Com muitos itens | O corpo do Dialog rola; cabeçalho fixo | Lista maior que o painel |
| Carregando | Skeleton no corpo, como no Dialog (decidido em 17/12/2026) | Dados vindos do servidor (`loading`) |
| Erro ao carregar | Alert com "Tentar novamente" no corpo, como no Dialog (decidido em 17/12/2026) | Dados não carregaram (`error`) |

## Comportamento

- **Abre** pelo item "Controle interno" do menu "Mais opções". O painel é controlado: quem monta guarda se ele está aberto.
- **Fecha** como o Dialog: X, Esc e clique fora. Não há formulário, então não há aviso de descarte.
- **Abas:** as do Tabs. As setas andam entre as abas, e Enter ou Espaço trocam de aba (corrigido em 21/12/2026: a regra é a da ficha do Tabs, que não troca de aba ao passar o foco).
- **Versões:** a mais recente (a primeira da lista) abre sozinha. As outras abrem com clique, Enter ou Espaço.
- **Abrir no app:** leva à tela da história e só aparece quando a história tem rota e o produto passou a ação de navegar.
- **Exportar:** só aparece quando o produto passa a ação de exportar. Gera a especificação (Markdown ou PDF por fluxo, segundo o comentário do código). Quem faz a exportação é o produto, que passa a ação de exportar. Se o arquivo é gerado no servidor, o botão segue o Guia 8.
- **Teclado:** Tab circula só dentro do painel, como em todo Dialog.

## Responsivo

- **O painel funciona no celular** como Responsive Dialog, com as tabelas empilhadas (ver ficha da Table) (decidido em 17/12/2026).
- Abaixo de 768px, o painel sobe da base e as duas tabelas empilham cada linha com o nome da coluna. O título da versão some abaixo de 640px; ficam número, data e contagem.

## Acessibilidade

- **Título** do Dialog é o nome do painel para o leitor de tela.
- **Status com texto**, nunca só pela cor; texto na cor `-ink` sobre fundo claro (decisão 6, já aplicada no código).
- **Contagem nas abas** entra no nome da aba, depois de uma vírgula ("Backlog PX, 3"), como no Tabs (corrigido em 21/12/2026).
- **"Abrir no app"** diz qual história no nome acessível ("Abrir no app: NAV-01 Navbar responsiva"), porque o mesmo texto se repete em cada linha.
- Foco preso no painel e devolvido ao botão "Mais opções" ao fechar.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Item "Controle interno" no menu "Mais opções", só fora de produção | Botão fixo de controle interno na tela de produção |
| Esconder o item pela variável de ambiente do produto | Confiar que o componente se esconde sozinho |
| Dados reais das versões do ITSM passados ao painel | Painel em homologação mostrando o exemplo fixo (NAV-01, CARD-04) |
| Status "Faltando entendimento" com texto | Status só com cor, sem texto |
| Nota de Atualização para quem usa o produto | Controle interno aberto para o cliente final |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/internal-control.tsx`: o `InternalControlModal`, com os tipos de dados e os textos padrão no mesmo arquivo.

| Prop | O que é |
|---|---|
| `open`, `onOpenChange` | Aberto ou fechado (controlado) |
| `data` | `InternalControlData`: `updates` (versões, cada uma com `number`, `date`, `label` e `stories`), `backlogPx` e `backlogArch`. Sem `data`, o exemplo fixo |
| `onNavigate` | Recebe a `route` da história; sem ele, "Abrir no app" não aparece |
| `onExport` | Clique em Exportar; sem ele, o botão não aparece |
| `loading` | Skeleton no corpo enquanto os dados chegam |
| `error`, `onRetry` | Alert `destructive` no corpo; `onRetry` liga o "Tentar novamente" |
| `labels` | Os textos, mesclados com `DEFAULT_INTERNAL_CONTROL_LABELS` (pt-BR): 19 textos (com `loadError` e `retry`), as funções `storyCount` e `openInAppLabel` (o nome acessível do "Abrir no app") e os 5 nomes de status |

Peças por parte: painel em `ResponsiveDialog` com `ResponsiveDialogContent size="lg"`; cabeçalho em `ResponsiveDialogHeader`; corpo em `ResponsiveDialogBody` (a parte que rola), com `SkeletonRegion` e `DetailSkeleton` no carregando; abas em `Tabs` com três `TabsTrigger`, cada um com a contagem pela prop `count` do Tabs (corrigido em 21/12/2026); versões em `Accordion`; linha de história no `StoryRow` interno, com "Abrir no app" em `Link`; backlogs em `Table variant="divided" stackOnMobile`, com `data-label` nas células; vazio no `Empty`; status e ambiente no `Badge`.

```tsx
<InternalControlModal
  open={aberto}
  onOpenChange={setAberto}
  data={controleDoItsm}
  onNavigate={(rota) => router.push(rota)}
  onExport={exportarEspecificacao}
  labels={{ title: "Controle interno" }}
/>
```

## O que muda no código

Nada pendente.
