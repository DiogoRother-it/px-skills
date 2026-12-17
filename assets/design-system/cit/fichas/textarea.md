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

As duas crescem com o texto. Ninguém troca a altura na tela: escolhe uma das duas.

## Especificação

### Anatomia

Todo Textarea de formulário vai dentro de um **Field** (rótulo, ajuda e erro: ver a ficha do Field).

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Rótulo (do Field) | Sim, sempre visível |
| 2 | Campo, com a borda e a alça de redimensionar do navegador | Sim |
| 3 | Texto digitado ou placeholder | Sim |
| 4 | Contador | Não. Embaixo do campo, à direita |
| 5 | Ajuda ou erro (do Field) | Não. Embaixo do campo; o erro no lugar da ajuda |

### Medidas por tamanho

| Medida | `default` | `compact` | Origem |
|---|---|---|---|
| Altura mínima | 200px, crescendo com o texto | 80px, crescendo com o texto | `min-h-50`, `min-h-20`, `field-sizing-content` |
| Altura máxima | não definida no código | não definida no código | |
| Padding lateral | 16px | 16px | `px-4` |
| Padding vertical | 8px | 8px | `py-2` |
| Raio | 8px | 8px | `rounded-md` = `--radius` |
| Borda | 1px | 1px | `border` |
| Ícone | não tem | não tem | |
| Fonte do texto | 16px abaixo de 768px, 14px a partir de 768px, peso 400 | igual | `text-base`, `md:text-sm`, `font-normal` |
| Contador | 12px, à direita, 4px abaixo do campo | igual | `text-xs`, `gap-1` |
| Sombra | `--sh-flat` | `--sh-flat` | `shadow-flat` |

### Cores por estado

| Estado | Fundo | Texto | Borda |
|---|---|---|---|
| Padrão | `--background` (no escuro, `--input` a 30%) | herda o texto da página (`--foreground`); placeholder em `--muted-foreground` | `--input` |
| Hover | igual ao padrão | igual ao padrão | igual ao padrão. O campo não muda no hover: a borda e o foco já mostram onde ele está (decidido em 17/12/2026) |
| Foco | igual ao padrão | igual ao padrão | não muda; contorno de 2px em `--ring`, afastado 2px |
| Erro | igual ao padrão | igual ao padrão | `--destructive` |
| Desabilitado | `--disabled-bg` | `--disabled-text` | `--disabled-border`, sem sombra |
| Somente leitura | `--muted` | igual ao padrão | `--input` |

Contador em `--muted-foreground`, também abaixo do mínimo; em `--destructive-ink` ao chegar ao máximo.

### Tipografia

- Texto digitado: `text-body-lg` (16px) abaixo de 768px e `text-body` (14px) a partir de 768px.
- Contador: `text-body-sm` (12px).
- Rótulo, ajuda e erro: ver a ficha do Field.

## Conteúdo

- **Rótulo sempre visível**, acima do campo, substantivo curto, sem dois-pontos: "Observação", "Justificativa". Regras completas na ficha do Field.
- **Placeholder** para um exemplo do que escrever ("Descreva o que aconteceu e quando"), ou vazio. Nunca no lugar do rótulo.
- **Ajuda** quando a pessoa precisa saber o que escrever ou para quem: "Visível para o solicitante." Uma frase.
- **Limite:** se há máximo, diga o limite na ajuda ("Até 500 caracteres"), além do contador.
- **Texto do contador** é configurável por idioma, em pt-BR por padrão: "120/500", "12/500 · faltam 8", "Mínimo 20 caracteres · faltam 8".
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
| Somente leitura | Fundo `--muted`, cursor comum; o foco continua visível. Texto legível e copiável | O texto existe e é mostrado no formulário, mas a pessoa não pode mudar (justificativa de quem aprovou) |
| Abaixo do mínimo | Contador neutro mostra quantos faltam | O texto ainda não chegou ao mínimo (`minlength`) |
| Limite do contador | Contador em `destructive-ink` | O texto chegou ao máximo (`maxlength`) |

