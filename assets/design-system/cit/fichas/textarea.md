# Textarea

**Para que serve:** receber um texto livre de várias linhas, sem formatação: observação, justificativa, comentário, descrição curta.
**Status:** `stable` · versão 0.1.0 · **Implementação de referência:** React (@cit), no fim da ficha. Rótulo, ajuda e erro seguem a ficha do [Field](field.md)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O texto tem várias linhas e não precisa de formatação | O valor cabe numa linha (nome, código, assunto) → **Input** |
| A pessoa escreve com as próprias palavras: observação, justificativa, comentário | O texto será lido depois e fica mais claro com negrito, listas e links (descrição de chamado, comunicado) → **Rich Text Editor**, barra curta (Guia 6) |
| | É um documento completo, com títulos, tabelas e imagens (artigo de conhecimento) → **Rich Text Editor**, barra completa (Guia 6) |
| | A pessoa digita vários valores separados (e-mails, etiquetas) → **Tag input** (Guia 1) |
| | O valor sai de uma lista → **Select** ou **Combobox** (Guia 1) |
| | O texto só é exibido e nunca editado → texto comum, sem campo |

**Textarea ou Rich Text Editor?** Se ninguém vai precisar de negrito, lista ou link para entender o texto depois, é Textarea. Comentário curto nunca vai em editor rico (Guia 6).

**Parecidos:** Guias 6 (texto longo) e 1 (escolher valores). Regras gerais de campo (rótulo, ajuda, erro, obrigatório, validação) na ficha do **Field**.

## Variantes

O Textarea não tem variante visual. O que muda é o contador.

| Forma | Identificador | Quando usar |
|---|---|---|
| Campo puro | padrão | O caso comum |
| Com limite máximo | contador com máximo (`maxlength`) | Há um limite de caracteres e a pessoa pode chegar perto dele. Mostra "120/500" |
| Com mínimo | contador com mínimo (`minlength`) | A regra de negócio exige um texto mínimo (justificativa de reprovação, motivo de cancelamento). Mostra quantos caracteres faltam |
| Com mínimo e máximo | contador com mínimo e máximo | As duas regras juntas. Mostra "12/500 · faltam 8" |

Use mínimo só quando a regra de negócio pede. Mínimo para "forçar a escrever mais" não entra.

## Tamanhos

**Duas alturas** (decisão da UX, 2026-11-26):

| Altura | Identificador | Quando usar |
|---|---|---|
| Padrão, 200px | `default` (padrão) | Descrição e texto longo |
| Compacta, cerca de 3 linhas (80px) | `compact` | Comentário e observação rápida, em Sheet, Dialog ou linha de histórico |

As duas crescem com o texto até 320px e, dali, rolam por dentro (decidido em 18/12/2026). Ninguém troca a altura na tela: escolhe uma das duas.

## Especificação

### Anatomia

Todo Textarea de formulário vai dentro de um **Field** (rótulo, ajuda e erro: ver a ficha do Field).

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Rótulo (do Field) | Sim, sempre visível |
| 2 | Campo, com a borda e a alça de redimensionar do navegador | Sim |
| 3 | Texto digitado ou placeholder | Sim |
| 4 | Contador | Não. Embaixo do campo, à direita. Dentro de um Field, na mesma linha da ajuda ou do erro: ajuda ou erro à esquerda, contador à direita, como no Tag Input (decidido em 21/12/2026) |
| 5 | Aviso de texto colado cortado | Só com limite máximo, depois de uma colagem que passou dele. Embaixo do campo |
| 6 | Ajuda ou erro (do Field) | Não. Embaixo do campo; o erro no lugar da ajuda |

### Medidas por tamanho

