# Combobox

**Para que serve:** escolher uma opção de uma lista longa ou vinda do servidor, buscando pelo nome. É o Select com busca: o valor sempre sai da lista.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa escolhe **uma** opção | A lista tem até 7 opções fixas → **Select** (Guia 1) |
| A lista tem **8 opções ou mais** | São até 5 opções e cabem na tela → **Radio** (Guia 1) |
| As opções vêm do servidor, **em qualquer quantidade** | A pessoa escolhe várias opções → **Multi-select** (Guia 1) |
| A lista é fixa mas pode crescer (cadastro do cliente) | A pessoa digita vários valores que não estão numa lista → **Tag input** (Guia 1) |
| O campo é opcional e precisa voltar ao vazio, **mesmo com até 7 opções** (com o botão de limpar; exceção ao Guia 1) | O valor é livre, sem lista → **Input** (Guia 1) |
| | É atalho de comandos e navegação, fora de formulário → **Command** (Guia 1) |
| | É uma lista de ações sobre um item → **Dropdown Menu** (Guia 4) |

**Parecidos:** Guia 1 (escolher valores). A ficha do **Select** traz a tabela completa do Guia 1 e a regra da busca.

**Valor fora da lista.** O Combobox não aceita valor digitado que não esteja na lista. Decisão da UX: o campo de valor livre com sugestões só entra no DS quando um produto pedir. Até lá, valor único livre é Input, e vários valores livres são Tag input.

## Variantes

O Combobox não tem variante visual. O que muda é de onde vem a lista e o que o campo oferece:

| Forma | Identificador | Quando usar |
|---|---|---|
| Busca na lista | padrão | A lista chega inteira ao campo e a busca filtra ali mesmo |
| Busca no servidor | busca no servidor (com carregando) | A lista é grande demais para chegar inteira. Cada termo digitado vai ao servidor, 300ms depois da última tecla (tempo configurável) |
| Com limpar | limpar | O campo é opcional e a pessoa precisa voltar ao vazio. Ganha um X no campo, só quando há escolha |
| Opção com descrição | descrição da opção | Opções de mesmo nome que só se distinguem por um dado a mais (20 Tatianas, separadas pelo e-mail e pela unidade). A segunda linha aparece só na lista |
| Rótulo curto no campo | rótulo do campo | A opção tem uma marca útil na lista ("Suporte N1 (grupo atual)") que vira ruído no campo |
| Grupo com título | grupo da opção | Opções que se dividem em blocos com nome. Mesma forma do Select |
| Opção desabilitada | opção desabilitada | A opção existe mas não vale agora. Se a pessoa vai estranhar, explique na ajuda do campo. Mesma forma do Select |
| Aviso no pé da lista | pé da lista | Algo sobre a lista inteira, como o corte do servidor: "Mostrando os 20 primeiros. Digite mais para refinar." |
| Com ícone | ícone | Ícone que ajuda a reconhecer o campo, à esquerda do valor |
| Busca na lista ou não | com busca | Sem indicar, segue a regra da busca: a busca aparece a partir de 8 opções e sempre com busca no servidor. Ligue a busca quando a lista vem do servidor de uma vez só (com carregando, sem busca no servidor) |
| Regra de busca | regra de busca | O produto define como a busca casa o termo com a opção. Sem ela, vale a do Command: trecho contínuo, sem diferença de maiúsculas nem de acento. A busca olha o rótulo e a descrição |

**Busca na lista ou no servidor?** Se a lista inteira chega rápido e cabe na memória da tela, a busca é na lista. Se não chega inteira, ou cresce sem limite (pessoas, itens de configuração, chamados), a busca é no servidor.

**Regra de busca.** Prefira a busca que casa o termo no começo das palavras do nome, e não letras espalhadas: em lista longa, a busca difusa enche o resultado de falso positivo. Cada produto usa a mesma regra em todos os seus campos.

**Posição da lista:** embaixo do campo, com a mesma largura dele. Sem espaço embaixo, abre para cima (decisão da UX, 2026-11-26). A implementação de referência já faz assim.

## Tamanhos

| Tamanho | Altura | Identificador | Quando usar |
|---|---|---|---|
| Pequeno | 32 | `sm` | Barras de ferramentas, filtros acima de tabela, cabeçalho de card, ao lado de um Button `sm`. Uso denso no computador (decisão 18) |
| Médio | 40 | `default` | Formulários e filtros. A mesma altura do Input, do Select e do Button padrão |

