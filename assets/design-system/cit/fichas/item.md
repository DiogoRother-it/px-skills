# Item

**Para que serve:** uma linha com ícone, texto e ações: a aprovação de uma ação do agente, um resultado ou um item de lista.
**Status:** `beta` · **Código:** `registry/cit/ui/item.tsx` · **Base:** shadcn, ajustado ao DS

## Aprovação de ação do agente (Confirmation)

| Parte | O que leva |
|---|---|
| Ícone | O ícone do que o agente vai fazer |
| Título | A ação como pergunta: "Isolar o servidor CITDFSRV124?" |
| Descrição | O impacto: o que acontece e quem é afetado |
| Ações | **Recusar** (Secundário) e a **aprovação nomeada pela ação** (Primário, por exemplo "Isolar servidor"), nesta ordem, à direita |

- Nunca "Aprovar" ou "OK": o botão diz o que vai acontecer.
- Depois da resposta, a linha vira o registro: "Você aprovou: isolar o servidor" ou "Você recusou: …", com o ícone do resultado.
- Ação irreversível e grave: a aprovação usa **Perigo** em vez de Primário.

## Variantes

`default` (sem borda), `outline` (com borda, o da aprovação) e `muted` (fundo suave). Tamanhos `default`, `sm` e `xs`.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Recusar" antes, "Isolar servidor" à direita | "Aprovar" à esquerda, ou os dois iguais |
| Impacto na descrição | Pedir aprovação sem dizer o que muda |