| Medida | `default` | `compact` | Origem |
|---|---|---|---|
| Altura mínima | 200px, crescendo com o texto | 80px, crescendo com o texto | `min-h-50`, `min-h-20`, `field-sizing-content` |
| Altura máxima | 320px; acima disso, rola por dentro (decidido em 18/12/2026) | igual | `max-h-80` |
| Padding lateral | 16px | 16px | `px-4` |
| Padding vertical | 8px | 8px | `py-2` |
| Raio | 8px | 8px | `rounded-md` = `--radius` |
| Borda | 1px | 1px | `border` |
| Ícone | não tem | não tem | |
| Fonte do texto | 16px abaixo de 768px, 14px a partir de 768px, peso 400 | igual | `text-base`, `md:text-sm`, `font-normal` |
| Contador | 12px, à direita. Dentro de um Field, na linha da ajuda ou do erro, 8px abaixo do campo e a 8px dele (decidido em 21/12/2026); fora de um Field, 4px abaixo do campo | igual | `text-xs`, o `gap-2` do Field; fora dele, `gap-1` |
| Aviso de texto colado cortado | 12px. Dentro de um Field com contador, 8px abaixo do campo, acima da linha da ajuda e do contador; fora de um Field, 4px abaixo do contador (ou do campo, sem contador) | igual | `text-xs`, `gap-2` do Field ou `gap-1` |
| Sombra | `--sh-flat` | `--sh-flat` | `shadow-flat` |

### Cores por estado

| Estado | Fundo | Texto | Borda |
|---|---|---|---|
| Padrão | `--background` (no escuro, `--input` a 30%) | herda o texto da página (`--foreground`); placeholder em `--muted-foreground` | `--input` |
| Hover | igual ao padrão | igual ao padrão | igual ao padrão. O campo não muda no hover: a borda e o foco já mostram onde ele está (decidido em 17/12/2026) |
| Foco | igual ao padrão | igual ao padrão | não muda; contorno de 2px em `--ring`, afastado 2px |
| Erro | igual ao padrão | igual ao padrão | `--destructive` |
| Desabilitado | `--disabled-bg` | `--disabled-text` | `--disabled-border`, sem sombra |
| Somente leitura | nenhum | `--foreground`; vazio ("Não informado") em `--muted-foreground` | nenhuma, sem sombra (decidido em 20/12/2026) |

Contador em `--muted-foreground`, também abaixo do mínimo; em `--destructive-ink` ao chegar ao máximo. Aviso de texto colado cortado em `--destructive-ink`.

### Tipografia

- Texto digitado: `text-body-lg` (16px) abaixo de 768px e `text-body` (14px) a partir de 768px.
- Contador e aviso de texto colado cortado: `text-body-sm` (12px).
- Rótulo, ajuda e erro: ver a ficha do Field.

## Conteúdo

