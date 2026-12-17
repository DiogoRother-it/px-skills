# Combobox

**Para que serve:** escolher uma opção de uma lista longa ou vinda do servidor, buscando pelo nome. É o Select com busca: o valor sempre sai da lista.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha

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
| Aviso no pé da lista | pé da lista | Algo sobre a lista inteira, como o corte do servidor: "Mostrando os 20 primeiros. Digite mais para refinar." |
| Com ícone | ícone | Ícone que ajuda a reconhecer o campo, à esquerda do valor |
| Busca na lista ou não | com busca | Sem indicar, segue a regra da busca: a busca aparece a partir de 8 opções e sempre com busca no servidor. Ligue a busca quando a lista vem do servidor de uma vez só (com carregando, sem busca no servidor) |
| Regra de busca | regra de busca | O produto define como a busca casa o termo com a opção. Sem ela, a busca é difusa e acha letras espalhadas pelo nome |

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
| 9 | Opção, com descrição opcional e o check à direita na escolhida | Sim |
| 10 | Carregando, sem resultados ou erro ao carregar com "Tentar novamente" | Só nesses estados, no lugar das opções |
| 11 | Pé da lista | Não |
| 12 | Ajuda ou erro (do Field) | Não |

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
| Carregando, sem resultados, erro | 24px em cima e embaixo (o erro também 16px nas laterais), 8px entre o texto e o anel ou o botão | igual | `py-6`, `px-4`, `gap-2` |
| Pé da lista | 16px nas laterais, 8px em cima e embaixo, borda em cima | igual | `px-4 py-2`, `border-t` |

### Cores por estado

| Estado | Fundo | Texto | Borda |
|---|---|---|---|
| Padrão | `--background` | `--foreground`; placeholder em `--muted-foreground`; seta a 50% de opacidade | `--input` |
| Hover | `--border` (no escuro, `--muted`) | igual ao padrão | `--input` |
| Foco | igual ao padrão | igual ao padrão | não muda; contorno de 2px em `--ring`, afastado 2px |
| Erro do campo | igual ao padrão | igual ao padrão | `--destructive` |
| Desabilitado | `--disabled-bg` | `--disabled-text`, também o placeholder | `--disabled-border`, sem sombra |
| Somente leitura | `--muted`, também no hover | igual ao padrão | `--input` |
| X de limpar | | `--foreground` a 50%; 100% no hover | |
| Lista aberta | `--popover` | `--popover-foreground` | `--border` |
| Busca | transparente | placeholder e lupa em `--muted-foreground` (lupa a 50%) | `--border` embaixo |
| Opção em foco | `--accent` | `--accent-foreground` | |
| Descrição da opção | | `--muted-foreground` | |
| Carregando, sem resultados | | `--muted-foreground` | |
| Erro ao carregar | | `--destructive-ink` | |
| Pé da lista | | `--muted-foreground` | `--border` em cima |

### Tipografia

