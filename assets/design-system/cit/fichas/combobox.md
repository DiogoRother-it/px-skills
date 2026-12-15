# Combobox

**Para que serve:** escolher uma opção de uma lista longa ou vinda do servidor, buscando pelo nome. É o Select com busca: o valor sempre sai da lista.
**Status:** `beta` · **Código:** `registry/cit/ui/combobox.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa escolhe **uma** opção | A lista tem até 7 opções fixas → **Select** (Guia 1) |
| A lista tem **8 opções ou mais** | São até 5 opções e cabem na tela → **Radio** (Guia 1) |
| As opções vêm do servidor, **em qualquer quantidade** | A pessoa escolhe várias opções → **Multi-select** (Guia 1) |
| A lista é fixa mas pode crescer (cadastro do cliente) | A pessoa digita vários valores que não estão numa lista → **Tag input** (Guia 1) |
| O campo é opcional e precisa voltar ao vazio, **mesmo com até 7 opções** (com `onClear`; exceção ao Guia 1) | O valor é livre, sem lista → **Input** (Guia 1) |
| | É atalho de comandos e navegação, fora de formulário → **Command** (Guia 1) |
| | É uma lista de ações sobre um item → **Dropdown Menu** (Guia 4) |

**Parecidos:** Guia 1 (escolher valores). A ficha do **Select** traz a tabela completa do Guia 1 e a regra da busca.

**Valor fora da lista.** O Combobox não aceita valor digitado que não esteja na lista. Decisão da UX: o campo de valor livre com sugestões só entra no DS quando um produto pedir. Até lá, valor único livre é Input, e vários valores livres são Tag input.

## Variantes

O Combobox não tem variante visual. O que muda é de onde vem a lista e o que o campo oferece:

| Forma | Nome no código | Quando usar |
|---|---|---|
| Busca na lista | padrão | A lista chega inteira ao campo e a busca filtra ali mesmo |
| Busca no servidor | `onSearch` (com `loading`) | A lista é grande demais para chegar inteira. Cada termo digitado vai ao servidor, 300ms depois da última tecla (`searchDebounce`) |
| Com limpar | `onClear` | O campo é opcional e a pessoa precisa voltar ao vazio. Ganha um X no campo, só quando há escolha |
| Opção com descrição | `description` na opção | Opções de mesmo nome que só se distinguem por um dado a mais (20 Tatianas, separadas pelo e-mail e pela unidade). A segunda linha aparece só na lista |
| Rótulo curto no campo | `triggerLabel` | A opção tem uma marca útil na lista ("Suporte N1 (grupo atual)") que vira ruído no campo |
| Aviso no pé da lista | `listFooter` | Algo sobre a lista inteira, como o corte do servidor: "Mostrando os 20 primeiros. Digite mais para refinar." |
| Com ícone | `icon` | Ícone que ajuda a reconhecer o campo, à esquerda do valor |
| Regra de busca | `filter` | O produto define como a busca casa o termo com a opção. Sem ela, a busca é difusa e acha letras espalhadas pelo nome |

**Busca na lista ou no servidor?** Se a lista inteira chega rápido e cabe na memória da tela, a busca é na lista. Se não chega inteira, ou cresce sem limite (pessoas, itens de configuração, chamados), a busca é no servidor.

**Regra de busca.** Prefira a busca que casa o termo no começo das palavras do nome, e não letras espalhadas: em lista longa, a busca difusa enche o resultado de falso positivo. Cada produto usa a mesma regra em todos os seus campos, pelo `filter`.

**Posição da lista:** embaixo do campo, com a mesma largura dele. Sem espaço embaixo, abre para cima (decisão da UX, 2026-11-26). O código já faz assim.

## Tamanhos

| Tamanho | Altura | Nome no código | Quando usar |
|---|---|---|---|
| Médio | 40 | padrão | Formulários e filtros. A mesma altura do Input, do Select e do Button padrão |

Não há tamanho pequeno (32). Num filtro `sm` com lista de 8 ou mais, ainda não há opção do mesmo tamanho. Ver "O que muda no código".

## Conteúdo

- **Rótulo sempre visível**, acima do campo, dentro do `Field`, como no Input. Substantivo curto, sem dois-pontos.
- **Placeholder** diz o que escolher: "Selecione o grupo solucionador". O padrão do código, "Selecionar...", é genérico: troque sempre.
- **Placeholder da busca** diz o que se procura: "Buscar grupo", "Buscar contrato" (`searchPlaceholder`). Com a lista aberta, ele é o que lembra a pessoa do que está buscando.
- **Opções curtas**, uma linha, primeira letra maiúscula. Texto longo no campo é cortado com reticências.
- **Descrição** (`description`) só para distinguir opções parecidas, numa linha. Não é lugar para explicar a opção.
- **Ordem:** alfabética, ou a ordem natural quando existe. Vinda do servidor, a ordem que o servidor devolve tem de fazer sentido para a pessoa.
- **Sem opção "Nenhum"** no topo da lista. Para voltar ao vazio, use `onClear`.
- **Ícone de 16px** no campo e nas opções (decisão 7).
- **Largura:** no formulário, o campo ocupa a coluna do grid. O código já nasce com a largura toda.

**Textos dos estados da lista** (todos por prop, com padrão em pt-BR):

| Estado | Prop | Padrão do código | Escreva |
|---|---|---|---|
| Sem resultados | `emptyText` | "Nada encontrado." | O que não foi achado: "Nenhum grupo encontrado." |
| Carregando | `loadingText` | "Carregando..." | O padrão serve. Se quiser, o que carrega: "Carregando grupos..." |
| Erro ao carregar | `error` (texto) ou `errorText` | "Não foi possível carregar as opções." | O que falhou, sem código técnico: "Não foi possível carregar os grupos." |
| Tentar de novo | `retryLabel` | "Tentar novamente" | O padrão serve |

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Borda e placeholder em `--muted-foreground` | Sempre |
| Hover | Fundo um tom acima | Ponteiro em cima |
| Foco | Contorno de 2px na cor `--ring`, mais o anel de 3px a 50% | Navegando pelo teclado |
| Aberto | Lista em `--popover`, com sombra, embaixo do campo, com a busca no topo | Depois do clique, Enter ou Espaço |
| Opção em foco | Fundo `--accent` | Ponteiro ou seta sobre a opção |
| Escolhido | O campo mostra a opção (ou o `triggerLabel`); na lista, check na opção | Depois da escolha |
| Com limpar | X à direita, antes da seta | Há escolha, o campo tem `onClear` e é editável |
| Carregando | Anel girando e "Carregando..." no lugar da lista. A busca continua ativa | `loading`: a lista ainda não chegou, ou o servidor está buscando |
| Sem resultados | "Nada encontrado." no lugar da lista | A busca não achou nada |
| Erro ao carregar | Mensagem e o botão "Tentar novamente" no lugar da lista | `error`: a lista não veio do servidor |
| Erro do campo | Borda e anel na cor `destructive`, mensagem embaixo | Campo obrigatório vazio ou escolha inválida |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`. Sem opacidade (decisão 4). **Hoje o código usa opacidade de 50%**; ver "O que muda no código" | O campo não se aplica agora |
| Somente leitura | Fundo `--muted`, sem anel de foco. Mostra o valor e não abre. Sem o X | O valor existe e é mostrado, mas a pessoa não pode mudar |

