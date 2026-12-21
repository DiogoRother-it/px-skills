# Unsaved Guard

**Para que serve:** avisar a pessoa antes de fechar um Sheet ou um Dialog, ou de sair da página, quando ela mexeu e não salvou, para ela não perder o que digitou sem querer.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Um Sheet ou Dialog tem formulário e a pessoa pode fechar com alterações (X, Esc, clique fora, Cancelar) | O Sheet ou Dialog é só de leitura → nada, fecha direto |
| O que foi digitado daria trabalho refazer | A superfície salva sozinha a cada mudança → nada, não há o que perder |
| | É um filtro avançado no Sheet, que só vale com "Aplicar" → nada; fechar sem aplicar é o jeito de desistir |
| | É confirmar uma ação destrutiva escolhida pela pessoa (Excluir) → **Alert Dialog** com o texto da ação |
| | É um Popover com um campo → nada; se o conteúdo dá trabalho refazer, ele não deveria ser Popover (ver ficha do Popover) |

**Parecidos:** Guia 3 (sobreposições). O Unsaved Guard não é um componente visual próprio: ele **é um Alert Dialog** com texto pronto, ligado ao fechamento do Sheet ou do Dialog. As regras de aparência, botões e foco são as do Alert Dialog.

## Quando avisar

- **Avise só quando há alteração de verdade:** algum valor está diferente do que estava quando a superfície abriu. Abrir, passar pelos campos ou digitar e apagar até voltar ao original não conta.
- **Avise em qualquer pedido de fechar:** X do canto, Esc, clique fora e Cancelar no rodapé. Todos passam pelo mesmo aviso.
- **Não avise ao salvar.** Salvar com sucesso fecha direto, sem aviso. No erro de salvar, a superfície continua aberta, com o que foi digitado (Guia 8).
- **Não avise na abertura.** Abrir nunca pede confirmação.
- **Sair da página** com alterações (trocar de rota, voltar no navegador, fechar a aba) também avisa, com a mesma regra: só quando há alteração de fato (decidido em 17/12/2026). Vale para formulário de página inteira e para Sheet ou Dialog aberto. A troca de rota abre o mesmo aviso: "Descartar" segue para a outra página, e "Continuar editando" fica onde está. Fechar a aba e recarregar usam o aviso do próprio navegador. Cada aba do navegador tem o próprio aviso: alteração numa aba não avisa nas outras.

## Variantes

Uma só, um Alert Dialog pequeno (`sm`), com ícone de alerta, título, texto e dois botões. O que muda é a superfície que ele guarda:

| Superfície | Identificador | Onde o aviso aparece |
|---|---|---|
| Sheet | `sheet` (padrão) | Por cima do Sheet, que continua aberto |
| Dialog | `dialog` | No lugar do Dialog (troca) |

## Especificação

### Anatomia

1. **Ícone de alerta** (triângulo), num círculo.
2. **Título**.
3. **Texto**.
4. **Continuar editando**: botão Secundário.
5. **Descartar**: botão Perigo, por último, à direita.

### Medidas

As do Alert Dialog `sm` (ver a ficha do Alert Dialog). As medidas do código bastam, sem a tabela gerada pela `px-handoff` (decidido em 21/12/2026).

| Medida | Valor | Origem |
|---|---|---|
| Largura | do conteúdo, de 320px até 384px (no máximo a tela menos 16px de cada lado) | `min-w-80`, `max-w-[min(24rem,calc(100%-2rem))]` |
| Espaçamento interno | 24px | `p-6` |
| Entre as partes | 16px | `gap-4` |
| Raio | 12px | `rounded-lg` (`--radius` mais 4px) |
| Círculo do ícone | 48px, com 8px abaixo | `size-12`, `mb-2` |
| Ícone | 24px | `size-6` |
| Entre título e texto | 8px | `gap-2` |
| Entre os botões | 16px, lado a lado em duas colunas iguais | `gap-4`, grade de 2 colunas |

### Cores

| Parte | Token |
|---|---|
| Fundo do aviso | `--background`, borda `--border`, sombra `--shadow-modal` |
| Círculo do ícone | `--destructive` a 10% |
| Ícone | `--destructive` |
| Título | `--foreground` |
| Texto | `--muted-foreground` |
| Botões | os do Button Secundário e Perigo |

### Tipografia

