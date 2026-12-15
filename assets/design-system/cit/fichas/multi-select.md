# Multi-select

**Para que serve:** escolher várias opções de uma lista, que abre ao clicar e continua aberta enquanto a pessoa marca.
**Status:** `beta` · **Código:** `registry/cit/ui/multi-select.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa escolhe **várias** opções | A pessoa escolhe uma opção só → **Select** ou **Combobox** (Guia 1) |
| As opções vêm de uma lista definida | A pessoa **digita** os valores (e-mails, etiquetas, códigos) → **Tag input** (Guia 1) |
| A lista não cabe à vista na tela | São até 5 opções e cabem na tela → grupo de **Checkbox** à vista |
| | É ligar um filtro numa barra de ferramentas → **Toggle** (Guia 2) |
| | Os escolhidos são filtros já aplicados acima de uma tabela → **Badge** removível (ver a ficha do Badge) |

**Parecidos:** Guias 1 (escolher valores) e 2 (ligar e escolher). A ficha do **Select** traz a tabela completa do Guia 1 e a regra da busca.

**Multi-select ou Tag input?** A pergunta é de onde vem o valor. Se ele **sai de uma lista**, é Multi-select: a pessoa marca, e não consegue escolher algo que não existe. Se a pessoa **digita** o valor, é Tag input: ele junta a caixa, os chips e o teclado (Enter, vírgula, colar uma lista). Nunca monte um campo de valores juntando Input e Badges, nem Select e Badges.

## Variantes

| Variante | Nome no código | Quando usar |
|---|---|---|
| Contagem | `count` (padrão) | O campo mostra só quantos foram escolhidos ("3 grupos selecionados"). Filtros e formulários densos, quando a pessoa não precisa ver os escolhidos o tempo todo |
| Etiquetas | `badges` | Além da contagem, os escolhidos aparecem como etiquetas removíveis **embaixo do campo**. Formulários em que a pessoa precisa conferir o que escolheu antes de salvar |

**Qual usar?** No formulário, `badges`: a pessoa confere o que vai salvar sem abrir a lista. Em filtro de barra, `count`: a barra não pode crescer.

**Limite de etiquetas (`maxVisible`).** Só no `badges`. As etiquetas além do limite viram uma etiqueta "+N". Use quando a escolha pode passar de duas linhas de etiquetas: o limite é o que cabe em duas linhas na largura do campo. O "+N" hoje só informa: os escondidos se veem e se tiram abrindo a lista. Ver "O que muda no código".

**Partes da lista:**

| Parte | Nome no código | Como funciona |
|---|---|---|
| Busca | campo no topo da lista | Filtra as opções. Pela regra da busca, só a partir de 8 opções. Hoje aparece sempre; ver "O que muda no código" |
| Opção | item com Checkbox à esquerda | Clicar marca ou desmarca. A lista continua aberta |
| Selecionar todos | rodapé, à esquerda (`selectAllLabel`) | Marca **todas as opções da lista**, mesmo as que a busca escondeu. Fica desabilitado quando todas já estão marcadas |
| Limpar | rodapé, à direita (`clearLabel`) | Desmarca tudo. Fica desabilitado quando nada está marcado |
| Etiqueta | `Badge` `secondary` com X | Só no `badges`. O X tira a opção da escolha |

**Selecionar todos com a busca ativa** (decisão da UX, 2026-11-26): marca só o que a busca mostra, e o rótulo diz isso: "Selecionar os 12 encontrados". Sem busca, marca a lista toda. Hoje o código marca a lista inteira mesmo com a busca ativa.

**Quando mostrar Selecionar todos:** quando marcar tudo é um caso real (todos os status, todas as filas). Em listas em que marcar tudo não faz sentido, ele pode sair. Hoje o rodapé aparece sempre (ver "O que muda no código").

**Posição da lista:** embaixo do campo, com a mesma largura dele. Sem espaço embaixo, abre para cima (decisão da UX, 2026-11-26). O código já faz assim.

## Tamanhos

| Tamanho | Altura | Nome no código | Quando usar |
|---|---|---|---|
| Médio | 40 | padrão | Formulários e filtros. A mesma altura do Input, do Select e do Button padrão |

**O campo nunca cresce:** tem sempre 40px e mostra a contagem. No `badges`, quem cresce é a área de etiquetas embaixo dele. Não há tamanho pequeno (32); ver "O que muda no código".

## Conteúdo

- **Rótulo sempre visível**, acima do campo, dentro do `Field`, como no Input. Substantivo no plural: "Grupos solucionadores", "Status".
- **Placeholder** diz o que escolher: "Selecione os grupos". O padrão do código, "Selecionar...", é genérico: troque sempre.
- **Contagem com o nome do que se conta**, no plural certo: "1 grupo selecionado", "3 grupos selecionados" (`countLabel`). Nunca "3 selecionado(s)", que é o padrão do código hoje.
- **Placeholder da busca** diz o que se procura: "Buscar grupo" (`searchPlaceholder`).
- **Sem resultados:** diga o que não foi achado, "Nenhum grupo encontrado." (`emptyText`).
- **Opções curtas**, uma linha, primeira letra maiúscula. A etiqueta repete o rótulo da opção, então rótulo longo vira etiqueta longa.
- **Ordem das etiquetas:** a mesma da lista, e não a ordem em que a pessoa marcou. É o que o código faz.
- **Ordem das opções:** alfabética, ou a ordem natural quando existe (como no Select).
- **Ícone de 16px** na seta (decisão 7).
- **Largura:** no formulário, o campo ocupa a coluna do grid. O código já nasce com a largura toda. As etiquetas quebram linha dentro da mesma largura.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Borda e placeholder em `--muted-foreground` | Sempre |
| Hover | Fundo um tom acima | Ponteiro em cima |
| Foco | Contorno de 2px na cor `--ring`, mais o anel de 3px a 50% | Navegando pelo teclado |
| Aberto | Lista em `--popover`, com sombra, embaixo do campo, com busca no topo e rodapé | Depois do clique, Enter ou Espaço |
| Opção em foco | Fundo `--accent` | Ponteiro ou seta sobre a opção |
| Com escolha | Contagem no campo; no `badges`, etiquetas embaixo | Uma ou mais opções marcadas |
| Sem resultados | "Nada encontrado." no lugar das opções. O rodapé continua | A busca não achou nada |
| Erro | Borda e anel na cor `destructive`, mensagem embaixo | Obrigatório sem nenhuma escolha, ou escolha que não vale |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`. Sem opacidade (decisão 4). Etiquetas sem X. **Hoje o código usa opacidade de 50% no campo**; ver "O que muda no código" | O campo não se aplica agora |
| Somente leitura | Fundo `--muted`, sem anel de foco. Mostra a contagem e as etiquetas, sem X, e não abre | O valor existe e é mostrado, mas a pessoa não pode mudar |