Muda só a altura do gatilho, como no Select: o padding, o texto, a lista e as opções ficam iguais. Num filtro `sm` com lista de 8 ou mais, use o Combobox `sm`.

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Rótulo (do Field) | Sim, sempre visível (ou nome acessível, fora de formulário) |
| 2 | Gatilho, com a borda (`role="combobox"`) | Sim |
| 3 | Ícone | Não |
| 4 | Valor escolhido (ou o rótulo curto) ou placeholder | Sim |
| 5 | X de limpar | Só com limpar, com escolha feita e campo editável |
| 6 | Seta | Sim |
| 7 | Lista, embaixo do campo, com a largura dele | Sim |
| 8 | Busca, com a lupa | A partir de 8 opções, ou com busca no servidor |
| 9 | Título de grupo | Não |
| 10 | Opção, com descrição opcional e o check à direita na escolhida | Sim |
| 11 | Carregando, sem resultados ou erro ao carregar com "Tentar novamente" | Só nesses estados, no lugar das opções |
| 12 | Pé da lista | Não |
| 13 | Ajuda ou erro (do Field) | Não |

### Medidas por tamanho

| Medida | `default` | `sm` | Origem |
|---|---|---|---|
| Altura do gatilho | 40px | 32px | `h-10`, `h-8` (tamanhos do Button) |
| Padding do gatilho | 16px nas laterais, 8px em cima e embaixo | 16px nas laterais | `px-4`, `py-2` |
| Espaço entre ícone, valor, X e seta | 8px | 8px | `gap-2` |
| Raio do gatilho e da lista | 8px | 8px | `rounded-md` = `--radius` |
| Borda | 1px | 1px | `border` |
| Seta, X e ícones | 16px | 16px | `size-4` (decisão 7) |
| Área de toque do X | 44 × 44px | igual | `h-11 w-11` |
| Fonte | 14px, peso 400 | igual | `text-sm`, `font-normal` |
| Sombra do gatilho | `--sh-flat` | igual | `shadow-flat` |
| Largura do gatilho | a toda | igual | `w-full` |
| Lista: largura e distância do campo | a do campo, 4px abaixo | igual | `w-(--anchor-width)`, deslocamento 4 |
| Lista: sombra | `--sh-priority` | igual | `shadow-priority` |
| Busca | 40px de altura, 16px nas laterais, lupa de 16px, 8px entre lupa e texto, borda embaixo | igual | `h-10`, `px-4`, `gap-2`, `border-b` |
| Lista de opções | altura máxima de 300px, padding de 4px | igual | `max-h-[300px]`, `p-1` |
| Opção | padding de 8px, 8px entre texto e check, raio de 4px, no mínimo 44px de altura abaixo de 768px | igual | `p-2`, `gap-2`, `rounded-sm`, `max-md:min-h-11` |
| Título de grupo | 12px, padding de 8px | igual | `text-xs`, `p-2` |
| Carregando, sem resultados, erro | 24px em cima e embaixo (o erro também 16px nas laterais), 8px entre o texto e o anel ou o botão | igual | `py-6`, `px-4`, `gap-2` |
| Pé da lista | 16px nas laterais, 8px em cima e embaixo, borda em cima | igual | `px-4 py-2`, `border-t` |

### Cores por estado

| Estado | Fundo | Texto | Borda |
|---|---|---|---|
| Padrão | `--background` | `--foreground`; placeholder em `--muted-foreground`; seta a 50% de opacidade | `--input` |
| Hover | sem mudança no claro (`--background`); no escuro, `--input` a 50%, igual ao Select | igual ao padrão | `--input` |
| Foco | igual ao padrão | igual ao padrão | não muda; contorno de 2px em `--ring`, afastado 2px |
| Erro do campo | igual ao padrão | igual ao padrão | `--destructive` |
| Desabilitado | `--disabled-bg` | `--disabled-text`, também o placeholder | `--disabled-border`, sem sombra |
| Somente leitura | nenhum | `--foreground`; vazio ("Não informado") em `--muted-foreground` | nenhuma, sem sombra (decidido em 20/12/2026) |
| X de limpar | | `--foreground` a 50%; 100% no hover | |
| Lista aberta | `--popover` | `--popover-foreground` | `--border` |
| Busca | transparente | placeholder e lupa em `--muted-foreground` (lupa a 50%) | `--border` embaixo |
| Opção em foco | `--accent` | `--accent-foreground` | pelo teclado, contorno de 2px em `--ring` por dentro da opção (corrigido em 20/12/2026) |
| Descrição da opção | | `--muted-foreground` | |
| Opção desabilitada | | `--disabled-text`, também a descrição | |
| Título de grupo | | `--muted-foreground` | |
| Carregando, sem resultados | | `--muted-foreground` | |
| Erro ao carregar | | `--destructive-ink` | |
| Pé da lista | | `--muted-foreground` | `--border` em cima |

