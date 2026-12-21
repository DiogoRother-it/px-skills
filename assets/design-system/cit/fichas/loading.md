# Loading

**Para que serve:** mostrar, com um anel que gira, que uma área pequena está esperando o sistema, quando não há forma de conteúdo para imitar nem andamento para medir. É o nome novo do antigo spinner.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Espera curta numa área pequena, sem forma para imitar (Guia 8) | O conteúdo que carrega tem forma conhecida (lista, card, tabela, detalhe) → **Skeleton** (Guia 8) |
| As opções de um Select ou de um Combobox ainda não chegaram do servidor: o Loading entra dentro da lista (decidido em 17/12/2026) | A requisição foi disparada por um botão (salvar, enviar, aprovar) → **Button** no estado carregando (Guia 8) |
| | A operação tem andamento conhecido (envio de arquivo, importação) → **Progress** (Guia 8) |
| | A pessoa trocou de página → **Page Progress** (Guia 8) |
| | A tela recarrega dados que já estão nela → **Refresh Status** (Guia 8) |
| | A tela inteira está esperando → Skeleton só nas partes que carregam, nunca Loading em tela inteira (Guia 8, ficha do Skeleton) |
| | O conteúdo de um Sheet ou Dialog vem do servidor → **Skeleton** no corpo (Guia 8) |

**Parecidos:** Guia 8 (feedback, tabela "qual carregamento usar quando"). Padrão Loading State da documentação antiga.

## Qual usar

A escolha é pela **forma** do conteúdo e por **quem disparou** a espera (Guia 8):

| Situação | Use |
|---|---|
| Dá para desenhar o que vem | Skeleton |
| A pessoa clicou num botão que chama o servidor | Button com carregando |
| O andamento é conhecido | Progress |
| Nada disso, e a área é pequena | **Loading** |

**Até 300ms, nada aparece** (padrão Loading State). O Loading só entra se a espera passar disso, para não piscar. O que já está na tela nunca some enquanto o novo carrega.

## Variantes e tamanhos

**Forma**

| Forma | Identificador | Quando usar |
|---|---|---|
| Na linha | `inline` (padrão) | Dentro da área que espera: a lista de um Select, um bloco pequeno, ao lado de um texto |
| Tela inteira | `fullscreen` | Sai do DS (decidido em 18/12/2026). Carregamento de página é o Page Progress com o Skeleton; ação que bloqueia a tela é o botão em carregamento ou um Dialog. Continua funcionando no código até a próxima versão maior (regra de saída do @cit); não use em tela nova |

**Tamanhos**

| Tamanho | Anel | Identificador | Quando usar |
|---|---|---|---|
| Pequeno | 16px | `sm` | Dentro de controle e de lista: a lista do Select e do Combobox, ao lado de um texto de 14px |
| Médio | 24px | `md` (padrão) | Área pequena sem texto em volta |
| Grande | 48px | `lg` | Só no centro de uma área vazia grande (um painel ou um card inteiro) que ainda não tem forma para o Skeleton (decidido em 18/12/2026) |

Os tamanhos saem da escala de ícones (16, 20 e 24) de propósito: o anel é um sinal de progresso, não um ícone de interface.

## Especificação

**Anatomia**

1. **Contêiner:** a região de anúncio, que segura o anel e o texto.
2. **Anel:** o ícone de carregamento do Lucide (um anel com uma abertura), girando.
3. **Texto** (opcional): o que está carregando, ao lado do anel. Sem texto na tela, um texto só para o leitor de tela diz "Carregando".
4. **Véu** (só `fullscreen`, que sai do DS): cobre a tela, com o anel e o texto no centro, em coluna.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Anel `sm` | 16px | tamanho do ícone |
| Anel `md` | 24px | tamanho do ícone |
| Anel `lg` | 48px | tamanho do ícone |
| Espaço entre anel e texto, `inline` | 8px | `gap-2` |
| Espaço entre anel e texto, `fullscreen` | 16px | `gap-4` |
| Véu, `fullscreen` | a tela toda | `fixed inset-0` |
| Desfoque do véu | 8px | `backdrop-blur-sm` |
| Camada do véu | 50 | `z-50` (`--z-overlay`) |

**Cores**

| Parte | Token |
|---|---|
| Anel | `--primary` |
| Texto | `--muted-foreground` |
| Véu (`fullscreen`) | `--background` a 80% |

**Tipografia**

Texto em `text-label` (14/20px, peso 500); no código está como `text-sm font-medium`, com os mesmos valores.

**Tempos**

| O quê | Valor |
|---|---|
| Atraso antes de aparecer | 300ms (padrão Loading State). Quem cuida é a área que espera |
| Giro | `animate-spin` do Tailwind: uma volta por segundo, contínuo |
| Movimento reduzido | anel parado |

## Conteúdo