Desabilitado ou somente leitura: a mesma regra do Input.

**Mensagem de erro, onde fica:** no `badges`, embaixo das etiquetas, e não entre o campo e elas.

## Comportamento

- **Abre** com clique, Enter ou Espaço. O cursor vai para a busca. **Não fecha ao marcar:** a pessoa marca várias e fecha com Esc ou clicando fora.
- **Teclado na lista:** digitar filtra, as setas andam pelas opções, Enter marca ou desmarca. Tab leva ao rodapé (Selecionar todos, Limpar).
- **A escolha vale na hora**, a cada marca. Não há botão "Aplicar" dentro da lista. Num filtro avançado, quem aplica é o "Aplicar" do Sheet (decisão 14).
- **Etiqueta:** o X tira a opção sem abrir a lista. Depois de tirar, o foco vai para a próxima etiqueta, ou para o campo se era a última (regra da ficha do Badge; ver "O que muda no código").
- **A lista tem altura máxima** e rola por dentro. Busca e rodapé ficam fixos.
- **Lista vinda do servidor:** ainda não existe no Multi-select (sem carregamento, erro nem busca no servidor). Ver "O que muda no código".

## Responsivo

- No celular, o campo ocupa a largura toda, e as etiquetas quebram linha.
- A lista acompanha a largura do campo e não passa da altura disponível na tela.
- Área de toque de no mínimo 44px no celular: as opções têm 36px, os botões do rodapé 32px e o X da etiqueta 14px, todos abaixo. O Tag input já resolve o X no celular com área de 46px e 16px entre etiquetas; o Multi-select precisa do mesmo. Ver "O que muda no código".

## Acessibilidade

