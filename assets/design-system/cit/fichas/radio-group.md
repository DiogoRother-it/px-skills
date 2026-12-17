# Radio Group

**Para que serve:** escolher uma única opção entre poucas, todas à vista ao mesmo tempo.
**Status:** `stable` (0.2.0) · **Implementação de referência:** React (@cit), no fim da ficha. Rótulo, ajuda, erro e grupo seguem a ficha do [Field](field.md)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa escolhe **uma** opção | A pessoa escolhe várias → **Checkbox** ou **Multi-select** (Guia 1) |
| São **até 5** opções e há espaço para mostrar todas | São de 6 a 7 opções, ou falta espaço → **Select** (Guia 1) |
| Ver todas as opções juntas ajuda a decidir (comparar, ler a descrição de cada uma) | São 8 opções ou mais, ou vêm do servidor → **Combobox** (Guia 1) |
| É o valor de um campo de formulário, que vale ao salvar | É ligar ou desligar uma coisa só → **Checkbox** (vale ao salvar) ou **Switch** (efeito imediato) (Guia 2) |
| Duas ou três opções que caberiam num Select ("Sim" e "Não") | É alternar como o conteúdo aparece (lista ou grade) → **Toggle Group** (Guia 2) |
| | É trocar de conteúdo na mesma página → **Tabs** (Guia 2) |
| | É escolher a ordem dentro de um menu de exibição → grupo de rádio do menu (ficha do Dropdown Menu) |

**Parecidos:** Guias 1 (escolher valores) e 2 (ligar e escolher).

## Qual usar (Guia 1)

| Situação | Use |
|---|---|
| Uma opção entre até 5, e há espaço para mostrar todas | **Radio** |
| Uma opção de uma lista de até 7 | Select |
| Uma opção de uma lista de 8 ou mais, ou vinda do servidor | Combobox |
| Várias opções de uma lista | Multi-select |

Não use Select para 2 ou 3 opções que cabem na tela: use Radio.

## Variantes

O Radio não tem variante visual nem tamanho. O que muda é a orientação e o valor inicial.

### Orientação

| Orientação | Como montar | Quando usar |
|---|---|---|
| Vertical | Padrão do grupo de rádio (uma coluna, 8px entre opções) | O caso comum. Sempre que alguma opção tem ajuda ou o rótulo passa de duas ou três palavras |
| Horizontal | Opções em linha, por ajuste de layout; ainda não há opção de orientação (ver "O que muda no código") | Só 2 ou 3 opções de uma ou duas palavras cada ("Sim" e "Não"; "Pessoa física" e "Pessoa jurídica") |

No celular, o horizontal vira vertical sempre que não couber numa linha.

### Valor inicial: com ou sem opção marcada

| Valor inicial | Quando usar |
|---|---|
| **Sem opção marcada** | A escolha precisa ser consciente e não há resposta segura por padrão ("Tipo de pessoa", "Motivo do cancelamento"). O campo é obrigatório, com asterisco no título |
| **Com uma opção marcada** | Existe um caso comum e sem risco ("Prioridade: Média"), ou o valor já foi salvo antes (edição) |

Regras que valem para os dois:
- **Depois de marcar, não dá para desmarcar.** Se o campo é opcional e a pessoa precisa poder voltar atrás, inclua uma opção explícita ("Não se aplica", "Nenhum"), por último.
- Nunca pré-marque uma opção que custa dinheiro, aceita termos ou tem efeito que a pessoa não escolheu.
- Na edição, a opção salva vem marcada.

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Grupo com título (`fieldset`) | Sim |
| 2 | Título do grupo (a legenda de pergunta do Field, `label`) | Sim, sempre visível |
| 3 | Ajuda do grupo, embaixo do título | Não |
| 4 | Grupo de rádio (`role="radiogroup"`), que guarda o valor escolhido | Sim |
| 5 | Opção: o círculo | Sim, de 2 a 5 |
| 6 | Bolinha de marcado, no centro do círculo | Só na opção marcada |
| 7 | Rótulo da opção, à direita do círculo, numa linha (Field em linha) | Sim |
| 8 | Ajuda da opção | Não. Quando a diferença entre as opções precisa de explicação |
| 9 | Erro, embaixo do grupo | Só com erro |

