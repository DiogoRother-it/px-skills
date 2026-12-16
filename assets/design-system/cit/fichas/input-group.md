# Input Group

**Para que serve:** um campo com peças coladas: o campo de pergunta da IA com anexar e enviar, ou um campo com ícone, texto ou botão dentro.
**Status:** `beta` · **Código:** `registry/cit/ui/input-group.tsx` · **Base:** AI Elements do shadcn, ajustado ao DS

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O campo de pergunta da IA | Campo com só um ícone ou prefixo → **Input** (`startIcon`, `prefix`) |
| Campo com botão dentro (copiar, gerar) | Busca com lista de resultados → **Combobox** ou **Command** |

## Campo de pergunta da IA

| Parte | Onde | O que leva |
|---|---|---|
| Anexos | `InputGroupAddon align="block-start"` | Os **Attachment** já anexados |
| Campo | `InputGroupTextarea` | Começa com cerca de 3 linhas (64px) e cresce até 192px; depois rola |
| Ações | `InputGroupAddon align="block-end"` | Anexar à esquerda; **Enviar** à direita, Primário, só ícone |

- **Enter envia; Shift + Enter quebra a linha.**
- **Enviar desabilitado** com o campo vazio.
- **Respondendo:** o Enviar vira **Parar** (Secundário, ícone de quadrado). Parar mantém o que já chegou.
- Rótulo do campo: "Pergunte à IA". Placeholder com o escopo: "Pergunte sobre {o produto}".

## Medidas

Altura de 40px (o mesmo do Input), ou 32px com `size="sm"` no `InputGroup`, para uso denso no computador (decisão 18); o `InputGroupInput` acompanha o grupo. Raio de 8px, borda `input`, sombra `flat`. Botões de 24 ou 32px dentro do campo.

## Estados

| Estado | Como fica |
|---|---|
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px; a borda não muda (decisão 18), no grupo inteiro |
| Desabilitado | Só quando o **campo** está desabilitado: fundo, borda e texto de desabilitado. Botão desabilitado dentro do grupo não muda o grupo |
| Erro | Borda `destructive` |

## O que muda no código

- O shadcn pintava o grupo como desabilitado quando qualquer botão dentro dele estava desabilitado (o Enviar vazio). Corrigido: só o campo conta.