- Título: `text-title-3` (18px, peso 600).
- Texto: `text-body` (14px).
- Botões: `text-label`.

## Conteúdo

O texto padrão já vem pronto, em pt-BR. **Use o padrão**; mude só quando o objeto ajuda a pessoa a decidir.

| Parte | Texto padrão |
|---|---|
| Título | "Descartar alterações?" |
| Texto | "Você tem alterações não salvas. Se sair agora, elas serão perdidas." |
| Botão de voltar | "Continuar editando" |
| Botão de descartar | "Descartar" |

- **Pode dizer o objeto**, se a superfície edita um item com nome: "Descartar as alterações do chamado 4521?".
- **"Continuar editando", não "Cancelar".** É a exceção à regra do Alert Dialog ("Cancelar se chama Cancelar"): aqui "Cancelar" seria ambíguo, porque a pessoa acabou de clicar num Cancelar para fechar.
- **"Descartar", nunca "Sim", "OK" ou "Sair".** O botão diz o que acontece com os dados.
- Sem "Salvar" no aviso. A pessoa volta com "Continuar editando" e salva pelo rodapé, onde a validação acontece.
- Primeira letra maiúscula, o resto minúsculo. Sem caixa alta e sem travessão.

## Posição

- **Botões: "Continuar editando" (Secundário) antes, "Descartar" (Perigo) por último, à direita.**
- **No Sheet:** o aviso abre **por cima** do Sheet, que continua aberto embaixo. É a única exceção à regra de um overlay por vez.
- **No Dialog:** o aviso **substitui** o Dialog (troca), como toda confirmação destrutiva dentro de Dialog. "Continuar editando" traz o Dialog de volta como estava, com o que foi digitado. Para isso, o que foi digitado precisa ser guardado fora do conteúdo do Dialog, que sai da tela enquanto o aviso está aberto.
- **No Responsive Dialog:** segue o Dialog no computador. No celular, o painel de baixo é um Sheet; o aviso abre por cima dele.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Sem alteração | Nenhum aviso; fechar fecha | A pessoa não mexeu, ou voltou ao original |
| Com alteração | O pedido de fechar é recusado e o aviso aparece | A pessoa mexeu e pediu para fechar |
| Aviso aberto | Alert Dialog com ícone, título, texto e botões | Até a pessoa escolher |
| Descartado | O aviso e a superfície fecham; nada é salvo | Clique em "Descartar" |
| De volta | O aviso fecha; a superfície continua com o que foi digitado | "Continuar editando" ou Esc |

## Comportamento

- **Foco inicial em "Continuar editando"**, o caminho seguro (regra do Alert Dialog).
- **Esc** fecha só o aviso e volta à edição. Esc de novo pede para fechar a superfície outra vez, e o aviso volta.
- **Clique fora do aviso** não faz nada: o aviso é um Alert Dialog e não fecha clicando fora.
- **"Descartar"** fecha o aviso e a superfície juntos. O foco volta para o elemento que abriu a superfície.
- **Repetir o pedido de fechar** com o aviso já aberto não abre outro aviso.
- **Todo pedido de abrir e fechar a superfície passa pelo aviso.** O botão que abre a superfície e o Cancelar do rodapé usam o mesmo caminho do X; um botão que fecha a superfície direto, por fora do aviso, pula o aviso.
- **Salvar** limpa o "tem alteração" antes de fechar, para não disparar o aviso.

## Responsivo

- Igual ao Alert Dialog `sm`: no celular ocupa a largura toda menos 16px de cada lado, e os dois botões ficam lado a lado, "Continuar editando" à esquerda e "Descartar" à direita.
- Área de toque de no mínimo 44px nos botões.

## Acessibilidade