### Medidas

O Radio tem um tamanho só.

| Medida | Valor | Origem |
|---|---|---|
| Círculo | 16 × 16px | `size-4`, `rounded-full` |
| Borda | 1px | `border` |
| Bolinha de marcado | 8px | `size-2` |
| Sombra | `--sh-flat` (nenhuma no desabilitado) | `shadow-flat` |
| Área de toque abaixo de 768px | 44 × 44px, invisível, sem mudar o desenho | utilitário `touch-target` do tema |
| Espaço entre as opções | 8px | `gap-2` |
| Espaço entre círculo e rótulo | 8px | `gap-2` do Field em linha |
| Espaço abaixo do título | 4px | `mb-1` da legenda |
| Padding | não tem | |

### Cores por estado

| Estado | Fundo do círculo | Bolinha | Borda |
|---|---|---|---|
| Desmarcado | transparente (no escuro, `--input` a 30%) | | `--input` |
| Marcado | igual ao desmarcado | `--primary` | `--input` |
| Hover | não definido no código | não definido no código | não definido no código |
| Foco | igual ao estado | igual ao estado | não muda; contorno de 2px em `--ring`, afastado 2px |
| Erro (do grupo) | igual ao estado | igual ao estado | `--destructive`, em todas as opções |
| Desabilitado (grupo ou opção) | `--disabled-fill`, sem sombra | `--disabled-text` | `--disabled-fill` |
| Somente leitura | não definido no código | não definido no código | não definido no código |

Rótulo e ajuda seguem a ficha do Field (desabilitado: `--disabled-text`).

### Tipografia

- Título do grupo: `text-label` (14px, peso 500).
- Rótulo da opção: `text-label` (14px, peso 500).
- Ajuda: `text-body` (14px).

## Conteúdo

- **Título do grupo** como o rótulo de um campo: substantivo curto, sem dois-pontos ("Tipo de pessoa").
- **Rótulo de cada opção** curto, primeira letra maiúscula, sem ponto final. As opções têm a mesma forma entre si (todas substantivo, ou todas frase curta).
- **Opções que não se sobrepõem** e cobrem os casos. Se precisar de "Outro", ele vem por último e abre um Input logo abaixo.
- **Ordem com sentido:** a natural (Baixa, Média, Alta) ou a alfabética, como no Select.
- **Ajuda por opção** só quando a diferença não é óbvia pelo rótulo. Uma frase.
- **Obrigatório:** asterisco vermelho depois do título do grupo, como em todo campo. O obrigatório vai no grupo com título e também no grupo de rádio, que leva o `aria-required`.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Desmarcado | Círculo com borda `--input`, fundo transparente | Sempre |
| Marcado | Bolinha de 8px em `--primary` no centro do círculo | A opção escolhida |
| Hover | Borda um tom mais escura (hoje não muda) | Ponteiro em cima |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18), na opção com foco | Navegando pelo teclado |
| Erro | Borda `destructive` sólida em todas as opções, mensagem embaixo do grupo. Vale com o erro no grupo com título ou no Field em volta do grupo de rádio | Grupo obrigatório sem escolha |
| Desabilitado (grupo ou opção) | Bolinha em `--disabled-fill`, o ponto em `--disabled-text` e o rótulo em `--disabled-text`. Sem opacidade (decisão 18) | O grupo ou a opção não se aplica agora |
| Somente leitura | Mostra a escolha e não muda ao clicar. Não existe na implementação de referência | Tela de detalhe que reaproveita o formulário |

**Opção desabilitada:** se a pessoa vai estranhar, explique na ajuda da opção ou do grupo.

## Comportamento

- **Teclado:** Tab entra no grupo pela opção marcada (ou pela primeira, se nenhuma está marcada) e sai do grupo no próximo Tab. As setas movem entre as opções e já marcam. Espaço marca a opção com foco.
- **Clicar no rótulo marca a opção.** A área de clique é a linha toda, bolinha mais rótulo e ajuda.
- **Efeito:** nenhum até o Salvar. Mostrar campos dependentes logo abaixo da opção escolhida é permitido.

