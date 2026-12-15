# Checkbox

**Para que serve:** marcar uma ou várias opções independentes, que só valem quando a pessoa salva ou envia.
**Status:** `stable` (0.2.0) · **Código:** `registry/cit/ui/checkbox.tsx` (caixa) e `registry/cit/ui/field.tsx` (rótulo, ajuda, erro e grupo)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Marcar uma opção que vale ao salvar o formulário ("Enviar cópia ao solicitante") | O efeito é imediato, sem salvar → **Switch** (Guia 2) |
| Marcar várias opções independentes de uma lista curta, todas à vista | A pessoa escolhe só uma entre várias → **Radio** (Guia 1 e 2) |
| Confirmar um aceite antes de enviar ("Li e aceito os termos") | A lista tem mais de 7 opções ou vem do servidor → **Multi-select** (Guia 1) |
| Selecionar linhas de uma tabela para uma ação em lote | É ligar um formato ou filtro numa barra de ferramentas → **Toggle** (Guia 2) |
| | É alternar como o conteúdo aparece → **Toggle Group** (Guia 2) |
| | É uma opção de exibição dentro de um menu → `DropdownMenuCheckboxItem` (ficha do Dropdown Menu) |

**Parecidos:** Guias 1 (escolher valores) e 2 (ligar e escolher).

## Qual usar (Guia 2)

| Situação | Use |
|---|---|
| Marcar uma opção que vale ao salvar o formulário | **Checkbox** |
| Ligar ou desligar algo com efeito imediato, sem salvar | Switch |
| Ligar ou desligar um formato ou filtro numa barra de ferramentas | Toggle |
| Alternar como o mesmo conteúdo aparece | Toggle Group |
| Trocar de conteúdo na mesma página | Tabs |
| Escolher o valor de um campo de formulário | Radio |

A pergunta que decide: **a mudança vale na hora ou só depois do Salvar?** Depois do Salvar é Checkbox. Na hora é Switch.

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Caixa | `Checkbox` | Sim |
| Rótulo | `FieldLabel`, à direita da caixa | Sim, sempre visível |
| Ajuda | `FieldDescription`, embaixo do rótulo | Não |
| Linha | `Field orientation="horizontal"` com `FieldContent` | Sim. Junta caixa, rótulo e ajuda |
| Grupo | `FieldSet` com `FieldLegend variant="label"` | Só no grupo de checkboxes |
| Erro | prop `error` do `Field` | Só com erro |

## Variantes

O Checkbox não tem variante visual nem tamanho no código. O que muda é como ele é montado.

| Forma | Como montar | Quando usar |
|---|---|---|
| Sozinho | Um `Field` horizontal com a caixa e o rótulo | Uma opção de sim ou não que vale ao salvar, ou um aceite |
| Grupo | Vários `Field` horizontais dentro de um `FieldSet`, com o título do grupo no `FieldLegend` | Várias opções independentes do mesmo assunto ("Notificar por": E-mail, SMS, Portal) |
| Grupo com "Selecionar todos" | O primeiro item do grupo marca e desmarca todos, com o estado indeterminado (`indeterminate`) | Grupo de 4 opções ou mais em que a pessoa costuma querer todas |
| Em tabela | Na primeira coluna, e no cabeçalho o que marca todos | Seleção de linhas para ação em lote. Regras na ficha da Table |

### Estado indeterminado

- É o traço no lugar do check (`indeterminate`). Significa **"alguns marcados"**.
- Só existe no checkbox que controla um grupo: o "Selecionar todos" ou o do cabeçalho da tabela. Nunca é um terceiro valor de uma opção comum ("Não sei", "Talvez").
- Clicar no indeterminado marca todos. Clicar de novo desmarca todos.
- Quem monta calcula o estado: todos marcados, check; nenhum, vazio; parte, traço. O `useRowSelection` da Table já faz isso nas tabelas.

### Grupo de checkboxes

- **Até 5 opções**, todas à vista, uma embaixo da outra. Mais que isso, ou opções vindas do servidor: **Multi-select** (Guia 1).
- **Título do grupo** no `FieldLegend`, como o rótulo de um campo: substantivo curto, sem dois-pontos ("Canais de aviso").
- **Vertical, sempre.** Opções lado a lado se confundem com os rótulos vizinhos e quebram mal no celular.
- **Obrigatório** ("marque ao menos um"): asterisco depois do título do grupo, e o erro embaixo do grupo, não em cada opção.
- Ordem com sentido: a natural ou a alfabética, como no Select.

## Conteúdo