### Tipografia

- Valor, placeholder, busca e opções: `text-body` (14px).
- Descrição da opção, título de grupo e pé da lista: `text-body-sm` (12px).
- Carregando, sem resultados e erro ao carregar: `text-body` (14px). O "Tentar novamente" segue o Button `ghost` `sm`.
- Rótulo, ajuda e erro: ver a ficha do Field.

## Conteúdo

- **Rótulo sempre visível**, acima do campo, dentro do Field, como no Input. Substantivo curto, sem dois-pontos.
- **Placeholder** diz o que escolher: "Selecione o grupo solucionador". O padrão da implementação de referência, "Selecionar...", é genérico: troque sempre.
- **Placeholder da busca** diz o que se procura: "Buscar grupo", "Buscar contrato". Com a lista aberta, ele é o que lembra a pessoa do que está buscando.
- **Opções curtas**, uma linha, primeira letra maiúscula. Texto longo no campo é cortado com reticências.
- **Descrição** da opção só para distinguir opções parecidas, numa linha. Não é lugar para explicar a opção.
- **Ordem:** alfabética, ou a ordem natural quando existe. Vinda do servidor, a ordem que o servidor devolve tem de fazer sentido para a pessoa.
- **Sem opção "Nenhum"** no topo da lista. Para voltar ao vazio, use o limpar.
- **Ícone de 16px** no campo e nas opções (decisão 7).
- **Largura:** no formulário, o campo ocupa a coluna do grid. A implementação de referência já nasce com a largura toda.

**Textos dos estados da lista** (todos configuráveis, com padrão em pt-BR):

