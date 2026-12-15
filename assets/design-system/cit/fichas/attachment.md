# Attachment

**Para que serve:** um arquivo anexado a uma mensagem ou a um campo, com o estado do envio.
**Status:** `beta` · **Código:** `registry/cit/ui/attachment.tsx` · **Base:** AI Elements do shadcn, ajustado ao DS

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Arquivo anexado à pergunta da IA ou a uma mensagem | Área de enviar arquivos num formulário → **Upload** |

## Estados

| Estado | Nome no código | Como fica |
|---|---|---|
| Vazio | `idle` | Borda tracejada |
| Enviando | `uploading` | Título com brilho passando |
| Processando | `processing` | Título com brilho passando |
| Pronto | `done` | Padrão |
| Erro | `error` | Borda `destructive-border`, ícone em `destructive` sobre `destructive-bg`, descrição em `destructive-ink` com o motivo |

## Tamanhos

`default` (miniatura de 40px), `sm` (32px, o do campo de pergunta) e `xs` (28px). Horizontal por padrão; vertical para imagem.

## Conteúdo

- Título: o nome do arquivo, cortado com reticências.
- Descrição: o tamanho ("2,4 MB") ou, no erro, o motivo ("Arquivo maior que 10 MB").
- Ação: **Remover**, só ícone, Fantasma, com Tooltip.