- **Rótulo ligado ao campo**, pelo `Field` (`FieldControl` em volta do `MultiSelect`).
- **Multi-select sem rótulo visível** (filtro numa barra): `aria-label` obrigatório. O campo é um `combobox`, e a contagem dentro dele não vira nome: sem `aria-label`, o leitor de tela anuncia só "caixa de combinação" e não diz que há filtro aplicado.
- **O X de cada etiqueta diz o quê:** "Remover Suporte N1" (`removeLabel`; o código já monta assim).
- **O "+N" precisa dizer o que é** para o leitor de tela: "mais 4 selecionados". Ver "O que muda no código".
- A busca precisa de nome. Ver "O que muda no código".
- Somente leitura é anunciado como tal (`aria-readonly`).
- Foco sempre visível, no campo, na busca, na opção, no rodapé e no X de cada etiqueta.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Multi-select para Grupos solucionadores | Vários Selects iguais, um embaixo do outro |
| Tag input para os e-mails dos destinatários | Multi-select com lista de e-mails que a pessoa queria digitar |
| `badges` no formulário de cadastro, para conferir antes de salvar | `count` num formulário em que a pessoa precisa ver o que marcou |
| `count` com "3 status selecionados" no filtro da barra | Etiquetas embaixo de um filtro de barra, empurrando a tabela |
| `maxVisible` com "+N" quando a escolha pode passar de duas linhas | Vinte etiquetas empilhadas embaixo do campo |
| Grupo de Checkbox à vista para 4 opções | Multi-select com 3 opções que cabiam na tela |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: campo de 40px de altura, padding lateral de 16px, texto de 14px peso 400, raio de 8px (`--radius-md`), borda de 1px (`--border`), seta de 16px. Etiquetas 8px abaixo do campo, com 8px entre elas; etiqueta com texto de 12px peso 500, padding de 8px na lateral e 4px na vertical, cantos redondos, X de 14px. Lista com a largura do campo, afastada 4px, raio de 8px, borda e sombra. Busca de 40px de altura, padding lateral de 16px, lupa de 16px. Lista com altura máxima de 300px e padding de 4px. Opção com texto de 14px, padding de 8px, Checkbox à esquerda, 8px entre Checkbox e texto. Rodapé com padding de 8px e borda em cima, botões `ghost` `sm` (32px) em peso 400.

## O que muda no código

Diferenças entre esta ficha e o código:
- **Busca sempre visível:** a regra pede busca só a partir de 8 opções. Falta desligar a busca com até 7. Já registrado na ficha do Select.
- **Desabilitado com opacidade:** o campo é um `Button` `secondary` e herda o `disabled:opacity-50`. A decisão 4 pede as cores de desabilitado de campo, como o Select e o Input. O mesmo vale para o Combobox.
- **Foco, hover e borda** iguais aos do Combobox e diferentes do Select. Os três deviam ter a mesma aparência de campo.
- **Busca sem nome:** o Combobox ganhou `searchLabel`, porque o `cmdk` deixa a busca sem nome acessível. O Multi-select não tem a prop. Trazer a mesma, com o mesmo padrão.
- **Lista vinda do servidor:** faltam `loading`, `error` com `onRetry`, `onSearch` e `listFooter`, que o Combobox já tem. Sem eles, um Multi-select de pessoas ou itens de configuração não tem como ser montado dentro da regra.
- **Também falta, do Combobox:** `description` na opção, `icon` no campo, `open` e `onOpenChange` controlados.
- **Contagem padrão** "{n} selecionado(s)": trocar por plural certo. O `countLabel` já permite; falta o padrão e a orientação.
- **"+N" sem nome e sem ação:** é um Badge mudo. Sugestão: texto para leitor de tela ("mais N selecionados") e, ao clicar, abrir a lista ou mostrar todas as etiquetas.
- **Foco depois de remover uma etiqueta:** hoje o foco cai no documento. Levar para a próxima etiqueta, ou para o campo, como o Tag input faz, e anunciar a remoção.
- **Toque no celular:** X da etiqueta com 14px, opções com 36px e botões do rodapé com 32px. Trazer a área de toque do Tag input.
- **Rodapé sempre visível:** falta uma forma de esconder o "Selecionar todos" quando marcar tudo não faz sentido.
- **Selecionar todos com busca:** marca a lista inteira, inclusive o que a busca escondeu. Depende da decisão da UX nesta ficha.
- **Tamanho `sm` (32):** não existe. Já registrado na ficha do Select.
- **Etiquetas fora e dentro da caixa:** no Multi-select as etiquetas ficam embaixo do campo; no Tag input, dentro da caixa. A diferença é do código e ajuda a distinguir os dois; fica assim, a menos que a UX mude.

Diferenças entre a documentação antiga e o código:
- **Sem regra na documentação:** o `multi-select` está na lista de componentes sem regra. Esta ficha passa a ser a regra.
- **Etiquetas:** a documentação diz que o Multi Select "exibe itens selecionados como chips". No código, o padrão é só a contagem (`count`); as etiquetas são a variante `badges`.
- **Desabilitado:** a documentação pede o cinza de campo nas 4 variações da família Select, Multi incluído. O código usa opacidade.
- **Status:** o `component-status.md` diz que sem resultados e lista longa não estão na vitrine do @cit. Falta mostrar os dois, mais o `badges` com `maxVisible`.

Das decisões da UX de 2026-11-26:
- Com busca ativa, "Selecionar todos" marca só as opções encontradas, com o rótulo "Selecionar os N encontrados".