## Responsivo

- No celular, o grupo é vertical.
- Área de toque de no mínimo 44 × 44px no celular (decisão 18): abaixo de 768px, a bolinha de 16px tem uma área invisível de 44px em volta, sem mudar o desenho. O rótulo ligado também é clicável.
- Rótulo longo quebra em mais linhas, alinhado à direita da bolinha.

## Acessibilidade

- **Título do grupo** no `fieldset` com `legend`. O leitor de tela lê o título e "1 de 3" antes de cada opção.
- **Cada opção com rótulo ligado** (o `for` do rótulo com o mesmo `id` da opção).
- O asterisco é escondido do leitor de tela; o obrigatório vai no grupo com `aria-required`.
- O erro é ligado ao grupo e anunciado assim que aparece.
- Foco sempre visível.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Radio "Sim" e "Não", em linha | Select com duas opções |
| Até 5 opções, verticais, com título na legenda | 9 opções de Radio empilhadas (use Combobox) |
| "Não se aplica" como opção, num campo opcional | Campo opcional sem como desfazer a escolha |
| Grupo obrigatório sem opção marcada, com asterisco | Pré-marcar a opção que a empresa prefere, num campo que pede escolha consciente |
| Radio para o valor de um campo do formulário | Radio para alternar lista e grade (use Toggle Group) |

## Implementação React (@cit)

**Arquivos:** `registry/cit/ui/radio-group.tsx` (`RadioGroup` e `RadioGroupItem`, sobre o Base UI) e `registry/cit/ui/field.tsx` (rótulo, ajuda, erro e grupo).

| Contrato | No React |
|---|---|
| Grupo de rádio | `RadioGroup`, com `value`, `onValueChange`, `required`, `disabled` |
| Opção | `RadioGroupItem` com `value` e `disabled` |
| Título do grupo | `FieldLegend variant="label"`, dentro de um `FieldSet` |
| Rótulo da opção | `FieldLabel`, numa linha `Field orientation="horizontal"` |
| Ajuda da opção, ajuda do grupo | `FieldDescription` (a da opção dentro de `FieldContent`) |
| Erro e obrigatório | `error` e `required` no `FieldSet`; `required` também no `RadioGroup` |
| Horizontal | não há prop: hoje é um `className` no `RadioGroup` |

O que o React já faz sozinho:
- As opções ficam vermelhas quando o `RadioGroup` recebe `aria-invalid` (pelo `FieldControl`) ou quando o `FieldSet` em volta tem `error` (`data-invalid`).
- O `Root` do Base UI é um `<span>`: o desabilitado é `data-disabled`, e quem centraliza a bolinha é o `Root`.

```tsx
<FieldSet required error={erro}>
  <FieldLegend variant="label">Tipo de pessoa</FieldLegend>
  <RadioGroup required value={tipo} onValueChange={setTipo}>
    <Field orientation="horizontal">
      <RadioGroupItem id="pf" value="pf" />
      <FieldLabel htmlFor="pf">Pessoa física</FieldLabel>
    </Field>
    <Field orientation="horizontal">
      <RadioGroupItem id="pj" value="pj" />
      <FieldLabel htmlFor="pj">Pessoa jurídica</FieldLabel>
    </Field>
  </RadioGroup>
</FieldSet>
```

## O que muda no código

- **Orientação:** não há prop `orientation`. O horizontal depende de `className`. Propor uma prop com quebra para vertical no celular. *Decidido em 17/12/2026: opção horizontal, que vira vertical abaixo de 768px.*
- **Hover e somente leitura:** não existem. O Base UI tem `readOnly` no `RadioGroup`. *Decidido em 17/12/2026: iguais ao Checkbox: borda em `--primary` no hover; no somente leitura, fundo `--muted`, sem hover, marcado em `--muted-foreground`.*
- **Documentação antiga:** não cita orientação nem a regra do valor inicial além de "pré-selecionado ou nenhum, quando permitido". Esta ficha passa a ser a regra.
