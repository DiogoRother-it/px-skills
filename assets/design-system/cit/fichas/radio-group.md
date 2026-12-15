# Radio Group

**Para que serve:** escolher uma única opção entre poucas, todas à vista ao mesmo tempo.
**Status:** `stable` (0.2.0) · **Código:** `registry/cit/ui/radio-group.tsx` (`RadioGroup` e `RadioGroupItem`) e `registry/cit/ui/field.tsx` (rótulo, ajuda, erro e grupo)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa escolhe **uma** opção | A pessoa escolhe várias → **Checkbox** ou **Multi-select** (Guia 1) |
| São **até 5** opções e há espaço para mostrar todas | São de 6 a 7 opções, ou falta espaço → **Select** (Guia 1) |
| Ver todas as opções juntas ajuda a decidir (comparar, ler a descrição de cada uma) | São 8 opções ou mais, ou vêm do servidor → **Combobox** (Guia 1) |
| É o valor de um campo de formulário, que vale ao salvar | É ligar ou desligar uma coisa só → **Checkbox** (vale ao salvar) ou **Switch** (efeito imediato) (Guia 2) |
| Duas ou três opções que caberiam num Select ("Sim" e "Não") | É alternar como o conteúdo aparece (lista ou grade) → **Toggle Group** (Guia 2) |
| | É trocar de conteúdo na mesma página → **Tabs** (Guia 2) |
| | É escolher a ordem dentro de um menu de exibição → `DropdownMenuRadioGroup` (ficha do Dropdown Menu) |

**Parecidos:** Guias 1 (escolher valores) e 2 (ligar e escolher).

## Qual usar (Guia 1)

| Situação | Use |
|---|---|
| Uma opção entre até 5, e há espaço para mostrar todas | **Radio** |
| Uma opção de uma lista de até 7 | Select |
| Uma opção de uma lista de 8 ou mais, ou vinda do servidor | Combobox |
| Várias opções de uma lista | Multi-select |

Não use Select para 2 ou 3 opções que cabem na tela: use Radio.

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Grupo | `RadioGroup` | Sim. Guarda o valor escolhido |
| Título do grupo | `FieldLegend variant="label"`, dentro de um `FieldSet` | Sim, sempre visível |
| Opção | `RadioGroupItem` com `value` | Sim, de 2 a 5 |
| Rótulo da opção | `FieldLabel`, à direita da bolinha, numa linha `Field orientation="horizontal"` | Sim |
| Ajuda da opção | `FieldDescription` dentro de `FieldContent` | Não. Quando a diferença entre as opções precisa de explicação |
| Ajuda do grupo | `FieldDescription` embaixo do título | Não |
| Erro | Embaixo do grupo | Só com erro |

## Variantes

O Radio não tem variante visual nem tamanho no código. O que muda é a orientação e o valor inicial.

### Orientação

| Orientação | Como montar | Quando usar |
|---|---|---|
| Vertical | Padrão do `RadioGroup` (grade de uma coluna, 8px entre opções) | O caso comum. Sempre que alguma opção tem ajuda ou o rótulo passa de duas ou três palavras |
| Horizontal | `className` no `RadioGroup` para pôr as opções em linha (não há prop de orientação) | Só 2 ou 3 opções de uma ou duas palavras cada ("Sim" e "Não"; "Pessoa física" e "Pessoa jurídica") |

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

## Conteúdo

- **Título do grupo** como o rótulo de um campo: substantivo curto, sem dois-pontos ("Tipo de pessoa").
- **Rótulo de cada opção** curto, primeira letra maiúscula, sem ponto final. As opções têm a mesma forma entre si (todas substantivo, ou todas frase curta).
- **Opções que não se sobrepõem** e cobrem os casos. Se precisar de "Outro", ele vem por último e abre um Input logo abaixo.
- **Ordem com sentido:** a natural (Baixa, Média, Alta) ou a alfabética, como no Select.
- **Ajuda por opção** só quando a diferença não é óbvia pelo rótulo. Uma frase.
- **Obrigatório:** asterisco vermelho depois do título do grupo, como em todo campo.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Desmarcado | Círculo com borda `--input`, fundo transparente | Sempre |
| Marcado | Bolinha de 8px em `--primary` no centro do círculo | A opção escolhida |
| Hover | Borda um tom mais escura (hoje não muda) | Ponteiro em cima |
| Foco | Borda `--ring` e anel de 3px a 50%, na opção com foco | Navegando pelo teclado |
| Erro | Borda e anel na cor `destructive` em todas as opções, mensagem embaixo do grupo | Grupo obrigatório sem escolha |
| Desabilitado (grupo ou opção) | **Opacidade de 50%**, na bolinha e no rótulo (decisão 4: controles usam opacidade). Hoje o código não mostra nada. Ver "O que muda no código" | O grupo ou a opção não se aplica agora |
| Somente leitura | Mostra a escolha e não muda ao clicar. Não existe no código | Tela de detalhe que reaproveita o formulário |

