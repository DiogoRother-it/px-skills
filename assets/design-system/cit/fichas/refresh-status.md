# Refresh Status

**Para que serve:** avisar, de forma discreta, que a tela está recarregando dados em segundo plano sem apagar o que já está nela: "Atualizando…" e depois "Atualizado às 16:42".
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A tela recarrega sozinha (a cada tantos segundos, ou ao voltar para a aba) e o conteúdo antigo continua valendo | Primeira carga, sem nada na tela → **Skeleton** (Guia 8) |
| A pessoa pediu para atualizar uma lista ou um painel que já está na tela | A pessoa disparou uma ação que grava (salvar, aprovar) → **Button** no estado carregando (Guia 8) |
| Painel, fila ou lista em que importa saber de quando é o dado | Troca de página → **Page Progress** (Guia 8) |
| | Ação demorada sobre vários itens → **Batch Toast** (Guia 8) |

**Parecidos:** Guia 8 (tabela "qual carregamento usar quando"). Padrão Loading State: "conteúdo já carregado não deve ser substituído por loading ao interagir".

## Variantes e tamanhos

Uma só, em texto de 12px.

## Especificação

**Anatomia**

1. **Ícone:** anel pequeno enquanto atualiza; ícone de alerta no erro. Nenhum ícone depois de atualizar.
2. **Texto:** "Atualizando…", "Atualizado às 16:42" ou o erro.
3. **Tentar novamente** (só no erro, quando a tela sabe tentar de novo): botão Link, tamanho `xs`.

Fica numa linha, à direita do título da seção que atualiza (decidido em 17/12/2026).

**Medidas**

| Medida | Valor | Origem |
|---|---|---|
| Altura mínima | 24px | `min-h-6` |
| Espaço entre ícone, texto e botão | 8px | `gap-2` |
| Ícones (anel e alerta) | 16px | `size-4` |
| Tentar novamente | Button `link` `xs` (24px de altura), sem padding lateral | `h-6`, `px-0` |
| Padding e raio | nenhum | |

**Cores por estado**

| Estado | Ícone | Texto |
|---|---|---|
| Atualizando | `--muted-foreground` | `--muted-foreground` |
| Atualizado | sem ícone | `--muted-foreground` |
| Erro | `--destructive-ink` | `--destructive-ink` |

**Tipografia**

12px, peso 400 (`text-xs`, o mesmo que `text-body-sm`).

**Tempos e limites**

- O anel gira só enquanto atualiza (`animate-spin` do Tailwind, 1 volta por segundo); parado com movimento reduzido.
- A hora sai em hora e minuto, com dois dígitos, no idioma da tela.
- A frequência da atualização automática é de quem usa; o componente não a define.

## Conteúdo

- **Atualizando:** "Atualizando…", com reticências.
- **Atualizado:** "Atualizado agora há pouco" até 1 minuto depois da atualização; depois disso, "Atualizado às 16:42", hora e minuto no idioma da tela (decidido em 17/12/2026). O formato da hora pode ser trocado.
- **Erro:** "Não foi possível atualizar", e "Tentar novamente".
- Todo texto pode ser trocado, em pt-BR por padrão.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Sem informação | Nada | Antes da primeira atualização, sem a hora da última |
| Atualizando | Anel pequeno e "Atualizando…", em `muted-foreground` | Enquanto recarrega |
| Atualizado | "Atualizado agora há pouco" até 1 minuto, depois "Atualizado às 16:42", em `muted-foreground` | Depois de atualizar, com a hora da última |
| Erro | Ícone de alerta e "Não foi possível atualizar", em `destructive-ink`, e "Tentar novamente" | A atualização falhou. O conteúdo antigo continua na tela |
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

- **O início e o fim não são anunciados**, nem quando a pessoa pediu para atualizar, para a tela não falar sem parar (decidido em 17/12/2026). Só o erro é anunciado, como alerta (`role="alert"`).
- **Status nunca só por cor:** o erro tem ícone e texto; o atualizando tem o anel e o texto.
- O anel e o ícone ficam escondidos do leitor de tela; o texto diz tudo.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Atualizando…" pequeno à direita do título da seção, com a lista à vista | Trocar a lista por Skeleton a cada atualização |
| "Atualizado às 16:42" depois | Toast "Lista atualizada" a cada atualização automática |
| Erro com "Tentar novamente", com o conteúdo antigo na tela | Apagar a lista porque a atualização falhou |
| Anel pequeno e cinza | Loading grande ou em tela inteira para atualizar |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/refresh-status.tsx`. Exporta `RefreshStatus`.

| Prop | Parte da regra |
|---|---|
| `refreshing` | está atualizando |
| `updatedAt` | a hora da última atualização (`Date` ou número) |
| `error` | a última atualização falhou |
| `onRetry` | liga o "Tentar novamente" no erro |
| `refreshingLabel`, `updatedLabel`, `errorLabel`, `retryLabel` | os textos (ADR-0014), padrões em pt-BR |
| `locale`, `formatTime` | idioma da hora (padrão "pt-BR") e formatador próprio |
| `announce` | anuncia o início e o fim (padrão: só o erro) |

- A hora padrão sai de `Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit" })`.
- O anel é o `Loader2` do lucide com `animate-spin motion-reduce:animate-none`; o botão é `<Button variant="link" size="xs" className="px-0">`.

```tsx
<RefreshStatus refreshing={atualizando} updatedAt={ultimaVez} error={falhou} onRetry={atualizar} />
```

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Anúncio ao leitor de tela:** o código tem a opção `announce`, que liga o anúncio do início e do fim. Como o início e o fim não são anunciados, a opção sai.
- **"Agora há pouco":** o código mostra sempre a hora. Passa a mostrar "Atualizado agora há pouco" até 1 minuto depois da atualização.
- **Data de outro dia:** só a hora ("Atualizado às 16:42"), mesmo quando a última atualização foi em outro dia. *Decidido em 17/12/2026: "Atualizado ontem às 16:42"; antes de ontem, "Atualizado em 12/12 às 16:42".*
