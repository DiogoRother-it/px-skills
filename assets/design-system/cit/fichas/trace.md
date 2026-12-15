# Trace

**Para que serve:** o que a IA fez para responder, em linhas que abrem e fecham: o raciocínio, as fontes e as tarefas do agente.
**Status:** `beta` · **Código:** `registry/cit/ui/trace.tsx` · **Base:** AI Elements do shadcn, ajustado ao DS

É a base de três blocos:

| Bloco | Título da linha | Conteúdo ao abrir |
|---|---|---|
| **Reasoning** | "Pensando" enquanto pensa; "Pensou por 4 s" ao terminar | O raciocínio, em texto |
| **Sources** | "Usou 3 fontes" | Os links das fontes, que abrem em outra aba |
| **Task** | A tarefa no presente enquanto roda ("Isolando o servidor"), no passado ao terminar | As etapas, cada uma com o próprio status |

## Estados da linha

| Estado | Nome no código | Como fica |
|---|---|---|
| Rodando | `running` | Título com brilho passando; ícone girando no Reasoning |
| Pendente | `pending` | Mais claro: a etapa ainda não começou |
| Erro | `error` | Texto em `destructive-ink`, ícone de erro, e o motivo |
| Concluída | sem status | Ícone de check em `success` |

## Comportamento

- **Reasoning abre sozinho enquanto pensa e fecha ao terminar**, a não ser que a pessoa tenha aberto ou fechado.
- **Sources e Task começam fechados**, a não ser que haja erro numa etapa.
- A seta aponta para o lado da leitura e gira ao abrir; em telas da direita para a esquerda, ela inverte.
- Com "reduzir movimento", o brilho e o giro param.

## Acessibilidade

- A linha que abre é um botão com `aria-expanded`.
- O status nunca é só cor: sempre há ícone e texto.

## O que muda no código

- Erro passou de `text-destructive` para `destructive-ink`; a descrição saiu da opacidade de 70% (contraste baixo).
- Classes físicas viraram lógicas (`ms`, `ps`, `border-s`) para telas da direita para a esquerda.
