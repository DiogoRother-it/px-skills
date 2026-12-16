# Attachment

**Para que serve:** um arquivo anexado a uma mensagem ou a um campo, com o estado do envio.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha · **Base:** AI Elements do shadcn, ajustado ao DS

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Arquivo anexado à pergunta da IA ou a uma mensagem | Área de enviar arquivos num formulário → **Upload** |

## Tamanhos e orientação

| Tamanho | Identificador | Miniatura | Uso |
|---|---|---|---|
| Padrão | `default` | 40px | Anexo numa mensagem |
| Pequeno | `sm` | 32px | O do campo de pergunta |
| Extra pequeno | `xs` | 28px | Espaço apertado |

Horizontal (`horizontal`) por padrão; vertical (`vertical`) para imagem.

A miniatura mostra um ícone (`icon`, padrão) ou a imagem do arquivo (`image`).

## Especificação

**Anatomia**

1. Moldura: a superfície do anexo, com borda e raio.
2. Miniatura: o ícone do tipo de arquivo ou a imagem.
3. Conteúdo: o título (nome do arquivo) e a descrição (tamanho ou motivo do erro).
4. Ações: o botão **Remover**.
5. Área clicável (opcional): cobre o anexo inteiro quando ele abre o arquivo.

Vários anexos seguidos formam um grupo que rola na horizontal, com 16px entre eles (`gap-4`), parando no começo de cada anexo.

**Medidas**

| Item | `default` | `sm` | `xs` | Origem |
|---|---|---|---|---|
| Miniatura | 40px | 32px | 28px | `w-10`, `w-8`, `w-7` (quadrada) |
| Ícone na miniatura | 16px | 16px | 14px | `size-4`, `size-3.5` |
| Espaço entre as partes | 8px | 8px | 4px | `gap-2`, `gap-1` |
| Espaço interno com texto | 8px dos lados, 8px em cima e embaixo | 8px dos lados, 4px em cima e embaixo | 4px | `px-2 py-2`, `px-2 py-1`, `px-1 py-1` |
| Espaço interno só com miniatura | 8px | 4px | 4px | `p-2`, `p-1` |
| Raio da moldura e da miniatura | 12px | 12px | 8px | `rounded-lg`, `rounded-md` |

| Item | Valor | Origem |
|---|---|---|
| Largura mínima na horizontal | 160px | `min-w-40` |
| Largura na vertical | 96px; 120px com texto | `w-24`, `w-30` |
| Miniatura na vertical | a largura toda, ícone de 24px | `w-full`, `size-6` |
| Ações na vertical | no canto de cima, a 8px da borda, 4px entre elas | `top-2 end-2 gap-1` |
| Botão Remover | 24px, Fantasma | tamanho `icon-xs` do Button |
| Espaço entre título e descrição | 4px | `mt-1` |
| Borda | 1px | `border` |

**Cores**

| Peça | Estado | Token |
|---|---|---|
| Moldura | todos | fundo `card`, texto `card-foreground`, borda `border` |
| Moldura | `idle` | borda tracejada |
| Moldura | `error` | borda `destructive-border` |
| Moldura clicável | mouse em cima | fundo `muted` a 50% |
| Miniatura | todos | fundo `muted`, ícone `foreground` |
| Miniatura | `error` | fundo `destructive-bg`, ícone `destructive` |
| Imagem | `uploading`, `processing`, `error` | opacidade 60% |
| Descrição | todos | `muted-foreground` |
| Descrição | `error` | `destructive-ink` |

Com a área clicável, o foco pelo teclado desenha o contorno do tema (`focus-ring`) na moldura.

**Tipografia**

| Peça | `default` | `sm` e `xs` |
|---|---|---|
| Título | 14px, peso 500 (`text-label`; no código `text-sm font-medium`) | 12px, peso 500 (`text-caption`; no código `text-xs font-medium`) |
| Descrição | 12/16px (`text-body-sm`; no código `text-xs`) | 12/16px (`text-body-sm`) |

O título e a descrição usam entrelinha justa (`leading-tight`) e cortam com reticências.

## Estados

| Estado | Identificador | Como fica |
|---|---|---|
| Vazio | `idle` | Borda tracejada |
| Enviando | `uploading` | Título com brilho passando |
| Processando | `processing` | Título com brilho passando |
| Pronto | `done` | Padrão |
| Erro | `error` | Borda `destructive-border`, ícone em `destructive` sobre `destructive-bg`, descrição em `destructive-ink` com o motivo |

## Conteúdo

- Título: o nome do arquivo, cortado com reticências.
- Descrição: o tamanho ("2,4 MB") ou, no erro, o motivo ("Arquivo maior que 10 MB").
- Ação: **Remover**, só ícone, Fantasma, com Tooltip.

## Implementação React (@cit)

Arquivo: `registry/cit/ui/attachment.tsx`.

| Parte | Componente |
|---|---|
| Moldura | `Attachment` (props `state`, `size`, `orientation`; padrão `done`, `default`, `horizontal`) |
| Miniatura | `AttachmentMedia` (`variant` `icon` ou `image`) |
| Conteúdo | `AttachmentContent`, com `AttachmentTitle` e `AttachmentDescription` |
| Ações | `AttachmentActions`, com `AttachmentAction` (Button `ghost`, `icon-xs` por padrão) |
| Área clicável | `AttachmentTrigger` (um `button` por padrão, ou o elemento do `render`) |
| Grupo | `AttachmentGroup` |

## O que muda no código

Nada pendente.