- Título e texto são o nome e a descrição do aviso para o leitor de tela (`role="alertdialog"`, regra do Alert Dialog).
- O ícone é decorativo: o aviso fica dito no título e no botão "Descartar", nunca só na cor do ícone.
- Foco preso no aviso enquanto aberto. Ao voltar à edição, o foco volta ao ponto da superfície de onde a pessoa pediu para fechar.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Aviso ao fechar o Sheet de edição com um campo alterado | Fechar no clique fora e perder o que foi digitado |
| Fechar direto quando a pessoa não mexeu em nada | Aviso em todo fechamento, mesmo sem alteração |
| "Continuar editando" antes, "Descartar" (Perigo) à direita | "Sim" e "Não", ou "Descartar" à esquerda |
| Salvar que fecha sem aviso | Salvar que dispara "Descartar alterações?" |
| No Dialog, o aviso no lugar do Dialog | Aviso empilhado sobre o Dialog |
| Filtro avançado que fecha sem aviso | Aviso de descarte num filtro que ainda não foi aplicado |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/unsaved-guard.tsx`, com o hook `useUnsavedGuard` e o aviso `UnsavedChangesDialog` (um `AlertDialog` `size="sm"`, ícone `TriangleAlert` em `AlertDialogMedia` com `bg-destructive/10 text-destructive`, `AlertDialogCancel` e `AlertDialogAction variant="destructive"`).

**Alteração de fato:** `useIsDirty(valor, inicial?, isEqual?)` compara o valor atual com o inicial (o da primeira renderização, ou o `inicial` passado) e devolve o `dirty`. Tocar no campo, ou mudar e voltar ao que era, não conta. A comparação padrão é por valor (JSON).

**Fechar a aba:** o `useUnsavedGuard` liga o aviso do navegador (`beforeunload`) enquanto a superfície está aberta com alteração; `warnOnPageLeave: false` desliga. Para formulário de página inteira, sem Sheet nem Dialog, use `surface: "page"` (o aviso vale enquanto há alteração, sem depender de `open`) ou só `useBeforeUnloadGuard(dirty)`. O hook não guarda nada fora da aba (nem `localStorage`, nem `BroadcastChannel`): cada aba avisa sozinha.

**Troca de rota:** `guard.confirmLeave()` devolve uma promessa para o bloqueio de navegação do roteador. Sem alteração, `true` na hora; com alteração, abre o aviso e responde `true` com "Descartar" e `false` com "Continuar editando" ou Esc. No TanStack Router: `useBlocker({ shouldBlockFn: async () => !(await guard.confirmLeave()) })`.

**Foco ao voltar no Dialog:** com `surface: "dialog"`, o hook guarda a posição do elemento com foco quando a pessoa pede para fechar e, no "Continuar editando", devolve o foco ao mesmo ponto do Dialog que volta.

**Hook:** `useUnsavedGuard(dirty, { surface, warnOnPageLeave })`, com `surface` `"sheet"` (padrão), `"dialog"` ou `"page"`. Devolve `open`, `setOpen`, `onOpenChange`, `confirmOpen`, `setConfirmOpen`, `confirmDiscard` e `confirmLeave`; o `contentProps` sobra vazio e `@deprecated`, só para o spread antigo continuar compilando. O `onOpenChange` recusa o fechamento com `dirty` (chama `eventDetails.cancel()` do Base UI) e abre o aviso. Com `surface: "dialog"`, `open` fica `false` enquanto o aviso está aberto.

**Aviso:** `UnsavedChangesDialog` com `open`, `onOpenChange`, `onDiscard` e os textos `title`, `description`, `cancelLabel` e `discardLabel`.

```tsx
const dirty = useIsDirty(formulario, registro)
const guard = useUnsavedGuard(dirty)
<Button onClick={() => guard.setOpen(true)}>Editar</Button>
<Sheet open={guard.open} onOpenChange={guard.onOpenChange}>
  <SheetContent>…</SheetContent>
</Sheet>
<UnsavedChangesDialog
  open={guard.confirmOpen}
  onOpenChange={guard.setConfirmOpen}
  onDiscard={guard.confirmDiscard}
/>
```

Três regras de montagem, sem as quais o aviso é pulado em silêncio:

- **Gatilho:** abra com `guard.setOpen(true)` num `Button` comum. O `SheetTrigger` e o `DialogTrigger` abrem por fora do controle do aviso.
- **Cancelar do rodapé:** `SheetClose`/`DialogClose`, ou `onClick={() => guard.onOpenChange(false)}`. Um botão que chama `guard.setOpen(false)` fecha direto e pula o aviso.
- **Salvar:** limpe o `dirty` antes de `setOpen(false)`.

No Dialog, use `useUnsavedGuard(dirty, { surface: "dialog" })` e guarde o estado do formulário fora do `DialogContent`, que desmonta enquanto o aviso está na tela.

## O que muda no código

Nada pendente.