- **Rótulo à direita da caixa**, sempre visível, dizendo o que acontece quando está marcado: "Enviar cópia ao solicitante", não "Cópia".
- **Afirmativo.** Marcado quer dizer sim. Evite rótulo negativo ("Não enviar e-mail"), que obriga a pessoa a pensar em dupla negação.
- **Curto**, uma linha se der. Se precisar explicar, a explicação vai na ajuda, embaixo do rótulo.
- **Primeira letra maiúscula, o resto minúsculo.** Sem ponto final no rótulo.
- **Link no rótulo** só no aceite ("Li e aceito os termos de uso", com "termos de uso" como Link). Clicar no link abre o texto e não marca a caixa.
- **Obrigatório:** asterisco vermelho depois do rótulo, como em todo campo. Ex.: o aceite de termos.
- **Valor inicial:** desmarcado, a não ser que a opção marcada seja o caso comum e sem risco. Aceite de termos e consentimento nunca vêm marcados.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Desmarcado | Caixa com borda `--input`, fundo transparente | Sempre |
| Marcado | Fundo e borda `--primary`, check em `--primary-foreground` | A opção está escolhida |
| Indeterminado | Igual ao marcado, com traço no lugar do check | Grupo com parte das opções marcadas |
| Hover | Borda um tom mais escura (hoje não muda) | Ponteiro em cima |
| Foco | Borda `--ring` e anel de 3px a 50% | Navegando pelo teclado |
| Erro | Borda e anel na cor `destructive`, mensagem embaixo | Aceite obrigatório não marcado, grupo obrigatório vazio |
| Desabilitado | **Opacidade de 50%** (decisão 4: controles usam opacidade). Hoje o código usa as cores de campo (`--disabled-bg`, `--disabled-fill`). Ver "O que muda no código" | A opção não se aplica agora |
| Somente leitura | Mostra o estado e não muda ao clicar. Não existe no código | Tela de detalhe que reaproveita o formulário |

**Desabilitado sem explicação** só quando o motivo é óbvio na tela. Se a pessoa vai se perguntar, a ajuda do campo diz o motivo.

## Comportamento

- **Teclado:** Tab chega à caixa; Espaço marca e desmarca. Enter não marca: dentro de um formulário, ele envia o formulário.
- **Clicar no rótulo marca a caixa.** A área de clique é a linha toda, caixa mais rótulo, nunca só os 16px da caixa (da documentação antiga).
- **Grupo:** cada caixa é uma parada do Tab.
- **Efeito:** nenhum até o Salvar. Marcar um checkbox não grava, não filtra e não abre nada na tela. Mostrar ou esconder campos dependentes logo abaixo é permitido.

## Responsivo

- Área de toque de no mínimo 44px de altura no celular: a linha inteira (caixa e rótulo) é clicável e ganha essa altura.
- O grupo continua vertical. Rótulo longo quebra em mais linhas, alinhado à direita da caixa, nunca embaixo dela.

## Acessibilidade

- **Rótulo ligado à caixa**, sempre (`FieldLabel` com o mesmo `id` do `Checkbox`).
- **Checkbox sem rótulo visível** (linha de tabela): nome acessível obrigatório que identifica o registro ("Selecionar chamado 4521"), não só "Selecionar".
- **Grupo:** `FieldSet` com `FieldLegend`. O leitor de tela lê o título do grupo antes de cada opção.
- **Indeterminado** é anunciado como "misto" pelo leitor de tela.
- O asterisco é escondido do leitor de tela; quem informa o obrigatório é o `aria-required`.
- O erro é anunciado assim que aparece.
- Foco sempre visível.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Checkbox "Enviar cópia ao solicitante", que vale ao salvar | Checkbox que liga a notificação na hora, sem salvar (é Switch) |
| "Selecionar todos" com traço quando só parte está marcada | Traço como terceira resposta ("Não sei") |
| Grupo vertical com título no `FieldLegend` | Opções lado a lado sem título de grupo |
| Rótulo clicável junto com a caixa | Área de clique só na caixa de 16px |
| Aceite de termos desmarcado e obrigatório | Aceite que já vem marcado |
| Multi-select para escolher entre 20 grupos solucionadores | 20 checkboxes empilhados |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: caixa de 16px, raio de 4px, borda de 1px (`--input`), check e traço de 14px. Linha montada com `Field` horizontal: 8px entre a caixa e o rótulo; rótulo de 14px peso 500; ajuda de 14px; 4px entre rótulo e ajuda (`FieldContent`); 16px entre linhas no `FieldGroup` e no `FieldSet`.

## O que muda no código

- **Desabilitado (decisão 4):** o Checkbox usa as cores de campo (`--disabled-bg`, `--disabled-border`, `--disabled-fill`). A decisão diz opacidade de 50% para controles. Trocar para `data-disabled:opacity-50`, mantendo as cores da caixa.
- **Rótulo do desabilitado:** o `Label` usa `peer-disabled:opacity-50`, que não vale: o `Checkbox` do Base UI é um `<span>`, que não tem `:disabled` (o mesmo defeito já corrigido na caixa). O rótulo fica com a cor normal ao lado da caixa desabilitada. Trocar por `peer-data-disabled:`.
- **Hover:** não há estilo de hover. A documentação antiga lista o estado.
- **Somente leitura:** não existe. O Base UI tem `readOnly` no `Checkbox.Root`; falta o estilo.
- **Grupo:** o @cit não embrulha o `CheckboxGroup` do Base UI, que já faz o "Selecionar todos" com o indeterminado (`parent`). Hoje cada tela calcula o estado na mão (a vitrine faz isso em `notification-settings.tsx`).
- **Obrigatório no grupo:** o `FieldLegend` não mostra o asterisco nem liga `aria-required`; só o `FieldLabel` faz isso.
- **Erro na linha horizontal:** o `Field` põe o `FieldError` dentro da mesma linha (`flex-row`), à direita do rótulo, e não embaixo. O texto de erro usa `text-destructive`; passa a `text-destructive-ink` (decisão 6).
- **Área de toque de 44px no celular:** nada no código garante; depende de quem monta.
- **Documentação antiga:** diz "Hover" como estado existente e não cita grupo, somente leitura nem a regra do indeterminado. Esta ficha passa a ser a regra.