- Valor, placeholder, busca e opções: `text-body` (14px).
- Descrição da opção e pé da lista: `text-body-sm` (12px).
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
| Carregando | "Carregando..." | O padrão serve. Se quiser, o que carrega: "Carregando grupos..." |
| Erro ao carregar | "Não foi possível carregar as opções." | O que falhou, sem código técnico: "Não foi possível carregar os grupos." |
| Tentar de novo | "Tentar novamente" | O padrão serve |

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Borda `--input` (a mesma do Input e do Select), placeholder em `--muted-foreground` | Sempre |
| Hover | Fundo um tom acima | Ponteiro em cima |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Aberto | Lista em `--popover`, com sombra, embaixo do campo, com a busca no topo (a partir de 8 opções ou vinda do servidor) | Depois do clique, Enter ou Espaço |
| Opção em foco | Fundo `--accent` | Ponteiro ou seta sobre a opção |
| Escolhido | O campo mostra a opção (ou o rótulo curto); na lista, check na opção | Depois da escolha |
| Com limpar | X à direita, antes da seta | Há escolha, o campo tem limpar e é editável |
| Carregando | Anel girando e "Carregando..." no lugar da lista. A busca continua ativa | A lista ainda não chegou, ou o servidor está buscando |
| Sem resultados | "Nada encontrado." no lugar da lista | A busca não achou nada |
| Erro ao carregar | Mensagem e o botão "Tentar novamente" no lugar da lista | A lista não veio do servidor |
| Erro do campo | Borda `destructive` sólida, mensagem embaixo | Campo obrigatório vazio ou escolha inválida |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`, o texto de exemplo também. Sem opacidade (decisão 18) | O campo não se aplica agora |
| Somente leitura | Fundo `--muted`; o foco continua visível. Mostra o valor e não abre. Sem o X | O valor existe e é mostrado, mas a pessoa não pode mudar |

Desabilitado ou somente leitura: a mesma regra do Input.

**Carregando, sem resultados e erro ficam dentro da lista**, e não no campo: a pessoa continua vendo o que digitou e pode mudar a busca. Erro ao carregar a lista não é erro do campo e não pinta a borda de vermelho.

## Comportamento

- **Abre** com clique, Enter ou Espaço. O cursor vai direto para a busca. **Fecha** ao escolher, com Esc ou clicando fora.
- **Teclado na lista:** digitar filtra, as setas andam pelas opções, Enter escolhe.
- **Limpar:** o X apaga a escolha e devolve o foco ao campo. Não abre a lista.
- **Busca no servidor:** espera 300ms depois da última tecla para buscar; enquanto busca, mostra o carregando. Se o servidor corta a resposta num teto, diga isso no pé da lista.
- **Antes de digitar**, com busca no servidor, a lista mostra as primeiras opções (as mais recentes ou as do contexto da pessoa), e não uma lista vazia.
- **Erro ao carregar:** "Tentar novamente" refaz a busca com o mesmo termo, sem fechar a lista.
- **A lista tem altura máxima** e rola por dentro.
- **Quando usar o limpar:** em todo Combobox opcional e em todo filtro. Campo obrigatório não tem X: a pessoa troca a escolha, não esvazia.
- **Combobox de até 7 opções** (a exceção do limpar): pela regra da busca, abre sem busca. A implementação de referência já faz assim: sem a busca, o foco vai para a lista, e as setas andam pelas opções.
- **A busca recomeça vazia** a cada abertura. Com busca no servidor, o componente pede de novo as primeiras opções (busca com termo vazio).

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
- Carregando, sem resultados e erro ao carregar são anunciados (`role="status"`).
- Somente leitura é anunciado como tal (`aria-readonly`).
- Foco sempre visível, no campo, na busca, na opção e no X.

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
| Opções | `options: { value, label, description? }[]` |
| Valor | `value`, `onChange(value)` |
| Tamanho | `size="sm"` ou `size="default"` (padrão) |
| Placeholder e busca | `placeholder` (padrão "Selecionar..."), `searchPlaceholder`, `searchLabel` (padrão "Buscar na lista") |
| Com busca | `searchable` |
| Busca no servidor | `onSearch(termo)`, com `searchDebounce` (padrão 300) e `loading` |
| Regra de busca | `filter(label, termo)` |
| Limpar | `onClear`, `clearLabel` (padrão "Limpar") |
| Rótulo curto no campo | `triggerLabel` |
| Pé da lista | `listFooter` |
| Ícone | `icon` |
| Estados da lista | `loading`, `loadingText`, `emptyText`, `error` (`true` ou texto), `errorText`, `onRetry`, `retryLabel` |
| Somente leitura, desabilitado | `readOnly`, `disabled` |
| Abrir e fechar controlado | `open`, `onOpenChange` |
| Rótulo | `FieldControl` em volta do `Combobox`; sem rótulo visível, `aria-label` |

O que o React já faz sozinho:
- O X é um `button` irmão do gatilho, desenhado por cima do lugar reservado, com área de 44 × 44px por `::after`. Ao limpar, o foco volta ao gatilho.
- Com `onSearch`, o filtro do `cmdk` desliga (`shouldFilter={false}`); a busca recomeça vazia a cada abertura e chama `onSearch("")`.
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

Diferenças entre esta ficha e o código:
- **Hover e borda diferentes do Select:** o foco já é o mesmo (decisão 18), mas o Combobox tem hover com fundo `--border` e borda `--border`; o Select não tem hover e usa borda `--input`. No tema escuro, `--border` e `--input` são diferentes. Os dois deviam ter a mesma aparência de campo. *Decidido em 17/12/2026: mesma aparência do Select: sem fundo de hover no claro e, no escuro, `--input` a 50%. A borda já foi igualada na 1.5.3.*
- **Abrir com as setas:** o Select abre com seta para baixo; o Combobox, só com clique, Enter e Espaço. Sugestão: abrir também com seta para baixo, como no padrão de combobox da WAI-ARIA. *Decidido em 17/12/2026: abre também com a seta para baixo, como o Select.*
- **Busca não olha a descrição:** a opção entra na busca só pelo `label`. Quem procura a Tatiana pelo e-mail não acha. Sugestão: incluir `description` como palavra-chave da busca. *Decidido em 17/12/2026: a busca olha também a descrição (achar a pessoa pelo e-mail).*
- **Opções de mesmo rótulo:** o item usa o `label` como valor interno do `cmdk`. Duas opções com o mesmo nome (o caso que a `description` resolve) podem ser marcadas e destacadas juntas. A verificar.
- **Carregando com anel girando:** o Select carrega só com o texto "Carregando opções…", sem animação, porque o DS não tem animação em repetição além do Skeleton. O Combobox gira o anel (parado com movimento reduzido) e diz "Carregando...". *Decidido em 17/12/2026: Select e Combobox iguais: anel girando (parado com movimento reduzido) e o texto "Carregando opções…".*
- **Sem grupos nem opção desabilitada:** o Select tem `SelectGroup` e `SelectItem disabled`; o Combobox não tem. Quando um produto pedir, criar com a mesma forma.

Diferenças entre a documentação antiga e o código:
- **Status:** carregando, erro com "Tentar novamente" e sem resultados estão na prancha 07 da vitrine do @cit. A busca no servidor (`onSearch`) ainda não está lá.
- A documentação não cita `onClear`, `description`, `triggerLabel`, `listFooter` nem `filter`. Esta ficha passa a ser a regra.