**Desabilitado ou somente leitura?** Mesma regra do Input: somente leitura mostra um texto que vale e que a pessoa pode ler e copiar; desabilitado é um campo que não se aplica agora. Texto longo já gravado quase sempre é somente leitura, ou nem é campo: texto comum.

## Validação

Mesma regra de todo campo (decisão 14, detalhada na ficha do Field):
- O erro aparece quando a pessoa sai do campo e some assim que o valor fica válido.
- **O mínimo é validado ao sair do campo**, como qualquer erro. Enquanto a pessoa escreve, o contador só informa quantos faltam, sem cor de erro.
- O máximo não vira erro: o campo não deixa passar do limite.
- Ao enviar, valida tudo e mostra o resumo de erros.

## Comportamento

- **Teclado:** Tab entra e sai. **Enter quebra a linha**, nunca envia o formulário.
- **Atalho para enviar** (Ctrl+Enter, em comentário): não existe no código. Se um produto precisar, ele entra no DS, e não numa tela só.
- **Cresce com o texto:** começa em 200px e aumenta conforme a pessoa escreve. Hoje não há teto. Proposta: cresce até cerca de metade da altura da tela e, dali, rola por dentro.
- **Alça de redimensionar:** a do navegador, só na vertical.
- **Contador:** conta enquanto a pessoa digita. O máximo trava a digitação. Texto colado que passa do limite é cortado sem aviso; o ideal é avisar.
- **Clicar no rótulo** leva o cursor ao campo.

## Responsivo

- No celular, o texto do campo sobe para 16px, para o navegador não dar zoom ao tocar. A partir de 768px, volta a 14px.
- No celular, o campo ocupa a largura toda.
- No celular, com o teclado aberto, o campo que cresce não pode esconder o botão de enviar: o rodapé da superfície continua visível.

## Acessibilidade

- **Rótulo ligado ao campo**, sempre, pelo Field. Campo sem rótulo visível (caixa de comentário numa linha do tempo): nome acessível obrigatório (`aria-label`).
- **O asterisco é escondido do leitor de tela**; quem informa o obrigatório é o `aria-required`.
- O erro é anunciado assim que aparece.
- **O contador é anunciado sem interromper a pessoa.** Ele não deve falar a cada letra: anuncia ao se aproximar do limite e ao chegar nele. Hoje a implementação de referência anuncia ao chegar ao limite, e o contador fica ligado ao campo por `aria-describedby` (lido ao entrar no campo).
- O limite também está na ajuda, para quem usa leitor de tela saber antes de começar a escrever.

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
| Somente leitura | `readOnly` |
| Obrigatório | `required` no `Field` |

O que o React já faz sozinho:
- O contador ganha um id e entra no `aria-describedby` do campo; uma região `sr-only` com `aria-live="polite"` anuncia só ao chegar ao `maxLength`.
- A altura mínima fica fora do `data-[size]`, para um `min-h-*` do consumidor ainda vencer pelo `cn`.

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

Diferenças entre esta ficha e o código atual:
- **Contador perto do limite:** o contador já não fala a cada tecla e anuncia ao chegar ao limite. Falta anunciar ao se aproximar dele. *Decidido em 17/12/2026: anunciar uma vez, ao chegar a 90% do limite.*
- **Contador e ajuda:** o contador fica num bloco próprio, entre o campo e a ajuda. Proposta: ajuda ou erro à esquerda e contador à direita, na mesma linha.
- **Sem teto de altura:** o `field-sizing-content` cresce sem limite. Definir uma altura máxima e rolar por dentro. Em navegador sem suporte a `field-sizing`, o campo fica em 200px e rola.
- **Texto colado acima do limite:** o `maxLength` corta sem aviso.
- O `disabled-*` e o `destructive-ink` só existem na marca `centralit`.

Diferenças entre a documentação e o código:
- A documentação diz que o contador aparece com `showCount` e `maxLength`. O código também aceita `minLength`, sozinho ou junto, e o texto do contador por `counterLabel`. Esta ficha passa a ser a regra.
- A documentação não cita somente leitura nem o crescimento com o texto, que o código já tem.
- Não há regra entre Textarea e Rich Text Editor na documentação. O Guia 6 passa a ser a regra.