Desabilitado ou somente leitura: a mesma regra do Input.

**Carregando, sem resultados e erro ficam dentro da lista**, e não no campo: a pessoa continua vendo o que digitou e pode mudar a busca. Erro ao carregar a lista não é erro do campo e não pinta a borda de vermelho.

## Comportamento

- **Abre** com clique, Enter ou Espaço. O cursor vai direto para a busca. **Fecha** ao escolher, com Esc ou clicando fora.
- **Teclado na lista:** digitar filtra, as setas andam pelas opções, Enter escolhe.
- **Limpar:** o X apaga a escolha e devolve o foco ao campo. Não abre a lista.
- **Busca no servidor:** espera 300ms depois da última tecla para buscar; enquanto busca, mostra o carregando. Se o servidor corta a resposta num teto, diga isso no `listFooter`.
- **Antes de digitar**, com busca no servidor, a lista mostra as primeiras opções (as mais recentes ou as do contexto da pessoa), e não uma lista vazia.
- **Erro ao carregar:** "Tentar novamente" refaz a busca com o mesmo termo, sem fechar a lista.
- **A lista tem altura máxima** e rola por dentro.
- **Quando usar `onClear`:** em todo Combobox opcional e em todo filtro. Campo obrigatório não tem X: a pessoa troca a escolha, não esvazia.
- **Combobox de até 7 opções** (a exceção do `onClear`): pela regra da busca, abre sem busca. Hoje o código mostra a busca sempre. Ver "O que muda no código".

## Responsivo

- No celular, o campo ocupa a largura toda.
- A lista acompanha a largura do campo e não passa da altura disponível na tela.
- Área de toque de no mínimo 44px no celular: o X já tem 44px de área. As opções têm 36px de altura e precisam crescer no celular. Ver "O que muda no código".
- No celular, ao abrir, o teclado sobe por causa da busca. A lista tem de continuar visível acima dele.

## Acessibilidade