| Estado | Texto padrão | Escreva |
|---|---|---|
| Sem resultados | "Nada encontrado." | O que não foi achado: "Nenhum grupo encontrado." |
| Carregando | "Carregando opções…" | O padrão serve. Se quiser, o que carrega: "Carregando grupos…" |
| Erro ao carregar | "Não foi possível carregar as opções." | O que falhou, sem código técnico: "Não foi possível carregar os grupos." |
| Tentar de novo | "Tentar novamente" | O padrão serve |

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Borda `--input` (a mesma do Input e do Select), placeholder em `--muted-foreground` | Sempre |
| Hover | Igual ao Select: sem fundo de hover no claro; no escuro, `--input` a 50% | Ponteiro em cima |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Aberto | Lista em `--popover`, com sombra, embaixo do campo, com a busca no topo (a partir de 8 opções ou vinda do servidor) | Depois do clique, Enter, Espaço ou seta para baixo |
| Opção em foco | Fundo `--accent`; pelo teclado, também o contorno de 2px em `--ring`, por dentro da opção, porque o fundo sozinho não chega a 3:1 (corrigido em 20/12/2026) | Ponteiro ou seta sobre a opção |
| Escolhido | O campo mostra a opção (ou o rótulo curto); na lista, check na opção | Depois da escolha |
| Com limpar | X à direita, antes da seta | Há escolha, o campo tem limpar e é editável |
| Carregando | Anel girando (parado com movimento reduzido) e "Carregando opções…" no lugar da lista, como no Select. A busca continua ativa | A lista ainda não chegou, ou o servidor está buscando |
| Sem resultados | "Nada encontrado." no lugar da lista | A busca não achou nada |
| Erro ao carregar | Mensagem e o botão "Tentar novamente" no lugar da lista | A lista não veio do servidor |
| Erro do campo | Borda `destructive` sólida, mensagem embaixo | Campo obrigatório vazio ou escolha inválida |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`, o texto de exemplo também. Sem opacidade (decisão 18) | O campo não se aplica agora |
| Somente leitura | Sem caixa: o rótulo da opção escolhida em texto comum, 14px em `--foreground`, 4px abaixo do rótulo, sem ícone, sem seta e sem X. Vazio: "Não informado" em `--muted-foreground`. Cursor comum; o texto continua selecionável e copiável, e o campo segue na ordem do Tab, com o foco em volta do texto. Não abre (decidido em 20/12/2026; medidas na ficha do Input) | O valor existe e é mostrado, mas a pessoa não pode mudar |

Desabilitado ou somente leitura: a mesma regra do Input.

**Carregando, sem resultados e erro ficam dentro da lista**, e não no campo: a pessoa continua vendo o que digitou e pode mudar a busca. Erro ao carregar a lista não é erro do campo e não pinta a borda de vermelho.

## Comportamento

- **Abre** com clique, Enter ou Espaço. O cursor vai direto para a busca. **Fecha** ao escolher, com Esc ou clicando fora.
- **Teclado na lista:** digitar filtra, as setas andam pelas opções, Enter escolhe. Opção desabilitada é pulada pelas setas e não pode ser escolhida.
- **Grupos:** a busca esconde o título do grupo que ficou sem opção.
- **Limpar:** o X apaga a escolha e devolve o foco ao campo. Não abre a lista.
- **Busca no servidor:** espera 300ms depois da última tecla para buscar; enquanto busca, mostra o carregando. Se o servidor corta a resposta num teto, diga isso no pé da lista.
- **Antes de digitar**, com busca no servidor, a lista mostra as primeiras opções (as mais recentes ou as do contexto da pessoa), e não uma lista vazia.
- **Erro ao carregar:** "Tentar novamente" refaz a busca com o mesmo termo, sem fechar a lista.
- **A lista tem altura máxima** e rola por dentro.
- **Quando usar o limpar:** em todo Combobox opcional e em todo filtro. Campo obrigatório não tem X: a pessoa troca a escolha, não esvazia.
- **Combobox de até 7 opções** (a exceção do limpar): pela regra da busca, abre sem busca. A implementação de referência já faz assim: sem a busca, o foco vai para a lista, e as setas andam pelas opções.
- **A busca recomeça vazia** a cada abertura. Com busca no servidor, o componente pede de novo as primeiras opções (busca com termo vazio) a cada abertura, e não ao fechar: a lista que fecha não mostra o carregando (corrigido em 21/12/2026).
- **A escolha continua no campo** mesmo quando a busca no servidor traz uma lista sem ela: o campo guarda o último rótulo conhecido da opção escolhida (corrigido em 21/12/2026).

## Responsivo

- No celular, o campo ocupa a largura toda.
- A lista acompanha a largura do campo e não passa da altura disponível na tela.
- Área de toque de no mínimo 44px no celular (decisão 18): o X tem 44px de área, e abaixo de 768px as opções vão a 44px de altura.
- No celular, ao abrir, o teclado sobe por causa da busca. A lista tem de continuar visível acima dele.

## Acessibilidade

- **Rótulo ligado ao campo**, pelo Field, no gatilho.
- **Combobox sem rótulo visível** (filtro numa barra): nome acessível obrigatório (`aria-label`). O texto dentro do campo não vira nome.
- **A busca tem nome** acessível, com o mesmo verbo do placeholder: "Buscar grupo". Sem ele, o leitor de tela anuncia só "caixa de texto".
- **O X tem nome** acessível. Prefira dizer o quê: "Limpar grupo solucionador".
- O aviso do pé da lista é anunciado (`role="status"`), para quem não vê saber que a lista foi cortada.
- Carregando, sem resultados e erro ao carregar são anunciados (`role="status"`). O sem resultados é lido uma vez por busca vazia, também na busca no servidor (corrigido em 21/12/2026).
- **A lista tem nome** em pt-BR: o rótulo do campo, ou "Opções" (corrigido em 21/12/2026: o leitor de tela ouvia "Suggestions").
- **O painel que abre tem nome:** o do campo (o rótulo ou o nome acessível dele), e não só "caixa de diálogo" (corrigido em 21/12/2026).
- **A opção escolhida é anunciada como selecionada** (`aria-selected`) quando a lista abre; a opção em destaque é a que as setas marcam (corrigido em 21/12/2026).
- Somente leitura é anunciado como tal (`aria-readonly`). O valor é um texto com papel de caixa de texto, que entra no Tab e leva o nome do rótulo (decidido em 20/12/2026).
- Foco sempre visível, no campo, na busca (contorno de 2px em `--ring` por dentro da faixa, como no Command, corrigido em 21/12/2026), na opção e no X.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Combobox para Grupo solucionador (vem do servidor) | Select com 40 grupos e rolagem |
| Select para Prioridade (4 opções fixas) | Combobox com busca para 4 opções fixas e obrigatórias |
| Limpar num filtro "Responsável" opcional | Opção "Nenhum" no topo da lista fazendo papel de limpar |
| "Buscar grupo" no placeholder da busca, com o nome acessível igual | "Buscar..." e busca sem nome |
| Descrição com o e-mail para distinguir pessoas de mesmo nome | Nome e e-mail juntos no rótulo, cortados no campo |
| "Mostrando os 20 primeiros. Digite mais para refinar." no pé da lista | Lista cortada pelo servidor sem aviso |
| Tag input para vários e-mails digitados | Combobox esperando aceitar valor fora da lista |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/combobox.tsx`. O gatilho é um `Button variant="secondary"` dentro de um `Popover`; a lista é o `Command` (`cmdk`).

