# Input Group

**Para que serve:** um campo com peças coladas: o campo de pergunta da IA com anexar e enviar, ou um campo com ícone, texto ou botão dentro.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha · **Base:** AI Elements do shadcn, ajustado ao DS

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O campo de pergunta da IA | Campo com só um ícone ou prefixo → **Input** (ícone ou texto fixo nas pontas do próprio Input) |
| Campo com botão dentro (copiar, gerar) | Busca com lista de resultados → **Combobox** ou **Command** |

## Variantes

O grupo é uma moldura com um campo (de uma linha ou de várias) e peças em volta. Cada peça tem uma posição:

| Posição | Identificador | Onde fica |
|---|---|---|
| Início na linha | `inline-start` (padrão) | À esquerda do campo, na mesma linha |
| Fim na linha | `inline-end` | À direita do campo, na mesma linha |
| Em cima | `block-start` | Numa faixa acima do campo, na largura toda |
| Embaixo | `block-end` | Numa faixa abaixo do campo, na largura toda |

Com peça em cima ou embaixo, ou com campo de várias linhas, o grupo empilha e a altura passa a ser a do conteúdo.

Botões dentro do grupo (Fantasma por padrão):

| Identificador | Medida |
|---|---|
| `xs` (padrão) | 24px de altura, com texto |
| `sm` | o `sm` do Button |
| `icon-xs` | 24 × 24px, só ícone |
| `icon-sm` | 32 × 32px, só ícone |

## Tamanhos

| Identificador | Altura | Uso |
|---|---|---|
| `default` | 40px (o mesmo do Input) | Padrão |
| `sm` | 32px | Uso denso no computador (decisão 18) |

O campo de uma linha acompanha a altura do grupo.

## Especificação

### Anatomia

1. **Moldura**: a borda, o fundo e o foco são dela, não do campo.
2. **Campo**: de uma linha (Input) ou de várias (Textarea), sem borda própria.
3. **Peças**: ícone, texto, atalho de teclado ou botão, em uma das quatro posições.

### Medidas

| Medida | `default` | `sm` | Origem |
|---|---|---|---|
| Altura do grupo (campo de uma linha) | 40px | 32px | `--control-h-md` e `--control-h-sm` |
| Raio | 8px | 8px | `rounded-md` (`--radius`) |
| Borda | 1px | 1px | `border` |
| Espaçamento da peça na linha até a borda | 8px | 8px | `ps-2` e `pe-2` |
| Espaçamento da faixa de cima e de baixo | 8px | 8px | `px-2`, `pt-2` e `pb-2` |
| Distância entre itens de uma peça | 8px | 8px | `gap-2` |
| Ícone da peça | 16px | 16px | `size-4` |
| Botão dentro (`xs` e `icon-xs`) | 24px | 24px | `h-6` e `size-6` |
| Botão dentro (`icon-sm`) | 32px | 32px | `size-8` |
| Raio do botão `xs` | 5px | 5px | `--radius` menos 3px |
| Campo de várias linhas | de 64px a 192px | de 64px a 192px | `min-h-16` e `max-h-48` |

### Cores

| Estado | Fundo | Borda | Texto |
|---|---|---|---|
| Padrão | `--background` | `--input`, sombra `--shadow-flat` | campo `--foreground`; peças `--muted-foreground` |
| Foco (no campo) | `--background` | contorno de 2px `--ring` afastado 2px, no grupo inteiro; a borda não muda | `--foreground` |
| Erro | `--background` | `--destructive` | `--foreground` |
| Desabilitado (o campo) | `--disabled-bg` | `--disabled-border`, sem sombra | `--disabled-text` |

### Tipografia

- Peças de texto: 14px, peso 500 (`text-label`).
- Campo: o do Input e do Textarea (`text-body-lg` abaixo de 768px, `text-body` a partir de 768px).

## Campo de pergunta da IA

| Parte | Posição | O que leva |
|---|---|---|
| Anexos | `block-start` | Os **Attachment** já anexados |
| Campo | campo de várias linhas | Começa com cerca de 3 linhas (64px) e cresce até 192px; depois rola |
| Ações | `block-end` | Anexar à esquerda; **Enviar** à direita, Primário, só ícone |

- **Enter envia; Shift + Enter quebra a linha.**
- **Enviar desabilitado** com o campo vazio.
- **Respondendo:** o Enviar vira **Parar** (Secundário, ícone de quadrado). Parar mantém o que já chegou.
- Rótulo do campo: "Pergunte à IA". Placeholder com o escopo: "Pergunte sobre {o produto}".

## Estados

| Estado | Como fica |
|---|---|
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px; a borda não muda (decisão 18), no grupo inteiro |
| Desabilitado | Só quando o **campo** está desabilitado: fundo, borda e texto de desabilitado. Botão desabilitado dentro do grupo não muda o grupo |
| Erro | Borda `--destructive`, quando o campo tem `aria-invalid="true"` |

## Comportamento

- Clicar numa peça que não é botão leva o foco ao campo.

## Acessibilidade

- O grupo e cada peça são `role="group"`.
- O erro vem do campo (`aria-invalid`), como em todo campo.
- O botão só com ícone dentro do grupo recebe o nome do balão (`aria-label`), como o botão só com ícone fora dele; um nome explícito vence (corrigido em 21/12/2026).

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/input-group.tsx`. Usa o `Button`, o `Input` e o `Textarea` do @cit.

| Parte | No código |
|---|---|
| Moldura | `InputGroup`, com `size` (`"default"` ou `"sm"`) |
| Peça | `InputGroupAddon`, com `align` (`"inline-start"`, `"inline-end"`, `"block-start"`, `"block-end"`) |
| Botão | `InputGroupButton`, com `size` (`"xs"`, `"sm"`, `"icon-xs"`, `"icon-sm"`) e `variant` (padrão `"ghost"`) |
| Texto | `InputGroupText` |
| Campo de uma linha | `InputGroupInput` (acompanha o `size` do grupo) |
| Campo de várias linhas | `InputGroupTextarea` |

O campo leva `data-slot="input-group-control"`; o grupo lê o foco, o erro e o desabilitado por ele.

```tsx
<InputGroup>
  <InputGroupAddon align="block-start">{anexos}</InputGroupAddon>
  <InputGroupTextarea aria-label="Pergunte à IA" placeholder="Pergunte sobre o ITSM" />
  <InputGroupAddon align="block-end">
    <InputGroupButton size="icon-xs" aria-label="Anexar"><Paperclip /></InputGroupButton>
    <InputGroupButton size="icon-xs" variant="default" aria-label="Enviar" disabled={!texto}><ArrowUp /></InputGroupButton>
  </InputGroupAddon>
</InputGroup>
```

## O que muda no código

Nada pendente.