- **Rótulo ligado ao campo**, pelo `Field` (`FieldControl` em volta do `Combobox`).
- **Combobox sem rótulo visível** (filtro numa barra): nome acessível obrigatório (`aria-label`). O texto dentro do campo não vira nome.
- **A busca tem nome** (`searchLabel`), com o mesmo verbo do placeholder: "Buscar grupo". Sem ele, o leitor de tela anuncia só "caixa de texto".
- **O X tem nome** (`clearLabel`). Prefira dizer o quê: "Limpar grupo solucionador".
- O aviso do pé da lista é anunciado (`role="status"`), para quem não vê saber que a lista foi cortada.
- Carregando, sem resultados e erro ao carregar precisam ser anunciados. Ver "O que muda no código".
- Somente leitura é anunciado como tal (`aria-readonly`).
- Foco sempre visível, no campo, na busca, na opção e no X.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Combobox para Grupo solucionador (vem do servidor) | Select com 40 grupos e rolagem |
| Select para Prioridade (4 opções fixas) | Combobox com busca para 4 opções fixas e obrigatórias |
| `onClear` num filtro "Responsável" opcional | Opção "Nenhum" no topo da lista fazendo papel de limpar |
| "Buscar grupo" no placeholder da busca, com `searchLabel` igual | "Buscar..." e busca sem nome |
| `description` com o e-mail para distinguir pessoas de mesmo nome | Nome e e-mail juntos no rótulo, cortados no campo |
| "Mostrando os 20 primeiros. Digite mais para refinar." no `listFooter` | Lista cortada pelo servidor sem aviso |
| Tag input para vários e-mails digitados | Combobox esperando aceitar valor fora da lista |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: campo de 40px de altura, padding lateral de 16px, texto de 14px peso 400, raio de 8px (`--radius-md`), borda de 1px (`--border`), 8px entre ícone, valor, X e seta, seta e X de 16px (o X com área de toque de 44x44). Lista com a largura do campo, afastada 4px, raio de 8px, borda e sombra. Busca de 40px de altura, padding lateral de 16px, lupa de 16px, borda embaixo. Lista com altura máxima de 300px e padding de 4px. Opção com texto de 14px, padding de 8px, check de 16px à esquerda. Descrição de 12px. Sem resultados, carregando e erro com 24px de padding vertical. Pé da lista com texto de 12px, padding de 16px na lateral e 8px na vertical, borda em cima.

## O que muda no código

Diferenças entre esta ficha e o código:
- **Desabilitado com opacidade:** o campo é um `Button` `secondary` e herda o `disabled:opacity-50`. A decisão 4 pede as cores de desabilitado de campo (`--disabled-bg`, `--disabled-border`, `--disabled-text`), como o Select e o Input. A documentação antiga também pede o cinza nas 4 variações da família.
- **Foco, hover e borda diferentes do Select:** o Combobox usa o foco do Button (contorno de 2px afastado mais anel), hover com fundo `--border` e borda `--border`; o Select usa borda `--ring` com anel, sem hover, e borda `--input`. No tema escuro, `--border` e `--input` são diferentes. Os dois deviam ter a mesma aparência de campo.
- **Lado do check:** no Combobox o check fica à esquerda da opção; no Select, à direita. Os dois são escolha única e deviam usar o mesmo lado; a ficha propõe à direita, como o Select.
- **Busca até 7 opções:** a busca aparece sempre. No caso de exceção (Combobox opcional com até 7 opções, por causa do `onClear`), a regra pede lista sem busca. Falta uma forma de desligar a busca.
- **Tamanho `sm` (32):** não existe. Já registrado na ficha do Select.
- **Abrir com as setas:** o Select abre com seta para baixo; o Combobox, só com clique, Enter e Espaço. Sugestão: abrir também com seta para baixo, como no padrão de combobox da WAI-ARIA.
- **Texto de erro ao carregar** usa `text-destructive`; passa a `-ink` (decisão 6).
- **Anúncio dos estados da lista:** carregando, sem resultados e erro aparecem sem região de anúncio. Sugestão: `role="status"` neles, como o `listFooter` já tem.
- **Busca não olha a descrição:** a opção entra na busca só pelo `label`. Quem procura a Tatiana pelo e-mail não acha. Sugestão: incluir `description` como palavra-chave da busca.
- **Opções de mesmo rótulo:** o item usa o `label` como valor interno do `cmdk`. Duas opções com o mesmo nome (o caso que a `description` resolve) podem ser marcadas e destacadas juntas. A verificar.
- **Busca no servidor guarda o termo:** com `onSearch`, o termo digitado continua lá ao reabrir a lista. Sem `onSearch`, a busca recomeça vazia. Os dois deviam se comportar igual; a ficha propõe recomeçar vazia.
- **Opções com 36px de altura** no celular, abaixo dos 44px de toque.
- **Sem grupos nem opção desabilitada:** o Select tem `SelectGroup` e `SelectItem disabled`; o Combobox não tem. Quando um produto pedir, criar com a mesma forma.

Diferenças entre a documentação antiga e o código:
- **"Combobox" mudou de sentido:** na documentação, Combobox aceita valor fora da lista e o "Select com Busca" é outro componente. No código, o `Combobox` é o Select com busca e cobre também o "Async Select". A documentação passa a seguir esta ficha. Valor livre com sugestões: só quando um produto pedir (decisão da UX).
- **Limite da busca:** a documentação diz busca a partir de 10 a 15 opções. A regra é a partir de 8, ou sempre que vem do servidor.
- **Status:** o `component-status.md` diz que a busca no servidor não está na vitrine do @cit. Falta mostrar carregando, erro e sem resultados lá.
- A documentação não cita `onClear`, `description`, `triggerLabel`, `listFooter` nem `filter`. Esta ficha passa a ser a regra.
