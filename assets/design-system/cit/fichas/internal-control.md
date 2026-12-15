# Internal Control

**Para que serve:** mostrar, dentro do produto, o que já foi entregue em cada versão e o que falta (backlog de PX e de arquitetura), para quem acompanha o produto até a homologação. Some em produção.
**Status:** `beta` (0.0.0), "painel de homologação publicado como item" · **Código:** `registry/cit/ui/internal-control.tsx` (`InternalControlModal`, com os tipos de dados e os textos padrão no mesmo arquivo)

## Para quem é e onde aparece

- **Para quem:** a equipe que constrói e acompanha o produto. O código chama de "painel interno de acompanhamento", com versões e backlogs. Não é para a pessoa que usa o produto no dia a dia.
- **Quando:** só em desenvolvimento e homologação. Em produção o painel some e fica só a **Nota de Atualização**, para quem usa o produto (componente à parte, ainda não existe no @cit).
- **Onde:** no item "Controle Interno" do menu "Mais opções" (o botão "⋮") do cabeçalho, como no protótipo da Vitrine. O item só aparece fora de produção. Quem esconde o item é o produto, não o componente.
- **O que mostra:** é um modelo genérico. Cada produto passa os próprios dados (`data`); sem dados, o painel mostra um exemplo fixo.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O produto está em desenvolvimento ou homologação e a equipe precisa ver o que entrou em cada versão do ITSM | O produto está em produção → **Nota de Atualização** (componente a criar) |
| Quem homologa precisa ir direto à tela de uma história ("Abrir no app") | É avisar quem usa o produto de uma novidade → **Toast** ou **Alert** (Guia 8) |
| A equipe quer o backlog de PX e as dependências de arquitetura à vista no próprio produto | É acompanhar o trabalho do time fora do produto → a ferramenta de gestão do time, não o produto |

**Parecidos:** nenhum guia. É uma **composição**: Dialog (`lg`) com Tabs, Accordion, Table e Button. As regras de cada peça valem dentro dele.

## Anatomia

| Parte | Nome no código | O que leva |
|---|---|---|
| Painel | `Dialog` com `DialogContent size="lg"` | O painel inteiro |
| Cabeçalho | `DialogHeader` | Ícone de histórico, título, etiqueta do ambiente ("Homologação"), botão Exportar e a descrição |
| Abas | `Tabs` com três `TabsTrigger` | Atualizações, Backlog PX e Backlog Arquitetura, cada uma com ícone e contagem |
| Atualizações | `Accordion`, um item por versão | Número, data, título da versão e quantas histórias; dentro, uma linha por história |
| Linha de história | Interna (`StoryRow`) | Código da história, chip do fluxo, status (só se não estiver implementada), título e "Abrir no app" |
| Backlog PX | `Table` | Código, fluxo, história e status |
| Backlog Arquitetura | `Table` | Código, fluxo, item e dependência |
| Vazio | Interno (`EmptyState`) | Uma frase por aba, numa área de borda tracejada |

## Variantes

Uma só. O que muda de um produto para outro são os dados e os textos (`labels`, padrão em pt-BR).

**Status das histórias** (fixos no código):

| Status | Nome no código | Cor |
|---|---|---|
| Implementado | `implementado` | Sucesso. Na aba Atualizações não aparece: implementado é o normal |
| Parcial | `parcial` | Aviso |
| Planejado | `planejado` | Informação |
| Integração | `boundary` | Neutro |
| Faltando entendimento | `faltando-entendimento` | Erro (`destructive`) |

## Conteúdo

- **Título:** "Controle interno". Primeira letra maiúscula, o resto minúsculo (o padrão do código está em "Controle Interno", ver "O que muda no código").
- **Etiqueta do ambiente:** o nome do ambiente em que o painel está ("Homologação").
- **Descrição:** diz que o painel é interno e some em produção. Use o texto padrão.
- **Versão:** número, data e um título curto do que entrou ("Abertura de chamado pelo portal").
- **História:** código do backlog (CHM-04), fluxo ("Chamados") e título no formato de quem usa ("Reabrir chamado encerrado").
- **Dependência de arquitetura:** o que falta e de quem depende ("Depende do serviço de SLA do backend").
- **Vazio:** frase específica por aba ("Nenhuma versão registrada.", "Backlog de PX vazio.", "Sem dependências de arquitetura.").
- **Cor do fluxo:** neutra por padrão. Cor por fluxo é do produto: A decidir pela UX se entra no DS.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Não aparece | Padrão |
| Aberto | Dialog grande, aba Atualizações escolhida, a versão mais recente aberta | Depois do clique no item do menu |
| Aba vazia | Frase no centro de uma área tracejada | Sem versões, sem backlog de PX ou sem dependências |
| Com muitos itens | A aba rola por dentro, até 60% da altura da tela | Lista maior que o painel |
| Carregando | Não existe no código. A decidir pela UX (Skeleton no corpo, como no Dialog) | Dados vindos do servidor |
| Erro ao carregar | Não existe no código. A decidir pela UX (Alert com "Tentar novamente", como no Dialog) | Dados não carregaram |

## Comportamento

