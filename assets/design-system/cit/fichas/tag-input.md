# Tag input

**Para que serve:** receber vários valores que a pessoa digita, cada um num chip removível dentro do campo: e-mails, etiquetas, códigos.
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa digita vários valores livres: e-mails em cópia de um chamado, etiquetas do chamado, palavras-chave de um artigo | Os valores saem de uma lista fixa ou do servidor (grupos, agentes, categorias) → **Multi-select** (Guia 1) |
| Cada valor é curto e tem sentido sozinho | O valor é um só → **Input** (Guia 1) |
| Os valores podem chegar colados de outro lugar, numa lista separada por vírgula | O texto é corrido, com várias linhas → **Textarea** (Guia 6) |
| | Escolher uma opção de uma lista → **Select** ou **Combobox** (Guia 1) |

**Parecidos:** Guia 1 (escolher valores).

## Qual usar (Guia 1)

| Situação | Use |
|---|---|
| Uma opção entre até 5, e há espaço para mostrar todas | Radio |
| Uma opção de uma lista de até 7 | Select |
| Uma opção de uma lista de 8 ou mais, ou vinda do servidor | Combobox |
| Várias opções de uma lista | Multi-select |
| Vários valores que a pessoa digita (e-mails, etiquetas) | **Tag input** |
| Um valor livre, sem lista | Input |

**Digita ou escolhe?** Se o valor existe numa lista que o sistema conhece (os agentes do grupo), é Multi-select, mesmo que a pessoa vá digitar para buscar. Tag input é para valor que só a pessoa sabe (o e-mail de alguém de fora). O Tag input não sugere valores enquanto a pessoa digita: valor que vem de uma lista conhecida (etiquetas já usadas) é Multi-select (decidido em 17/12/2026).

## Variantes

O Tag input não tem variante visual. O que muda é o tipo do valor.

| Forma | Identificador | Quando usar |
|---|---|---|
| Texto livre | padrão | Etiquetas, palavras-chave, códigos |
| E-mail | `type="email"`, com validação de e-mail e o espaço também como separador | Destinatários. O espaço também separa |
| Com placeholder diferente depois do primeiro | placeholder de "mais um" | "Adicionar outro e-mail" quando já há chips |

## Tamanhos

| Tamanho | Altura mínima | Identificador | Quando usar |
|---|---|---|---|
| Pequeno | 32 | `sm` | Filtros acima de tabela e barras de ferramentas, ao lado de campos e botões `sm`. Uso denso no computador (decisão 18) |
| Médio | 40 | `default` | Formulários. A mesma do Input |

Nos dois, a caixa cresce em linhas conforme os chips. No `sm`, a caixa tem 1px de respiro em cima e embaixo (o chip mede 24px) e o campo de digitação mede 22px, para fechar em 32 com uma linha. **Altura máxima:** a caixa cresce até 3 linhas de chips; daí em diante, a altura para e os chips rolam por dentro da caixa (decidido em 17/12/2026).

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Rótulo (do Field) | Sim, sempre visível |
| 2 | Caixa, com a aparência do Input | Sim |
| 3 | Chips (Badge `secondary` com X), dentro da caixa, antes do cursor, numa lista com nome | Só com valores |
| 4 | Campo de digitação, dentro da caixa, depois dos chips | Sim |
| 5 | Dica, embaixo da caixa | Sim por padrão ("Enter ou vírgula para adicionar mais de um."). Vazia, some. Com erro, sai, e o erro fica no lugar dela. No desabilitado, não aparece (corrigido em 21/12/2026). Dentro de um Field sem ajuda, a dica vira a ajuda do Field (14px); com ajuda do Field, a dica não aparece (decidido em 21/12/2026) |
| 6 | Aviso, embaixo da caixa | Só quando a tela mudou algo no campo sozinha |
| 7 | Erro, embaixo da caixa | Só quando um valor não passou na validação. Dentro de um Field, é o erro do Field (14px), um só |

**Os chips ficam dentro da caixa**, como nos campos de destinatário de e-mail. Com os chips embaixo de um campo vazio, o valor que já veio preenchido parecia não estar lá (medido no piloto do ITSM).

### Medidas por tamanho