- **Rótulo sempre visível**, acima do campo, substantivo curto, sem dois-pontos: "Observação", "Justificativa". Regras completas na ficha do Field.
- **Placeholder** para um exemplo do que escrever ("Descreva o que aconteceu e quando"), ou vazio. Nunca no lugar do rótulo.
- **Ajuda** quando a pessoa precisa saber o que escrever ou para quem: "Visível para o solicitante." Uma frase.
- **Limite:** se há máximo, diga o limite na ajuda ("Até 500 caracteres"), além do contador.
- **Texto do contador** é configurável por idioma, em pt-BR por padrão: "120/500", "12/500 · faltam 8", "Mínimo 20 caracteres · faltam 8".
- **Aviso de texto colado cortado**, configurável por idioma, em pt-BR por padrão: "Texto colado cortado no limite de 500 caracteres." (decidido em 18/12/2026).
- **Erro específico:** "Escreva a justificativa, com pelo menos 20 caracteres.", e não "Campo inválido".
- **Obrigatório:** asterisco vermelho depois do rótulo, como em todo campo.
- **Largura:** ocupa a coluna do grid, a largura toda no formulário. Textarea nunca fica numa coluna estreita.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Borda `--input`, fundo `--background` (no escuro, `--input` a 30%) | Sempre |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px; a borda não muda (decisão 18) | Campo com o cursor |
| Erro | Borda `destructive` sólida, mensagem embaixo | Valor que não passou na validação |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`, no claro e no escuro. Sem opacidade (decisão 18) | O campo não se aplica agora |
| Somente leitura | Sem caixa: o texto comum, 14px em `--foreground`, 4px abaixo do rótulo, com as quebras de linha, sem altura mínima nem máxima e sem rolagem; o contador sai. Vazio: "Não informado" em `--muted-foreground`. Cursor comum; o texto continua selecionável e copiável, e o campo segue na ordem do Tab, com o foco em volta do texto (decidido em 20/12/2026; medidas na ficha do Input) | O texto existe e é mostrado no formulário, mas a pessoa não pode mudar (justificativa de quem aprovou) |
| Abaixo do mínimo | Contador neutro mostra quantos faltam | O texto ainda não chegou ao mínimo (`minlength`) |
| Limite do contador | Contador em `destructive-ink` | O texto chegou ao máximo (`maxlength`) |
| Colagem cortada | Aviso em `destructive-ink` embaixo do campo, com ou sem contador; some na edição seguinte (decidido em 18/12/2026) | A pessoa colou um texto que passava do máximo, e só o que cabia entrou |

**Desabilitado ou somente leitura?** Mesma regra do Input: somente leitura mostra um texto que vale e que a pessoa pode ler e copiar; desabilitado é um campo que não se aplica agora. Texto longo já gravado quase sempre é somente leitura, ou nem é campo: texto comum.

## Validação

Mesma regra de todo campo (decisão 14, detalhada na ficha do Field):
- O erro aparece quando a pessoa sai do campo e some assim que o valor fica válido.
- **O mínimo é validado ao sair do campo**, como qualquer erro. Enquanto a pessoa escreve, o contador só informa quantos faltam, sem cor de erro.
- O máximo não vira erro: o campo não deixa passar do limite. Texto colado acima dele entra até o limite, com o aviso.
- Ao enviar, valida tudo e mostra o resumo de erros.

## Comportamento

- **Teclado:** Tab entra e sai. **Enter quebra a linha**, nunca envia o formulário.
- **Atalho para enviar** (Ctrl+Enter, em comentário): não existe no código. Se um produto precisar, ele entra no DS, e não numa tela só.
- **Cresce com o texto:** começa na altura escolhida e aumenta conforme a pessoa escreve, até 320px; dali, rola por dentro (decidido em 18/12/2026).
- **Alça de redimensionar:** a do navegador, só na vertical.
- **Contador:** conta enquanto a pessoa digita. O máximo trava a digitação.
- **Texto colado acima do limite:** entra até o limite, e o campo mostra o aviso "Texto colado cortado no limite de 500 caracteres." (decidido em 18/12/2026). O aviso aparece também sem contador e some na edição seguinte.
- **Clicar no rótulo** leva o cursor ao campo.

## Responsivo

- No celular, o texto do campo sobe para 16px, para o navegador não dar zoom ao tocar. A partir de 768px, volta a 14px.
- No celular, o campo ocupa a largura toda.
- No celular, com o teclado aberto, o campo que cresce não pode esconder o botão de enviar: o rodapé da superfície continua visível.

## Acessibilidade

- **Rótulo ligado ao campo**, sempre, pelo Field. Campo sem rótulo visível (caixa de comentário numa linha do tempo): nome acessível obrigatório (`aria-label`).
- **O asterisco é escondido do leitor de tela**; quem informa o obrigatório é o `aria-required`.
- O erro é anunciado assim que aparece.
- **O contador é anunciado sem interromper a pessoa.** Ele não deve falar a cada letra: anuncia uma vez ao chegar a 90% do limite (decidido em 17/12/2026) e de novo ao chegar nele. O contador fica ligado ao campo por `aria-describedby` (lido ao entrar no campo).
- O limite também está na ajuda, para quem usa leitor de tela saber antes de começar a escrever.
- **O aviso de texto colado cortado é anunciado** assim que aparece, sem interromper; no lugar do anúncio do limite, para não falar duas vezes.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Textarea para a justificativa de uma reprovação | Rich Text Editor para um comentário de uma frase |
| Rich Text Editor na descrição de chamado, que será lida depois | Textarea com a pessoa escrevendo "**" ou "-" para formatar |
| Input para o assunto, Textarea para a descrição | Textarea para um nome ou código |
| "Até 500 caracteres" na ajuda e o contador embaixo | Contador sem limite dito, que só aparece em vermelho no fim |
| Erro do mínimo ao sair do campo | "Faltam 20" em vermelho antes de a pessoa escrever |
| Somente leitura para a justificativa já gravada | Desabilitado para um texto que a pessoa precisa ler e copiar |

## Implementação React (@cit)

**Arquivos:** `registry/cit/ui/textarea.tsx` (campo) e `registry/cit/ui/field.tsx` (rótulo, ajuda e erro).

| Contrato | No React |
|---|---|
| Rótulo, campo, ajuda, erro | `FieldLabel`, `FieldControl` com o `Textarea` dentro, `FieldDescription`, prop `error` do `Field` (vira `FieldError`) |
| Altura | `size="default"` (padrão) ou `size="compact"` |
| Contador | `showCount` com `maxLength` e/ou `minLength` |
| Texto do contador | `counterLabel({ count, maxLength, minLength, missing })`, com o padrão em pt-BR |
| Anúncio perto do limite | `nearLimitLabel(maxLength)` (padrão "Perto do limite de 500 caracteres.") |
| Aviso de texto colado cortado | `pasteCutLabel(maxLength)` (padrão "Texto colado cortado no limite de 500 caracteres.") |
| Somente leitura | `readOnly`. Vazio mostra `emptyLabel` (padrão "Não informado") |
| Obrigatório | `required` no `Field` |

O que o React já faz sozinho:
- Dentro de um `Field`, o invólucro do `Textarea` fica em `display: contents` e o contador, marcado com `data-field-aside`, vai para a linha da ajuda ou do erro, à direita; o `Field` monta essa linha sozinho (decidido em 21/12/2026).
- O contador ganha um id e entra no `aria-describedby` do campo; uma região `sr-only` com `aria-live="polite"` anuncia uma vez ao chegar a 90% do `maxLength` (arredondado para cima) e de novo ao chegar ao limite.
- A altura mínima fica fora do `data-[size]`, para um `min-h-*` do consumidor ainda vencer pelo `cn`. A máxima é `max-h-80` (320px), e um `max-h-*` do consumidor também vence.
- Somente leitura (decidido em 20/12/2026): o `<textarea>` continua lá, com o visual de texto do `readOnlyValueClass` de `registry/cit/lib/utils.ts`, `field-sizing-content` e sem `min-h`, `max-h` e contador.
- Navegador sem `field-sizing` (o campo não cresceria com o texto): a altura acompanha o texto por script a cada mudança, e o `min-h-*` e o `max-h-80` continuam limitando; no somente leitura, sem teto, para nunca virar caixa com rolagem.
- Texto colado acima do `maxLength`: o próprio navegador corta no limite; o `onPaste` só descobre se cortou e liga o aviso, num `role="status"` montado sempre que há `maxLength` (vazio, fica `sr-only`). O `onPaste` do consumidor continua sendo chamado.

```tsx
<Field error={erro} required>
  <FieldLabel>Justificativa</FieldLabel>
  <FieldControl>
    <Textarea size="compact" showCount minLength={20} maxLength={500} />
  </FieldControl>
  <FieldDescription>Até 500 caracteres.</FieldDescription>
</Field>
```

## O que muda no código

Nada pendente.
