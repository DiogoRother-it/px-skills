# Batch Toast

**Para que serve:** mostrar o andamento de uma ação demorada sobre vários itens num aviso que segue em segundo plano ("Fechando 48 chamados… 12 de 48"), com Cancelar quando a ação permite, e o resultado no fim, com sucesso, falha e o link para ver as falhas.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Ação em lote que leva mais que alguns segundos (fechar, reatribuir, exportar vários itens) | Ação sobre um item só, que responde rápido → **Button** no estado carregando e o Toast do resultado (Guia 8) |
| A pessoa pode continuar trabalhando enquanto a ação roda | A pessoa precisa esperar o fim para seguir (o resultado muda a tela em que ela está) → **Button** no estado carregando na superfície da ação |
| O servidor informa quantos itens já foram processados | Sem andamento conhecido → Toast do resultado no fim, sem barra (nunca progresso falso) |
| | Envio de um arquivo, com andamento → **Progress** no próprio campo (Upload) |

**Parecidos:** Guia 8 (tabela "qual carregamento usar quando"), Toast, barra de seleção da Table (de onde a ação em lote parte).

## Variantes e tamanhos

Uma só, na largura do Toast.

## Especificação

**Anatomia**

Em andamento:
1. **Título:** o que está acontecendo, com o total ("Fechando 48 chamados…").
2. **Andamento:** "12 de 48" e a barra do Progress, determinada.
3. **Cancelar** (só quando a ação permite): botão Secundário `sm`, à direita.

Resultado:
1. **Ícone e título** do Toast: sucesso, aviso (parte falhou), erro (tudo falhou) ou ícone de X (cancelado).
2. **Contagem:** "46 com sucesso e 2 com falha".
3. **Ver falhas** (só com falha): botão Link `xs`.
4. **Fechar** (só com falha): botão só com ícone, com tooltip.

**Medidas**

| Medida | Valor | Origem |
|---|---|---|
| Superfície, ícone, título, largura e posição | as do Toast do @cit (topo à direita) | Toast |
| Ícone do resultado | 20px | `size-5` do Toast |
| Espaço acima do andamento | 8px | `mt-2` |
| Espaço entre "12 de 48" e a barra | 8px | `gap-2` |
| Barra | 8px de altura, raio total, na largura do aviso | Progress (`h-2 rounded-full`) |
| Cancelar | 32px de altura | Button `secondary` `sm` (`h-8`) |
| Espaço entre a contagem e "Ver falhas" | 4px | `gap-1` |
| Ver falhas | 24px de altura, sem padding lateral | Button `link` `xs` |
| Fechar | 24px | Button `ghost` `icon-xs` |

**Cores por estado**

| Parte | Token |
|---|---|
| "12 de 48" e contagem do resultado | `--muted-foreground` |
| Barra: trilho | `--primary` a 20% |
| Barra: preenchido | `--primary` |
| Ícone do resultado: sucesso, informação, aviso, erro | preenchido em `--success`, `--info`, `--warning`, `--destructive` (do Toast) |

**Tipografia**

Título e textos: os do Toast. "12 de 48" com algarismos de largura fixa (`tabular-nums`), para o número não tremer. O tamanho do título e da descrição não é definido no Batch Toast; vem do Toast.

**Tempos e limites**

| O quê | Valor |
|---|---|
| Andamento | fica até terminar (sem tempo para sumir) |
| Resultado sem falha | some no tempo do Toast (4s) |
| Resultado com falha, ou tudo falhou | fica até a pessoa fechar |
| Barra | anda só quando o número muda; de 0 a 100% conforme feitos sobre o total |

## Conteúdo

- **Título do andamento:** verbo no gerúndio, o total e a entidade: "Fechando 48 chamados…". Quem chama escreve.
- **Andamento:** "12 de 48".
- **Resultado:** título padrão genérico ("Ação concluída", "Ação concluída com falhas", "Não foi possível concluir a ação", "Ação cancelada"); prefira o título específico ("46 chamados fechados").
- **Contagem:** "46 com sucesso e 2 com falha"; sem falha, "48 com sucesso".
- Todo texto pode ser trocado, em pt-BR por padrão.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Em andamento | Título, "12 de 48" e a barra; Cancelar se a ação permite. Fica até terminar | No início e a cada número novo |
| Cancelando | Título vira "Cancelando…", o Cancelar mostra o carregando do Button e não aceita outro clique | Depois do clique em Cancelar, até quem chama informar o fim |
| Tudo certo | Toast de sucesso com a contagem; some sozinho no tempo do Toast | Fim sem falha |
| Parte falhou | Toast de aviso com a contagem, "Ver falhas" e Fechar; fica até a pessoa fechar | Fim com sucesso e falha |
| Tudo falhou | Toast de erro com a contagem, "Ver falhas" e Fechar; fica até a pessoa fechar | Fim sem nenhum sucesso |
| Cancelado | Toast com ícone de X e a contagem do que chegou a ser feito (decidido em 17/12/2026) | Fim depois de cancelar |