| Medida | `default` | `sm` | Origem |
|---|---|---|---|
| Altura mínima da caixa | 40px, crescendo em linhas | 32px, crescendo em linhas | `--control-h-md`, `--control-h-sm` |
| Altura máxima da caixa | 3 linhas de chips: 116px (132px abaixo de 768px); depois, rola por dentro (decidido em 21/12/2026) | 3 linhas de chips: 92px (108px abaixo de 768px); depois, rola (decidido em 21/12/2026) | `max-h` calculado de 3 chips e 2 espaços, `overflow-y-auto` |
| Padding da caixa | 8px nas laterais, 4px em cima e embaixo | 8px nas laterais, 1px em cima e embaixo | `px-2 py-1`, `py-px` |
| Espaço entre chips e campo | 8px (16px abaixo de 768px) | igual | `gap-2`, `max-md:gap-4` |
| Raio da caixa | 8px | 8px | `rounded-md` = `--radius` |
| Borda | 1px | 1px | `border` |
| Sombra | `--sh-flat` | igual | `shadow-flat` |
| Campo de digitação | 30px de altura (com os 4px de respiro e a borda, a caixa fecha em 40px), no mínimo 160px de largura, 4px nas laterais | 22px de altura, igual no resto | `h-7.5`, `h-[1.375rem]`, `min-w-40`, `px-1` |
| Chip | 24px de altura; 8px à esquerda e 4px à direita, ao lado do X; cantos redondos, X de 14px (é o Badge removível) | igual | Badge: `ps-2 pe-1`, `rounded-full`, `size-3.5` |
| Fonte do texto digitado | 16px abaixo de 768px, 14px a partir de 768px | igual | `text-base`, `md:text-sm` |
| Dica, aviso e erro fora de um Field | 12px, 8px abaixo da caixa e entre si | igual | `text-xs`, `gap-2` |
| Dica e contador dentro de um Field | a dica vira a ajuda do Field (14px, 8px abaixo da caixa); o contador (12px) fica na linha da ajuda ou do erro, à direita, a 8px deles (decidido em 21/12/2026) | igual | `text-body`, `text-xs`, o `gap-2` do Field |

### Cores por estado

| Estado | Fundo | Texto | Borda |
|---|---|---|---|
| Padrão | `--background` (no escuro, `--input` a 30%) | herda (`--foreground`); placeholder em `--muted-foreground` | `--input` |
| Hover | igual ao padrão: o código não muda nada no hover (decidido em 21/12/2026) | igual ao padrão | igual ao padrão |
| Foco | igual ao padrão | igual ao padrão | não muda; contorno de 2px em `--ring`, afastado 2px, na caixa toda |
| Chip marcado | igual ao chip | igual ao chip | contorno de 2px em `--ring`, afastado 2px, no chip |
| Erro | igual ao padrão | erro em `--destructive-ink` | `--destructive` |
| Desabilitado | `--disabled-bg`, sem sombra | `--disabled-text` (também a dica) | `--disabled-border` |
| Somente leitura | nenhum | `--foreground`, os valores separados por vírgula; vazio ("Não informado") em `--muted-foreground` | nenhuma (decidido em 20/12/2026) |
| Chip | `--secondary` (desabilitado, `--disabled-fill`) | `--secondary-foreground` (desabilitado, `--disabled-text`) | |
| Dica | | `--muted-foreground` | |
| Aviso | | `--foreground` | |

Fora da marca `centralit`, os tokens de desabilitado e o `--destructive-ink` caem em `--border`, `--muted`, `--muted-foreground` e `--destructive`.

### Tipografia

- Texto digitado: `text-body-lg` (16px) abaixo de 768px e `text-body` (14px) a partir de 768px.
- Chip: `text-caption` (12px, peso 500).
- Dica e aviso: `text-body-sm` (12px); dentro de um Field, a dica é a ajuda dele, em `text-body` (14px) (decidido em 21/12/2026). Erro: dentro de um Field, o do Field (`text-label`, 14px); fora, `text-body-sm` (12px).
- Rótulo: ver a ficha do Field.

## Conteúdo