- **Texto opcional, curto, dizendo o que carrega**, com reticências: "Carregando opções…" (ficha do Select). Sem verbo de desculpa, sem "Aguarde".
- **Sem texto na tela**, o leitor de tela ouve "Carregando". O texto pode ser trocado e vem em pt-BR por padrão.
- Primeira letra maiúscula, o resto minúsculo. Sem caixa alta.
- Sem percentual: o Loading não mede andamento. Se o andamento é conhecido, é Progress.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Parado | Nada na tela | Espera de até 300ms, ou nada esperando |
| Girando | O anel gira, com o texto ao lado se houver | A espera passou de 300ms |
| Movimento reduzido | O anel fica parado, sem girar: sem animação, só o estado. O texto e o anúncio continuam | Movimento reduzido ligado no sistema ou no painel de acessibilidade |

**Erro:** o Loading dá lugar à mensagem de erro (dentro da lista, a do Select ou do Combobox; numa área, o Alert com "Tentar novamente"). Nunca gira para sempre.

O Loading não tem hover, foco nem desabilitado: ele não é interativo.

## Comportamento e teclado

- **Aparece só depois de 300ms** de espera e fica até o dado chegar, sem sumir e voltar.
- **Quando o dado chega**, ele entra no lugar do Loading de uma vez, sem animação de troca.
- **O que já está na tela não vira Loading** quando a pessoa interage. Para atualizar dados que já estão na tela, use o Refresh Status.
- **Nenhuma animação em repetição além do giro**, que é carregamento (decisão 21).
- Teclado: o Loading não recebe foco. Se a pessoa estava com o foco num item que recarregou, o foco volta para um lugar que continua na tela.

## Responsivo

Igual em toda largura. O `inline` segue a área em que está; o `fullscreen` cobre a tela.

## Acessibilidade

- **O contêiner é uma região de anúncio** (`role="status"`, `aria-live="polite"`), com o nome do texto visível ou, sem texto, "Carregando".
- **Um anúncio por área.** Se a área que espera já anuncia (a região do Skeleton, a lista do Select), o Loading de dentro não anuncia de novo.
- **Anuncia o início e nada no fim**, a não ser que o resultado mude o que a pessoa deve fazer (o mesmo do Skeleton e do Guia 8).
- O anel é decorativo; quem fala é a região.
- **Movimento reduzido** (sistema ou painel de acessibilidade, `data-a11y-motion="reduce"`): o anel para (decisão 21).
- **Status nunca só pela animação:** quem não vê o anel ouve o anúncio.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Carregando opções…" com o anel pequeno dentro da lista do Select | Lista vazia sem nenhum sinal enquanto as opções chegam |
| Skeleton com a forma da tabela | Loading no meio da tela no lugar da tabela |
| Button carregando no Salvar | Loading ao lado do botão Salvar |
| Deixar a espera curta passar sem nada | Anel que pisca a cada clique |
| Erro com "Tentar novamente" quando falha | Anel girando para sempre |
| Progress no envio de arquivo, com o andamento | Loading numa operação que tem percentual |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/loading.tsx`. Exporta `Loading`, sobre o ícone `Loader2` do Lucide (o mesmo do Button).

| Prop | Parte da regra |
|---|---|
| `size` | `sm` (16), `md` (24, padrão) ou `lg` (48) |
| `fullscreen` | a forma `fullscreen` (padrão `false`). `@deprecated`: sai do DS, continua funcionando até a próxima versão maior |
| `delay` | a espera antes de aparecer, em ms (padrão 300; `0` mostra na hora) |
| `announce` | a região de anúncio (padrão `true`); `false` quando a área em volta já anuncia |
| `label` | o texto ao lado do anel; também vira o nome acessível |
| `srLabel` | o texto só para o leitor de tela quando não há `label` (padrão "Carregando") |
| `className` | ajustes de posição na forma `inline` |

```tsx
<Loading size="sm" label="Carregando opções…" />
```

O que o React já faz sozinho:
- Só aparece depois do `delay` (300ms); antes disso não desenha nada.
- O contêiner tem `role="status"` e `aria-live="polite"` e nasce vazio; o texto (o `label` ou, sem ele, o `srLabel` em `sr-only`) entra depois do `delay`, e o leitor de tela anuncia. Com `announce={false}`, sem a região.
- O `fullscreen` (que sai do DS) usa a camada `--z-overlay`. Enquanto o véu está na tela, o resto da página fica `inert`: o Tab e o leitor de tela não alcançam o que está atrás.
- O anel tem `animate-spin motion-reduce:animate-none`; o painel de acessibilidade para o giro pelo `accessibility.css`.
- A lista do Select, do Combobox e do Multi-select monta o próprio anel de 16px (`Loader2` com `animate-spin`), sem usar este componente. O resultado é o mesmo do `Loading` `sm` com `announce={false}` (a lista já anuncia); trocar pelo componente é só limpeza de código, sem mudança para quem usa.

## O que muda no código

Nada pendente.