| Contrato | No React |
|---|---|
| Opções | `options: { value, label, description?, group?, disabled? }[]` |
| Grupo com título | `group` na opção: as de mesmo `group` ficam juntas sob o título (`CommandGroup` com `heading`), na ordem em que o grupo aparece primeiro |
| Opção desabilitada | `disabled` na opção (`CommandItem disabled`) |
| Valor | `value`, `onChange(value)` |
| Tamanho | `size="sm"` ou `size="default"` (padrão) |
| Placeholder e busca | `placeholder` (padrão "Selecionar..."), `searchPlaceholder`, `searchLabel` (padrão "Buscar na lista") |
| Com busca | `searchable` |
| Busca no servidor | `onSearch(termo)`, com `searchDebounce` (padrão 300) e `loading` |
| Regra de busca | `filter(texto, termo)`, aplicada ao `label` e à `description`; sem ela, o trecho contínuo do Command |
| Limpar | `onClear`, `clearLabel` (padrão "Limpar") |
| Rótulo curto no campo | `triggerLabel` |
| Pé da lista | `listFooter` |
| Nome da lista | `listLabel` (padrão: o `aria-label` do campo, o texto do rótulo ligado ao gatilho, ou "Opções") |
| Ícone | `icon` |
| Estados da lista | `loading`, `loadingText`, `emptyText`, `error` (`true` ou texto), `errorText`, `onRetry`, `retryLabel` |
| Somente leitura, desabilitado | `readOnly`, `disabled`. No somente leitura, o gatilho vira um `div` com `role="textbox"`, `aria-readonly`, `tabIndex` 0 e o mesmo `id`, nomeado pelo rótulo do `Field`; vazio mostra `emptyLabel` (padrão "Não informado") |
| Abrir e fechar controlado | `open`, `onOpenChange` |
| Rótulo | `FieldControl` em volta do `Combobox`; sem rótulo visível, `aria-label` |

O que o React já faz sozinho:
- O X é um `button` irmão do gatilho, desenhado por cima do lugar reservado, com área de 44 × 44px por `::after`. Ao limpar, o foco volta ao gatilho.
- Com `onSearch`, o filtro do `cmdk` desliga (`shouldFilter={false}`); a busca recomeça vazia a cada abertura e chama `onSearch("")` ao abrir, nunca ao fechar. O gatilho guarda o último `label` conhecido do `value`, para a escolhida que não está nas `options` da busca atual (corrigido em 21/12/2026).
- Sem a busca, o foco inicial vai para a lista (`initialFocus`).
- O `searchLabel` existe porque o `cmdk` liga a busca a um rótulo próprio por `aria-labelledby`, que nasce vazio sem ele.
- O pé da lista fica fora da `CommandList`, à vista sem rolar, e só aparece com opções, sem carregando nem erro.

```tsx
<Field>
  <FieldLabel>Grupo solucionador</FieldLabel>
  <FieldControl>
    <Combobox
      options={grupos}
      value={grupo}
      onChange={setGrupo}
      onClear={() => setGrupo("")}
      clearLabel="Limpar grupo solucionador"
      placeholder="Selecione o grupo solucionador"
      searchPlaceholder="Buscar grupo"
      searchLabel="Buscar grupo"
      onSearch={buscarGrupos}
      loading={carregando}
    />
  </FieldControl>
</Field>
```

## O que muda no código

Nada pendente.