## Comportamento

- **Segue em segundo plano:** o aviso não bloqueia a tela; a pessoa continua trabalhando.
- **Um aviso por ação**, atualizado no lugar: o andamento e o resultado usam o mesmo aviso.
- **Um lote por vez:** só uma ação em lote roda de cada vez (decidido em 17/12/2026).
- **Esconder o andamento:** a pessoa pode esconder o aviso em andamento; a ação segue, e o andamento volta a aparecer no sino das notificações (decidido em 17/12/2026).
- **A barra só anda com o dado real** (o número que o servidor informou). Nunca progresso falso.
- **Cancelar** pede a parada e mostra "Cancelando…" até quem chama informar o fim como cancelado, com o que chegou a ser feito.
- **Ver falhas** fecha o aviso e abre a lista das falhas (num Sheet ou filtrando a tabela).
- **Nenhuma animação em repetição:** sem anel girando no andamento; quem mostra o movimento é a barra, que só anda quando o número muda.

Teclado: Tab chega a Cancelar, Ver falhas e Fechar.

## Responsivo

Segue o Toast: no topo à direita; no celular, na largura da tela.

## Acessibilidade

- **O leitor de tela ouve o título no início e o resultado no fim**, pela região de anúncio do Toast. O "12 de 48" e a barra ficam escondidos dele (`aria-hidden`), para ele não ler cada número.
- **Status nunca só por cor:** o resultado tem ícone e texto com a contagem.
- **Com falha, o aviso não some sozinho:** fica até a pessoa fechar (decidido em 17/12/2026), porque o link "Ver falhas" não pode desaparecer antes de a pessoa chegar a ele. Fechar é botão só com ícone, com tooltip.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Fechando 48 chamados…" com "12 de 48" | "Processando…" sem dizer o quê nem quanto |
| Um aviso que vira o resultado | Um Toast novo a cada item processado |
| "46 chamados fechados" e "2 com falha", com "Ver falhas" | "Concluído" escondendo as falhas |
| Cancelar só quando o servidor sabe parar | Cancelar que some com o aviso e deixa a ação rodando |
| Barra que anda com o número real | Barra que anda sozinha no tempo |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/batch-toast.tsx`. Exporta a função `batchToast` e `DEFAULT_BATCH_TOAST_LABELS`, sobre o `sonner` do @cit. Precisa do `<Toaster />` do @cit montado no app.

| Opção de `batchToast()` | Parte da regra |
|---|---|
| `title` | o título do andamento |
| `total` | quantos itens |
| `onCancel` | liga o Cancelar |
| `id` | id do aviso no `sonner` |
| `labels` | troca os textos (`progress`, `cancel`, `cancelling`, `doneTitle`, `partialTitle`, `failedTitle`, `cancelledTitle`, `summary`, `viewFailures`, `close`) |

| Método devolvido | Parte da regra |
|---|---|
| `update(feitos)` | atualiza o andamento |
| `finish({ succeeded, failed, cancelled, title, description, onViewFailures })` | troca o andamento pelo resultado; `onViewFailures` liga o "Ver falhas" |
| `dismiss()` | tira o aviso; a ação não para |

- O andamento usa `duration: Infinity`; o resultado com falha também. O resultado sem falha usa o `duration` do `Toaster` (4000ms).
- Cancelar é `<Button variant="secondary" size="sm" loading={cancelando}>`; Ver falhas, `<Button variant="link" size="xs" className="px-0">`; Fechar, `<Button variant="ghost" size="icon-xs" tooltip="Fechar">`.

```tsx
const lote = batchToast({ title: "Fechando 48 chamados…", total: 48, onCancel })
lote.update(12)
lote.finish({ succeeded: 46, failed: 2, onViewFailures: abrirFalhas })
```

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Esconder o andamento:** o aviso em andamento não tem como ser escondido. Passa a ter, e o andamento escondido volta a aparecer no sino das notificações.
- **Ícone do cancelado:** o código usa o ícone de informação. Passa a usar o ícone de X.
- **Vários lotes ao mesmo tempo:** cada um tem o seu aviso, empilhado pelo `sonner`. Passa a ser um lote por vez.
- **Barra de contagem regressiva do Toast** descrita em `ds-components_v4.md`: o CSS dela não está no tema do @cit, então o resultado de sucesso some sem a barra.
