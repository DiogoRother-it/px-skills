# Checkbox

**Para que serve:** marcar uma ou várias opções independentes, que só valem quando a pessoa salva ou envia.
**Status:** `stable` (0.2.0) · **Implementação de referência:** React (@cit), no fim da ficha. Rótulo, ajuda, erro e grupo seguem a ficha do [Field](field.md)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Marcar uma opção que vale ao salvar o formulário ("Enviar cópia ao solicitante") | O efeito é imediato, sem salvar → **Switch** (Guia 2) |
| Marcar várias opções independentes de uma lista curta, todas à vista | A pessoa escolhe só uma entre várias → **Radio** (Guia 1 e 2) |
| Confirmar um aceite antes de enviar ("Li e aceito os termos") | A lista tem mais de 7 opções ou vem do servidor → **Multi-select** (Guia 1) |
| Selecionar linhas de uma tabela para uma ação em lote | É ligar um formato ou filtro numa barra de ferramentas → **Toggle** (Guia 2) |
| | É alternar como o conteúdo aparece → **Toggle Group** (Guia 2) |
| | É uma opção de exibição dentro de um menu → item com checkbox do menu (ficha do Dropdown Menu) |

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

## Variantes

O Checkbox não tem variante visual nem tamanho. O que muda é como ele é montado.

| Forma | Como montar | Quando usar |
|---|---|---|
| Sozinho | Um Field em linha (`horizontal`) com a caixa e o rótulo | Uma opção de sim ou não que vale ao salvar, ou um aceite |
| Grupo | Vários Field em linha dentro de um grupo com título (`fieldset`), com o título do grupo na legenda | Várias opções independentes do mesmo assunto ("Notificar por": E-mail, SMS, Portal) |
| Grupo com "Selecionar todos" | O primeiro item do grupo marca e desmarca todos, com o estado indeterminado | Grupo de 4 opções ou mais em que a pessoa costuma querer todas |
| Em tabela | Na primeira coluna, e no cabeçalho o que marca todos | Seleção de linhas para ação em lote. Regras na ficha da Table |

### Estado indeterminado

- É o traço no lugar do check (indeterminado, `aria-checked="mixed"`). Significa **"alguns marcados"**.
- Só existe no checkbox que controla um grupo: o "Selecionar todos" ou o do cabeçalho da tabela. Nunca é um terceiro valor de uma opção comum ("Não sei", "Talvez").
- Clicar no indeterminado marca todos. Clicar de novo desmarca todos.
- Quem monta calcula o estado: todos marcados, check; nenhum, vazio; parte, traço. Nas tabelas, a Table já faz isso.

### Grupo de checkboxes

- **Até 5 opções**, todas à vista, uma embaixo da outra. Mais que isso, ou opções vindas do servidor: **Multi-select** (Guia 1).
- **Título do grupo** na legenda, como o rótulo de um campo: substantivo curto, sem dois-pontos ("Canais de aviso").
- **Vertical, sempre.** Opções lado a lado se confundem com os rótulos vizinhos e quebram mal no celular.
- **Obrigatório** ("marque ao menos um"): asterisco depois do título do grupo, e o erro embaixo do grupo, não em cada opção. O obrigatório e o erro são do grupo com título.
- Ordem com sentido: a natural ou a alfabética, como no Select.

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Caixa | Sim |
| 2 | Marcador: check (marcado) ou traço (indeterminado) | Só marcado ou indeterminado |
| 3 | Rótulo, à direita da caixa | Sim, sempre visível |
| 4 | Ajuda, embaixo do rótulo | Não |
| 5 | Linha: junta caixa, rótulo e ajuda (Field em linha) | Sim |
| 6 | Grupo com título (`fieldset` com a legenda de pergunta, `label`) | Só no grupo de checkboxes |
| 7 | Erro, embaixo da linha ou do grupo | Só com erro |

### Medidas

O Checkbox tem um tamanho só.

| Medida | Valor | Origem |
|---|---|---|
| Caixa | 16 × 16px | `size-4` |
| Raio | 4px | `rounded-sm` (`--radius` menos 4px) |
| Borda | 1px | `border` |
| Check e traço | 14px | `size-3.5` |
| Sombra | `--sh-flat` (nenhuma no desabilitado) | `shadow-flat` |
| Área de toque abaixo de 768px | 44 × 44px, invisível, sem mudar o desenho | utilitário `touch-target` do tema |
| Espaço entre caixa e rótulo | 8px | `gap-2` do Field em linha |
| Espaço entre rótulo e ajuda | 4px | `gap-1` |
| Espaço entre linhas do grupo | 16px | `gap-4` |
| Padding | não tem | |

### Cores por estado

| Estado | Fundo da caixa | Marcador | Borda |
|---|---|---|---|
| Desmarcado | transparente (no escuro, `--input` a 30%) | | `--input` |
| Marcado | `--primary` | `--primary-foreground` | `--primary` |
| Indeterminado | `--primary` | `--primary-foreground` | `--primary` |
| Hover (fora do desabilitado e do somente leitura) | igual ao estado | igual ao estado | `--primary` |
| Foco | igual ao estado | igual ao estado | não muda; contorno de 2px em `--ring`, afastado 2px |
| Erro | igual ao estado | igual ao estado | `--destructive` |
| Desabilitado, marcado ou não | `--disabled-fill`, sem sombra | `--disabled-text` | `--disabled-fill` |
| Somente leitura, marcado ou não | `--muted`, sem sombra e sem hover | `--muted-foreground` | `--input` |

Rótulo e ajuda seguem a ficha do Field (desabilitado: `--disabled-text`).

### Tipografia

