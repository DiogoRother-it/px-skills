# Tag input

**Para que serve:** receber vários valores que a pessoa digita, cada um num chip removível dentro do campo: e-mails, etiquetas, códigos.
**Status:** `beta` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha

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
| 5 | Dica, embaixo da caixa | Sim por padrão ("Enter ou vírgula para adicionar mais de um."). Vazia, some |
| 6 | Aviso, embaixo da caixa | Só quando a tela mudou algo no campo sozinha |
| 7 | Erro, embaixo da caixa | Só quando um valor não passou na validação |

**Os chips ficam dentro da caixa**, como nos campos de destinatário de e-mail. Com os chips embaixo de um campo vazio, o valor que já veio preenchido parecia não estar lá (medido no piloto do ITSM).

### Medidas por tamanho

| Medida | `default` | `sm` | Origem |
|---|---|---|---|
| Altura mínima da caixa | 40px, crescendo em linhas | 32px, crescendo em linhas | `--control-h-md`, `--control-h-sm` |
| Altura máxima da caixa | não definida no código | não definida no código | |
| Padding da caixa | 8px nas laterais, 4px em cima e embaixo | 8px nas laterais, 1px em cima e embaixo | `px-2 py-1`, `py-px` |
| Espaço entre chips e campo | 8px (16px abaixo de 768px) | igual | `gap-2`, `max-md:gap-4` |
| Raio da caixa | 8px | 8px | `rounded-md` = `--radius` |
| Borda | 1px | 1px | `border` |
| Sombra | `--sh-flat` | igual | `shadow-flat` |
| Campo de digitação | 30px de altura (com os 4px de respiro e a borda, a caixa fecha em 40px), no mínimo 160px de largura, 4px nas laterais | 22px de altura, igual no resto | `h-7.5`, `h-[1.375rem]`, `min-w-40`, `px-1` |
| Chip | 24px de altura; 8px à esquerda e 4px à direita, ao lado do X; cantos redondos, X de 14px (é o Badge removível) | igual | Badge: `ps-2 pe-1`, `rounded-full`, `size-3.5` |
| Fonte do texto digitado | 16px abaixo de 768px, 14px a partir de 768px | igual | `text-base`, `md:text-sm` |
| Dica, aviso e erro | 12px, 8px abaixo da caixa e entre si | igual | `text-xs`, `gap-2` |

### Cores por estado

| Estado | Fundo | Texto | Borda |
|---|---|---|---|
| Padrão | `--background` (no escuro, `--input` a 30%) | herda (`--foreground`); placeholder em `--muted-foreground` | `--input` |
| Hover | não definido no código | não definido no código | não definido no código |
| Foco | igual ao padrão | igual ao padrão | não muda; contorno de 2px em `--ring`, afastado 2px, na caixa toda |
| Chip marcado | igual ao chip | igual ao chip | contorno de 2px em `--ring`, afastado 2px, no chip |
| Erro | igual ao padrão | erro em `--destructive-ink` | `--destructive` |
| Desabilitado | `--disabled-bg`, sem sombra | `--disabled-text` (também a dica) | `--disabled-border` |
| Somente leitura | não definido no código | não definido no código | não definido no código |
| Chip | `--secondary` (desabilitado, `--disabled-fill`) | `--secondary-foreground` (desabilitado, `--disabled-text`) | |
| Dica | | `--muted-foreground` | |
| Aviso | | `--foreground` | |

Fora da marca `centralit`, os tokens de desabilitado e o `--destructive-ink` caem em `--border`, `--muted`, `--muted-foreground` e `--destructive`.

### Tipografia