- **Abre** pelo item "Controle Interno" do menu "Mais opções". O painel é controlado: quem monta guarda o `open`.
- **Fecha** como o Dialog: X, Esc e clique fora. Não há formulário, então não há aviso de descarte.
- **Abas:** setas trocam de aba; o conteúdo troca na hora.
- **Versões:** a mais recente (a primeira da lista) abre sozinha. As outras abrem com clique, Enter ou Espaço.
- **Abrir no app:** leva à tela da história e só aparece quando a história tem rota e o produto passou o `onNavigate`.
- **Exportar:** gera a especificação (Markdown ou PDF por fluxo, segundo o comentário do código). Quem faz a exportação é o produto (`onExport`). Se o arquivo é gerado no servidor, o botão segue o Guia 8.
- **Teclado:** Tab circula só dentro do painel, como em todo Dialog.

## Responsivo

- Hoje o painel é um Dialog comum: abaixo de 640px ocupa a largura toda menos 16px de cada lado, e as tabelas ficam espremidas. O título da versão some abaixo de 640px; ficam número, data e contagem.
- **Se o painel precisa funcionar no celular:** A decidir pela UX. Se sim, ele passa a Responsive Dialog e as tabelas empilham (ver ficha da Table).

## Acessibilidade

- **Título** do Dialog é o nome do painel para o leitor de tela.
- **Status com texto**, nunca só pela cor; texto na cor `-ink` sobre fundo claro (decisão 6, já aplicada no código).
- **Contagem nas abas** entra no nome da aba ("Backlog PX 3").
- **"Abrir no app"** precisa dizer qual história no nome acessível, porque o mesmo texto se repete em cada linha. Hoje não diz.
- Foco preso no painel e devolvido ao botão "Mais opções" ao fechar.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Item "Controle interno" no menu "Mais opções", só fora de produção | Botão fixo de controle interno na tela de produção |
| Esconder o item pela variável de ambiente do produto | Confiar que o componente se esconde sozinho |
| Dados reais das versões do ITSM passados em `data` | Painel em homologação mostrando o exemplo fixo (NAV-01, CARD-04) |
| Status "Faltando entendimento" com texto | Status só com cor, sem texto |
| Nota de Atualização para quem usa o produto | Controle Interno aberto para o cliente final |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: Dialog `lg` (até 768px de largura), com as medidas do Dialog. Título de 16px (`text-base`), menor que os 18px do Dialog. Ícone do título de 16px em `--primary`. Etiqueta do ambiente em fonte mono de 12px, fundo `--muted`, raio de 4px. Exportar com Button `secondary` `sm` (32px). Abas com ícone de 16px e contagem de 12px em fundo `--muted`. Conteúdo de cada aba com 16px de espaço acima e altura máxima de 60% da tela, rolando. Linha de história com 8px de espaço interno e hover em `--muted` a 50%; código em mono de 12px peso 600. Status e chip de fluxo com texto de 12px peso 600, 8px por 4px de espaço interno, raio de 4px; status com fundo da cor a 10% e texto `-ink`. Colunas da tabela com 80px (código), 112px (fluxo), 160px (status) e 224px (dependência). Vazio com 128px de altura mínima e borda tracejada.

## O que muda no código

- **Esconder fora de produção:** o comentário do componente manda ver um `App.tsx` que não existe no repositório do @cit. No protótipo da Vitrine, o item usa `import.meta.env.DEV`, que só é verdadeiro no servidor de desenvolvimento: um build de homologação não mostra o painel. O próprio código marca como ponto de integração. Trocar por uma variável de ambiente de verdade.
- **Título fora da regra de maiúsculas:** o padrão é "Controle Interno"; a vitrine do @cit já passa "Controle interno" por `labels`. Trocar o padrão. Vale também para o item do menu no protótipo da Vitrine.
- **Status sem o Badge do DS:** o painel tem um selo próprio (`StatusBadge`) com fundo da cor a 10%; o Badge usa 15% e o tema já tem os tokens de fundo de status (`--success-bg`, `--warning-bg`, `--info-bg`), pedidos pela decisão 17. Usar o Badge.
- **"Abrir no app" fora do DS:** é um `<button>` cru. Ele leva a outra tela, então pelo Guia 5 é Link. E o ícone `arrow-up-right` é reservado para abrir em outra aba (Guia 5); aqui a navegação é no próprio produto.
- **Nome acessível de "Abrir no app"** repetido em todas as linhas, sem dizer qual história.
- **Exportar sem ação:** o botão aparece mesmo sem `onExport` e não faz nada. Esconder sem `onExport`, como já acontece com "Abrir no app".
- **Vazio próprio:** o `EmptyState` interno não é o componente de estado vazio do DS (o `empty` do shadcn, que a decisão 10 mantém). Trocar quando ele entrar.
- **Sem `DialogBody`:** a rolagem fica em cada aba (60% da tela), e não no corpo do Dialog. Funciona, mas foge do padrão do Dialog.
- **Título menor que o do Dialog** (16px em vez de 18px) e espaço reservado à mão para o X (`pe-8`).
- **Sem carregando e sem erro:** dependem da decisão da UX acima.
- **Contagem dos textos:** o status diz "`labels` com 18 textos"; o tipo tem 17 textos, a função da contagem de histórias e os 5 nomes de status. Conferir a conta.
- **Catálogo:** a descrição no `registry.json` é "Componente Central IT.". Trocar pela frase "Para que serve" desta ficha (item 3.5).
