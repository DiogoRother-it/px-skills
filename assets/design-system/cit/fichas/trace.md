# Trace

**Para que serve:** o que a IA fez para responder, em linhas que abrem e fecham: o raciocínio, as fontes e as tarefas do agente.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha · **Base:** AI Elements do shadcn, ajustado ao DS

É a base de três blocos:

| Bloco | Título da linha | Conteúdo ao abrir |
|---|---|---|
| **Reasoning** | "Pensando" enquanto pensa; "Pensou por 4 s" ao terminar | O raciocínio, em texto |
| **Sources** | "Usou 3 fontes" | Os links das fontes, que abrem em outra aba |
| **Task** | A tarefa no presente enquanto roda ("Isolando o servidor"), no passado ao terminar | As etapas, cada uma com o próprio status |

## Especificação

**Anatomia**

1. Trace: a pilha de linhas.
2. Linha: ícone, título e descrição lado a lado.
3. Ícone: o status da linha (decorativo, `aria-hidden="true"`).
4. Título: o texto da linha, cortado com reticências. Na etapa com erro, o título não é cortado: o título e o motivo quebram linha (corrigido em 21/12/2026).
5. Descrição (opcional): um dado curto depois do título, como o tempo ou a contagem, em números de largura fixa.
6. Gatilho: o botão que abre e fecha, com a linha e a seta no fim.
7. Conteúdo: o que aparece ao abrir, recuado e com uma linha vertical à esquerda (no início da leitura).

**Medidas**

| Item | Valor | Origem |
|---|---|---|
| Espaço entre linhas | 8px | `gap-2` |
| Espaço entre ícone, título e descrição | 8px | `gap-2` |
| Espaço entre a linha e a seta no gatilho | 4px | `gap-1` |
| Ícone e seta | 16px | `size-4` |
| Raio do gatilho (contorno de foco) | 8px | `rounded-md` |
| Conteúdo: distância da linha de cima | 8px em cima, 4px embaixo | `mt-2 mb-1` |
| Conteúdo: recuo da linha vertical | 7px, para a linha ficar no meio do ícone | `ms-[calc(--spacing(2)-1px)]` |
| Conteúdo: linha vertical | 1px, cor `border` | `border-s` |
| Conteúdo: espaço interno | 16px no início, 4px no fim | `ps-4 pe-1` |

**Cores**

| Peça | Estado | Token |
|---|---|---|
| Linha e gatilho | normal | texto `muted-foreground` |
| Linha e gatilho clicáveis | mouse em cima | texto `foreground` |
| Linha | `error` | texto `destructive-ink` (também no gatilho que tem uma linha com erro) |
| Linha | `pending` | texto `muted-foreground`, sem opacidade, e ícone de círculo vazio (decidido em 21/12/2026) |
| Título | `running` | brilho passando do `muted-foreground` ao `foreground`: o texto não cai abaixo de 4.5:1 em nenhum momento (corrigido em 21/12/2026) |
| Ícone de concluída | sem status | check em `success` (a cor vem do ícone que o produto põe; o código não pinta) |
| Conteúdo | todos | texto `muted-foreground` |

O gatilho recebe o contorno de foco do tema (`focus-ring`) no foco pelo teclado.

**Tipografia**

| Peça | Estilo |
|---|---|
| Linha | `text-body` (14/20px), no código `text-sm` |
| Conteúdo | 14px com entrelinha 1,625, no código `text-sm leading-relaxed` |

**Tempos**

| Momento | Valor |
|---|---|
| Abrir e fechar o conteúdo | a altura anima em 200ms |
| Seta ao abrir | gira 90°, em 150ms (a duração padrão do `transition-transform` do Tailwind) |

## Estados da linha

| Estado | Identificador | Como fica |
|---|---|---|
| Rodando | `running` | Título com brilho passando; ícone girando no Reasoning |
| Pendente | `pending` | Ícone de círculo vazio e texto em `muted-foreground`, sem transparência: a etapa ainda não começou (decidido em 21/12/2026). Sem ícone próprio, a linha pendente recebe o círculo vazio sozinha |
| Erro | `error` | Texto em `destructive-ink`, ícone de erro, e o motivo; o título e o motivo quebram linha em vez de cortar (corrigido em 21/12/2026) |
| Concluída | sem status | Ícone de check em `success` |

## Comportamento

- **Reasoning abre sozinho enquanto pensa e fecha ao terminar**, a não ser que a pessoa tenha aberto ou fechado.
- **Sources e Task começam fechados**, a não ser que haja erro numa etapa.
- A seta aponta para o lado da leitura e gira ao abrir; em telas da direita para a esquerda, ela inverte.
- Com "reduzir movimento", o brilho e o giro param.

## Acessibilidade

- A linha que abre é um botão com `aria-expanded`.
- O status nunca é só cor: sempre há ícone e texto.
- Nenhum estado usa opacidade no texto: pendente, rodando e erro ficam acima de 4.5:1 sobre o fundo (corrigido em 21/12/2026).

## Implementação React (@cit)

Arquivo: `registry/cit/ui/trace.tsx`, sobre o Collapsible do @cit.

| Parte | Componente |
|---|---|
| Trace | `Trace` |
| Linha | `TraceLine` (prop `status`: `running`, `pending` ou `error`) |
| Ícone | `TraceIcon` (sem `children` numa linha `pending`, renderiza o `CircleIcon` do Lucide) |
| Título | `TraceTitle` |
| Descrição | `TraceDescription` |
| Bloco que abre | `TraceCollapsible` (aberto controlado exige `open` e `onOpenChange` juntos) |
| Gatilho | `TraceCollapsibleTrigger` (a seta já vem dentro) |
| Conteúdo | `TraceCollapsibleContent` |

O erro usa `text-destructive-ink`, sem opacidade na descrição. Os recuos e a linha vertical usam classes lógicas (`ms`, `ps`, `pe`, `border-s`), para telas da direita para a esquerda.

## O que muda no código

Nada pendente.