- **Rótulo sempre visível**, acima do campo, no plural: "E-mails em cópia", "Etiquetas". Sem dois-pontos.
- **Placeholder** com um exemplo do formato ("nome@empresa.com.br") ou vazio. Não tem padrão: depende do que se digita.
- **Dica fixa** ensina o gesto: "Enter ou vírgula para adicionar mais de um." (padrão). Troque se o espaço também separa: "Enter, vírgula ou espaço para adicionar mais de um."
- **Erro específico**: "E-mail inválido. Confira o endereço que ficou no campo.", e não o padrão "Valor inválido."
- **Chip** mostra o valor como foi digitado. Valor longo é cortado com reticências dentro do chip.
- **Limite de quantidade** de chips e de tamanho de cada valor: quem define é o produto. O componente aceita o limite e mostra o contador (decidido em 17/12/2026).
- **Obrigatório:** asterisco vermelho depois do rótulo, como em todo campo. Obrigatório quer dizer pelo menos um chip.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Vazio | Borda `--input`, fundo `--background`, placeholder | Sem valores |
| Com valores | Chips dentro da caixa, cursor depois do último | Um ou mais valores |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px; a borda não muda (decisão 18), na caixa toda | Cursor no campo de digitação |
| Chip marcado | O contorno de foco (2px `--ring`, afastado 2px) no último chip | Primeiro Backspace com o campo vazio |
| Erro | Borda `destructive`, também com o foco; o valor recusado fica no campo e a mensagem em `--destructive-ink` aparece embaixo, no lugar da dica | Um valor não passou na validação |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`, sem sombra; chips em `--disabled-fill` com texto `--disabled-text`, sem X; sem a dica, porque nada se adiciona (corrigido em 21/12/2026). Sem opacidade (decisão 18) | O campo não se aplica agora |
| Somente leitura | Sem caixa: os valores gravados em texto comum, separados por vírgula ("ana@empresa.com.br, joao@empresa.com.br"), 14px em `--foreground`, 4px abaixo do rótulo, sem chips e sem X. Vazio: "Não informado" em `--muted-foreground`. Cursor comum; o texto continua selecionável e copiável, e o campo segue na ordem do Tab, com o foco em volta do texto (decidido em 20/12/2026; medidas na ficha do Input) | Os e-mails em cópia de um chamado fechado |

## Validação

- **Um erro só, no lugar da dica.** Dentro de um Field, o erro do valor recusado é o erro do Field: aparece uma vez, no lugar da ajuda e da dica. Nunca dois erros nem ajuda e erro empilhados (ficha do Field).
- **O valor recusado fica no campo**, com o erro embaixo. Apagar o que a pessoa digitou esconderia justamente o erro.
- **O erro aparece ao confirmar o valor** (Enter, vírgula, ponto e vírgula ou sair do campo). É a regra da decisão 14: erro ao sair do campo.
- **Valor repetido é ignorado** sem diferenciar maiúsculas, e o campo limpa. Nada se perde, porque o valor já está lá. O campo avisa embaixo, no lugar da dica: "Já está na lista" (decidido em 17/12/2026).
- Ao enviar, o obrigatório sem nenhum chip vira erro do Field, como em todo campo.

## Comportamento

- **Virar chip:** Enter, vírgula, ponto e vírgula ou sair do campo. Enter não envia o formulário.
- **Colar uma lista** separada por vírgula ou ponto e vírgula (ou espaço, no e-mail) adiciona todos de uma vez. Os inválidos ficam no campo, com o erro.
- **Remover:** o X do chip remove e devolve o foco ao campo. A remoção é anunciada ("suporte@empresa.com removido").
- **Backspace com o campo vazio, em dois toques:** o primeiro marca o último chip e anuncia; o segundo remove. Qualquer outra tecla desmarca. Remover de uma vez apagaria sem aviso quem só queria corrigir o que digitava.
- **Teclado:** Tab entra no campo de digitação e passa pelos X dos chips. As setas não andam entre os chips; o foco nunca fica preso.
- **Clicar na caixa**, fora dos chips, leva o cursor ao campo.
- **Aviso da tela:** quando a tela muda o campo sozinha ("O solicitante foi incluído em cópia"), o aviso aparece embaixo e é anunciado.

## Responsivo

- No celular, o texto sobe para 16px, para o navegador não dar zoom ao tocar. A partir de 768px, volta a 14px.
- Abaixo de 768px, o X do chip (14px) tem área de toque de 44px, que vem do próprio Badge (decisão 18), e o espaço entre chips vai a 16px, para o toque num chip não remover o vizinho.
- Os chips quebram em linhas; o campo de digitação vai para a linha de baixo quando não cabe (mínimo de 160px).
- Com `type="email"` ou o `inputmode` certo, o celular abre o teclado certo.

## Acessibilidade

- **Rótulo ligado ao campo de digitação** pelo id: dentro de um Field, o id do Field; fora, o que quem monta passa, ou um gerado pelo componente (corrigido em 21/12/2026).
- **A lista de chips tem o nome do rótulo** (decidido em 18/12/2026): dentro de um Field, ela se liga ao rótulo do campo, e o leitor de tela ouve "{rótulo}, lista" ("E-mails em cópia, lista"). Só fora de um Field, sem rótulo, a lista fica com o nome padrão "Valores", que deve ser trocado pelo nome do campo.
- **Cada X tem nome** com o valor: "Remover suporte@empresa.com".
- **Remoção, marcação e aviso são anunciados** sem interromper a pessoa.
- **O erro é anunciado** assim que aparece, e a dica e o erro estão ligados ao campo (`aria-describedby`).
- **O asterisco é escondido do leitor de tela**; quem informa o obrigatório é o `aria-required`.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Tag input para os e-mails em cópia do chamado | Input com e-mails separados por vírgula |
| Multi-select para os agentes do grupo | Tag input para valores que o sistema já conhece |
| "E-mail inválido. Confira o endereço que ficou no campo." | "Valor inválido." |
| Valor recusado continua no campo para a pessoa corrigir | Apagar o que a pessoa digitou quando não valida |
| Tag input dentro de um Field, com a lista nomeada pelo rótulo | Tag input fora de um Field com o nome padrão "Valores" |

## Implementação React (@cit)

**Arquivos:** `registry/cit/ui/tag-input.tsx` (campo) e `registry/cit/ui/badge.tsx` (chip).

| Contrato | No React |
|---|---|
| Valor | `value: string[]`, `onChange` |
| Rótulo | `id`, ligado ao `FieldLabel`. Opcional (corrigido em 21/12/2026): dentro de um `FieldControl`, vem do `Field`; sem nenhum, o componente gera um com `useId`. Um `id` explícito continua valendo |
| Tamanho | `size="sm"` ou `size="default"` (padrão) |
| Tipo e teclado | `type` (padrão `"text"`), `inputMode` |
| Validação | `validate(tag)` |
| Separadores | `separators` (no e-mail, `/[\s,;]+/`) |
| Placeholder | `placeholder` e `addMorePlaceholder`, sem padrão |
| Aviso da tela | `notice` |
| Nome da lista | `aria-labelledby` para o rótulo do Field: o `<id>-label` do `FieldLabel` ou, com `htmlFor` próprio, o `<label for={id}>` que tenha id. Sem rótulo, `aria-label` com `labels.list` |
| Textos | `labels`: `list` ("Valores", só sem rótulo do Field), `remove(tag)` ("Remover tag"), `removed(tag)`, `marked(tag)`, `invalid` ("Valor inválido."), `hint` ("Enter ou vírgula para adicionar mais de um."), `duplicate` ("Já está na lista"), `count(atual, max)` ("2/5"), `empty` ("Não informado"), `readOnlySeparator` (", "). Padrões em `DEFAULT_TAG_INPUT_LABELS` |
| Obrigatório | `aria-required` |
| Field | `aria-invalid` (pinta a borda de erro) e `aria-describedby` (somado à dica), que o `FieldControl` injeta. O erro do valor recusado vai ao `Field` por `useFieldControlError` (de `field.tsx`), que o mostra como `FieldError`; o `error` do consumidor vence. A dica vai ao `Field` por `useFieldControlHint`: sem `FieldDescription`, o Field a mostra como ajuda, em 14px, ligada ao campo; com `FieldDescription`, ela não aparece. O contador fica com `data-field-aside` e vai para a linha da ajuda ou do erro (decidido em 21/12/2026) |
| Limites | `maxTags` (com o contador `labels.count`; no limite, o que passa fica no campo) e `maxTagLength` (caracteres de cada valor) |
| Somente leitura | `readOnly`: um `div` com `role="textbox"`, `aria-readonly` e `tabIndex` 0, com os valores separados por `labels.readOnlySeparator` (padrão ", "); vazio mostra `labels.empty` (padrão "Não informado"). Com `disabled`, vale a caixa desabilitada |
| Chip | `Badge variant="secondary"` com `onRemove` e `removeLabel` |

O que o React já faz sozinho:
- A lista de chips (e o valor do somente leitura) é ligada ao rótulo do Field por `aria-labelledby`, achado depois de montar (decidido em 18/12/2026).
- Ao remover, o foco volta ao campo de digitação e a remoção é anunciada numa região `sr-only` com `aria-live="polite"`.
- A área de toque de 44px do X vem do `touch-target` do `Badge`.
- O erro do valor recusado some quando o texto do campo fica válido, e não a qualquer tecla.
- Valor repetido ignorado troca a dica por "Já está na lista" (e anuncia) até a próxima tecla.
- A caixa para em 3 linhas de chips e rola por dentro.
- Com `disabled`, a dica (`labels.hint`) não aparece, nem como ajuda do Field (corrigido em 21/12/2026).

```tsx
<Field>
  <FieldLabel htmlFor="copia">E-mails em cópia</FieldLabel>
  <TagInput
    id="copia"
    type="email"
    value={emails}
    onChange={setEmails}
    validate={emailValido}
    separators={/[\s,;]+/}
    placeholder="nome@empresa.com.br"
    addMorePlaceholder="Adicionar outro e-mail"
    labels={{ invalid: "E-mail inválido. Confira o endereço que ficou no campo." }}
  />
</Field>
```

## O que muda no código

Nada pendente.