**Opção desabilitada:** se a pessoa vai estranhar, explique na ajuda da opção ou do grupo.

## Comportamento

- **Teclado:** Tab entra no grupo pela opção marcada (ou pela primeira, se nenhuma está marcada) e sai do grupo no próximo Tab. As setas movem entre as opções e já marcam. Espaço marca a opção com foco.
- **Clicar no rótulo marca a opção.** A área de clique é a linha toda, bolinha mais rótulo e ajuda.
- **Efeito:** nenhum até o Salvar. Mostrar campos dependentes logo abaixo da opção escolhida é permitido.

## Responsivo

- No celular, o grupo é vertical.
- Área de toque de no mínimo 44px de altura no celular: a linha inteira de cada opção é clicável e ganha essa altura.
- Rótulo longo quebra em mais linhas, alinhado à direita da bolinha.

## Acessibilidade

- **Título do grupo** no `FieldSet` com `FieldLegend`. O leitor de tela lê o título e "1 de 3" antes de cada opção.
- **Cada opção com rótulo ligado** (`FieldLabel` com o mesmo `id` do `RadioGroupItem`).
- O asterisco é escondido do leitor de tela; o obrigatório vai no grupo com `aria-required`.
- O erro é ligado ao grupo e anunciado assim que aparece.
- Foco sempre visível.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Radio "Sim" e "Não", em linha | Select com duas opções |
| Até 5 opções, verticais, com título no `FieldLegend` | 9 opções de Radio empilhadas (use Combobox) |
| "Não se aplica" como opção, num campo opcional | Campo opcional sem como desfazer a escolha |
| Grupo obrigatório sem opção marcada, com asterisco | Pré-marcar a opção que a empresa prefere, num campo que pede escolha consciente |
| Radio para o valor de um campo do formulário | Radio para alternar lista e grade (use Toggle Group) |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: círculo de 16px, borda de 1px (`--input`), bolinha de 8px em `--primary`, 8px entre as opções do `RadioGroup`. Linha montada com `Field` horizontal: 8px entre a bolinha e o rótulo; rótulo de 14px peso 500; ajuda de 14px. Título com `FieldLegend variant="label"`: 14px peso 500, 4px abaixo.

## O que muda no código

- **O desabilitado não aparece.** As classes do `RadioGroupItem` usam `disabled:`, que casa a pseudo-classe `:disabled`. O `Radio.Root` do Base UI é um `<span>` (confirmado no `RadioRoot.d.ts`, Base UI 1.8.0), que nunca é `:disabled`. Mesmo defeito já corrigido no `checkbox.tsx`. Trocar por `data-disabled:` e, pela decisão 4, aplicar opacidade de 50%.
- **Rótulo do desabilitado:** o `Label` usa `peer-disabled:opacity-50`, que também não vale com o `<span>`. Trocar por `peer-data-disabled:`.
- **Erro no grupo:** o `FieldControl` põe o `aria-invalid` no filho único. Num `RadioGroup` ele cai no grupo, e as opções não ficam vermelhas (o estilo de erro está em `aria-invalid:` de cada `RadioGroupItem`).
- **Obrigatório no grupo:** o `FieldLegend` não mostra o asterisco nem liga `aria-required`.
- **Orientação:** não há prop `orientation`. O horizontal depende de `className`. Propor uma prop com quebra para vertical no celular.
- **Hover e somente leitura:** não existem. O Base UI tem `readOnly` no `RadioGroup`.
- **Área de toque de 44px no celular:** nada no código garante.
- **Documentação antiga:** diz "Limitar a 5–7 opções; mais do que isso → Select". O Guia 1 fixa até 5 para Radio; de 6 a 7 é Select. Ela também não cita orientação nem a regra do valor inicial além de "pré-selecionado ou nenhum, quando permitido".
