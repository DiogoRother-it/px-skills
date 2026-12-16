# Refresh Status

**Para que serve:** avisar, de forma discreta, que a tela está recarregando dados em segundo plano sem apagar o que já está nela: "Atualizando…" e depois "Atualizado às 16:42".
**Status:** `beta` · **Código:** `registry/cit/ui/refresh-status.tsx` (`RefreshStatus`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A tela recarrega sozinha (a cada tantos segundos, ou ao voltar para a aba) e o conteúdo antigo continua valendo | Primeira carga, sem nada na tela → **Skeleton** (Guia 8) |
| A pessoa pediu para atualizar uma lista ou um painel que já está na tela | A pessoa disparou uma ação que grava (salvar, aprovar) → **Button** com `loading` (Guia 8) |
| Painel, fila ou lista em que importa saber de quando é o dado | Troca de página → **Page Progress** (Guia 8) |
| | Ação demorada sobre vários itens → **Batch Toast** (Guia 8) |

**Parecidos:** Guia 8 (tabela "qual carregamento usar quando"). Padrão Loading State: "conteúdo já carregado não deve ser substituído por loading ao interagir".

## Anatomia

1. **Ícone:** anel pequeno (16px) enquanto atualiza; ícone de alerta no erro. Nenhum ícone depois de atualizar.
2. **Texto:** "Atualizando…", "Atualizado às 16:42" ou o erro.
3. **Tentar novamente** (só no erro, quando há `onRetry`): botão Link, tamanho `xs`.

Fica numa linha, perto do título da área que atualiza ou na barra acima da lista.

## Variantes e tamanhos

Uma só, em texto de 12px.

## Conteúdo

- **Atualizando:** "Atualizando…", com reticências.
- **Atualizado:** "Atualizado às 16:42", hora e minuto no idioma (`locale`). Para outro formato, `formatTime`.
- **Erro:** "Não foi possível atualizar", e "Tentar novamente".
- Todo texto é prop, em pt-BR por padrão.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Sem informação | Nada | Antes da primeira atualização, sem `updatedAt` |
| Atualizando | Anel pequeno e "Atualizando…", em `muted-foreground` | `refreshing` ligado |
| Atualizado | "Atualizado às 16:42", em `muted-foreground` | Depois de atualizar, com `updatedAt` |
| Erro | Ícone de alerta e "Não foi possível atualizar", em `destructive-ink`, e "Tentar novamente" | `error` ligado. O conteúdo antigo continua na tela |
| Movimento reduzido | O anel fica parado | Movimento reduzido ligado no sistema |

## Comportamento

- **Não bloqueia a interação:** a pessoa continua lendo, rolando e clicando no conteúdo antigo enquanto atualiza.
- **O conteúdo antigo fica até o novo chegar**, e o novo entra no lugar de uma vez. Nada de Skeleton, nem `aria-busy` na área.
- **Erro na atualização não apaga o conteúdo:** o que está na tela fica, com o aviso de erro e "Tentar novamente".
- O anel é pequeno e cinza, e só gira enquanto atualiza.

Teclado: só o "Tentar novamente" recebe foco.

## Responsivo

Igual em toda largura. Se não couber ao lado do título, desce para a linha de baixo.

## Acessibilidade

- **Por padrão, só o erro é anunciado** (como alerta), para uma tela que atualiza sozinha não falar sem parar. Com `announce`, a região de anúncio também diz "Atualizando…" e "Atualizado às 16:42". *Espera decisão da UX: quando ligar o anúncio.*
- **Status nunca só por cor:** o erro tem ícone e texto; o atualizando tem o anel e o texto.
- O anel e o ícone ficam escondidos do leitor de tela; o texto diz tudo.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Atualizando…" pequeno ao lado do título, com a lista à vista | Trocar a lista por Skeleton a cada atualização |
| "Atualizado às 16:42" depois | Toast "Lista atualizada" a cada atualização automática |
| Erro com "Tentar novamente", com o conteúdo antigo na tela | Apagar a lista porque a atualização falhou |
| Anel pequeno e cinza | Loading grande ou em tela inteira para atualizar |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: texto de 12px em `muted-foreground`; ícones de 16px; 8px entre ícone, texto e botão; altura mínima de 24px; erro em `destructive-ink`; "Tentar novamente" é o Button Link `xs`.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Anúncio ao leitor de tela:** só o erro, por padrão. *Espera decisão da UX: anunciar o início e o fim quando a pessoa pediu para atualizar.*
- **Data:** só a hora ("Atualizado às 16:42"), mesmo quando a última atualização foi em outro dia. *Espera decisão da UX: texto para outro dia ("Atualizado ontem às 16:42") e para "agora há pouco".*
- **Posição** na tela (ao lado do título ou na barra acima da lista): *espera decisão da UX.*