- Rótulo: `text-label` (14px, peso 500).
- Ajuda: `text-body` (14px).
- Legenda do grupo: `text-label` (a legenda de pergunta do Field).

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
| Hover | Borda em `--primary` (decidido em 17/12/2026) | Ponteiro em cima |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Erro | Borda `destructive` sólida, mensagem embaixo | Aceite obrigatório não marcado, grupo obrigatório vazio |
| Desabilitado | Caixa em `--disabled-fill`, marcada ou não, e o marcador em `--disabled-text`; rótulo em `--disabled-text`. Sem opacidade (decisão 18) | A opção não se aplica agora |
| Somente leitura | Caixa em `--muted`, sem hover; o marcador em `--muted-foreground`. Mostra o estado e não muda ao clicar | Tela de detalhe que reaproveita o formulário |

**Desabilitado sem explicação** só quando o motivo é óbvio na tela. Se a pessoa vai se perguntar, a ajuda do campo diz o motivo.

## Comportamento

- **Teclado:** Tab chega à caixa; Espaço marca e desmarca. Enter não marca: dentro de um formulário, ele envia o formulário.
- **Clicar no rótulo marca a caixa.** A área de clique é a linha toda, caixa mais rótulo, nunca só os 16px da caixa (da documentação antiga).
- **Grupo:** cada caixa é uma parada do Tab.
- **Efeito:** nenhum até o Salvar. Marcar um checkbox não grava, não filtra e não abre nada na tela. Mostrar ou esconder campos dependentes logo abaixo é permitido.

## Responsivo

- Área de toque de no mínimo 44 × 44px no celular (decisão 18): abaixo de 768px, a caixa de 16px tem uma área invisível de 44px em volta, sem mudar o desenho. O rótulo ligado também é clicável. Entre dois Checkbox lado a lado, deixe pelo menos 28px, para as áreas não se cruzarem.
- O grupo continua vertical. Rótulo longo quebra em mais linhas, alinhado à direita da caixa, nunca embaixo dela.

## Acessibilidade

- **Rótulo ligado à caixa**, sempre (o `for` do rótulo com o mesmo `id` da caixa).
- **Ajuda e erro ligados à caixa**, também no Field em linha: o leitor de tela lê a ajuda (ou o erro) junto com a caixa (corrigido em 21/12/2026).
- **Checkbox sem rótulo visível** (linha de tabela): nome acessível obrigatório que identifica o registro ("Selecionar chamado 4521"), não só "Selecionar".
- **Grupo:** `fieldset` com `legend`. O leitor de tela lê o título do grupo antes de cada opção.
- **Indeterminado** é anunciado como "misto" pelo leitor de tela.
- O asterisco é escondido do leitor de tela; quem informa o obrigatório é o `aria-required`.
- O erro é anunciado assim que aparece.
- Foco sempre visível.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Checkbox "Enviar cópia ao solicitante", que vale ao salvar | Checkbox que liga a notificação na hora, sem salvar (é Switch) |
| "Selecionar todos" com traço quando só parte está marcada | Traço como terceira resposta ("Não sei") |
| Grupo vertical com título na legenda | Opções lado a lado sem título de grupo |
| Rótulo clicável junto com a caixa | Área de clique só na caixa de 16px |
| Aceite de termos desmarcado e obrigatório | Aceite que já vem marcado |
| Multi-select para escolher entre 20 grupos solucionadores | 20 checkboxes empilhados |

## Implementação React (@cit)

**Arquivos:** `registry/cit/ui/checkbox.tsx` (caixa, sobre o `Checkbox` do Base UI) e `registry/cit/ui/field.tsx` (rótulo, ajuda, erro e grupo).

| Contrato | No React |
|---|---|
| Caixa | `Checkbox`, com `checked`, `onCheckedChange`, `indeterminate`, `disabled`, `readOnly` |
| Grupo com "Selecionar todos" | `CheckboxGroup` (sobre o do Base UI) com `value`, `onValueChange` e `allValues`; o `Checkbox` com `parent` vira o "Selecionar todos" e fica indeterminado sozinho; cada opção é um `Checkbox` com `value` |
| Rótulo | `FieldLabel`, com o mesmo `id` do `Checkbox` |
| Ajuda | `FieldDescription`, dentro de `FieldContent` |
| Linha | `Field orientation="horizontal"` com `FieldControl` em volta do `Checkbox` e `FieldContent` |
| Grupo | `FieldSet` com `FieldLegend variant="label"`; `required` e `error` no `FieldSet` |
| Erro de uma caixa | prop `error` do `Field` |
| Estado do "Selecionar todos" na tabela | `useRowSelection` da Table |

O que o React já faz sozinho:
- O `Root` do Base UI é um `<span role="checkbox">`: por isso o `inline-flex` (sem ele, o tamanho não vale) e os estados por `data-checked`, `data-indeterminate` e `data-disabled`, e não por `:disabled`.
- O traço troca o check pelo `group-data-indeterminate`.

```tsx
<Field orientation="horizontal">
  <FieldControl>
    <Checkbox checked={copia} onCheckedChange={setCopia} />
  </FieldControl>
  <FieldContent>
    <FieldLabel>Enviar cópia ao solicitante</FieldLabel>
    <FieldDescription>Ele recebe o e-mail de cada atualização.</FieldDescription>
  </FieldContent>
</Field>
```

O `FieldControl` dá ao `Checkbox` o id do Field (o `FieldLabel` aponta para ele sozinho) e liga a ajuda e o erro pelo `aria-describedby` (exemplo corrigido em 21/12/2026: o anterior deixava a ajuda fora da descrição). Sem `FieldControl`, com o `id` próprio, o `Field` em linha também liga a ajuda e o erro ao controle.

## O que muda no código

Nada pendente.