- Texto digitado: `text-body-lg` (16px) abaixo de 768px e `text-body` (14px) a partir de 768px.
- Chip: `text-caption` (12px, peso 500).
- Dica, aviso e erro: `text-body-sm` (12px).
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
| Erro | Borda `destructive`, também com o foco; o valor recusado fica no campo e a mensagem em `--destructive-ink` aparece embaixo | Um valor não passou na validação |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`, sem sombra; chips em `--disabled-fill` com texto `--disabled-text`, sem X; dica em `--disabled-text`. Sem opacidade (decisão 18) | O campo não se aplica agora |
| Somente leitura | Valores gravados exibidos como chips sem X, fora de campo, sem caixa de digitação (decidido em 17/12/2026) | Os e-mails em cópia de um chamado fechado |

## Validação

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

- **Rótulo ligado ao campo de digitação** pelo `id`, que é obrigatório.
- **A lista de chips tem nome** (padrão "Valores"). Troque pelo nome do campo ("E-mails em cópia").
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
| Nome da lista igual ao rótulo ("E-mails em cópia") | Deixar o nome padrão "Valores" |

## Implementação React (@cit)

**Arquivos:** `registry/cit/ui/tag-input.tsx` (campo) e `registry/cit/ui/badge.tsx` (chip).

| Contrato | No React |
|---|---|
| Valor | `value: string[]`, `onChange` |
| Rótulo | `id` (obrigatório), ligado ao `FieldLabel` |
| Tamanho | `size="sm"` ou `size="default"` (padrão) |
| Tipo e teclado | `type` (padrão `"text"`), `inputMode` |
| Validação | `validate(tag)` |
| Separadores | `separators` (no e-mail, `/[\s,;]+/`) |
| Placeholder | `placeholder` e `addMorePlaceholder`, sem padrão |
| Aviso da tela | `notice` |
| Textos | `labels`: `list` ("Valores"), `remove(tag)` ("Remover tag"), `removed(tag)`, `marked(tag)`, `invalid` ("Valor inválido."), `hint` ("Enter ou vírgula para adicionar mais de um."). Padrões em `DEFAULT_TAG_INPUT_LABELS` |
| Obrigatório | `aria-required` |
| Chip | `Badge variant="secondary"` com `onRemove` e `removeLabel` |

O que o React já faz sozinho:
- Ao remover, o foco volta ao campo de digitação e a remoção é anunciada numa região `sr-only` com `aria-live="polite"`.
- A área de toque de 44px do X vem do `touch-target` do `Badge`.
- `--disabled-*` e `--destructive-ink` têm reserva por `var()` fora da marca `centralit`.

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
    labels={{ list: "E-mails em cópia", invalid: "E-mail inválido. Confira o endereço que ficou no campo." }}
  />
</Field>
```

## O que muda no código

- **Sem integração com o Field:** o componente não aceita `aria-invalid` nem `aria-describedby` de fora. O erro do `Field` (obrigatório vazio ao enviar) não pinta a borda nem é ligado ao campo. O `FieldControl` injeta os dois, e o componente os ignora.
- **Ajuda, dica e erro em dobro:** o componente tem dica e erro próprios, de 12px, e o `Field` tem ajuda e erro de 14px. Dentro de um `Field`, a pessoa pode ver dois erros e duas ajudas. Proposta: a dica e o erro do componente passam pelo `Field`, e o erro aparece no lugar da ajuda.
- **O erro some cedo:** qualquer tecla esconde o erro, mesmo com o valor ainda inválido. A decisão 14 diz que ele some quando o valor fica válido.
- **Nome padrão da lista** "Valores" não diz de qual campo. Ligar a lista ao rótulo do campo, ou exigir o nome.
- **Repetido sem aviso:** falta implementar o aviso "Já está na lista" embaixo do campo quando o valor repetido é ignorado.
- **Sem altura máxima** com muitos chips: falta implementar o limite de 3 linhas, com rolagem por dentro da caixa.
- **Sem limite nem contador:** falta implementar o limite de quantidade de chips e de tamanho de cada valor, definido pelo produto, com o contador visível.
- **Sem somente leitura:** falta implementar a exibição dos valores gravados como chips sem X, fora de campo.
- **Exemplo na vitrine:** a vitrine do @cit não tem exemplo do Tag input. O script de medidas precisa de um.

O que já segue as regras: erro em `--destructive-ink` (decisão 6), com reserva em `--destructive` fora da marca `centralit`; desabilitado com as cores de campo e reserva em `--border`, `--muted` e `--muted-foreground`; textos por prop (ADR-0014).

Diferenças entre a documentação e o código:
- A documentação de componentes não tem entrada do Tag input; só o `component-status.md` o lista, como `beta`. O Guia 1 e esta ficha passam a ser a regra.
