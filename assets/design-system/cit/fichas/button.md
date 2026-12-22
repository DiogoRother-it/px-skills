# Button

**Para que serve:** executar uma ação na tela, como salvar, enviar, filtrar ou abrir um painel.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa precisa executar uma ação clara | A ação leva a outra página → **Link** (Guia 5) |
| A ação tem efeito na tela ou no servidor | É ligar ou desligar algo com efeito imediato → **Switch** (Guia 2) |
| | São várias ações sobre um item → **Dropdown Menu** (Guia 4) |
| | É a ação principal com variações dela → **Split Button** (Guia 4) |

**Parecidos:** Guias 4 (ações agrupadas), 5 (ir ou fazer) e 8 (carregamento no botão).

## Variantes

| Variante | Identificador | Quando usar |
|---|---|---|
| Primário | `default` | A ação principal da tela ou da superfície. **Uma por contexto** |
| Secundário | `secondary` | Ações de apoio ao lado da primária: Cancelar, Voltar, Exportar |
| Perigo | `destructive` | O botão que **confirma** uma exclusão ou ação irreversível, dentro do Alert Dialog |
| Perigo secundário | `destructive-secondary` | Excluir, Remover ou Desvincular quando não é a ação principal da superfície (rodapé de gaveta, linha de tabela) |
| Fantasma | `ghost` | Ações discretas e repetidas: barra de ferramentas, botões só com ícone em linha |
| Link | `link` | Ação de baixo destaque dentro de um texto ou ao lado de um campo ("Limpar filtros", "Ver mais"). Não navega: para isso, use o Link |

`outline`, `tertiary` e `primary` não fazem parte do DS. `outline` é igual ao Secundário; `tertiary` virou Link; `primary` nunca existiu (use o padrão).

## Tamanhos

| Tamanho | Altura | Identificador | Quando usar |
|---|---|---|---|
| Denso | 24 | `xs` | Só dentro de linha de tabela, chip ou campo |
| Pequeno | 32 | `sm` | Barras de ferramentas, filtros, cabeçalho de card |
| Médio | 40 | `default` (padrão) | Formulários, rodapés de superfície, cabeçalho de página |
| Grande | 48 | `lg` | Ação principal isolada em tela vazia ou de entrada |

**Só com ícone** é um formato, não uma variante: qualquer variante nos tamanhos `icon-xs` (24), `icon-sm` (32), `icon` (40) e `icon-lg` (48), quadrado. Nesses tamanhos o tooltip é obrigatório.

## Especificação

**Anatomia**

1. Contêiner: o botão, com fundo, borda e raio da variante.
2. Ícone no início (opcional): reforça a ação.
3. Rótulo: o texto da ação; no carregamento de nível 2, o texto da fase.
4. Ícone no fim (opcional): indica direção. É também onde entram o anel de carregamento e o check de sucesso.
5. Área de toque (abaixo de 768px): invisível, centrada no botão, com no mínimo 44 × 44px.
6. Região de anúncio (opcional): fora do botão, só para o leitor de tela.

**Medidas por tamanho**

| Identificador | Altura | Padding lateral | Gap ícone e rótulo | Raio | Ícone | Fonte |
|---|---|---|---|---|---|---|
| `xs` | 24px (`h-6`) | 8px (`px-2`) | 4px (`gap-1`) | 8px (`rounded-md` = `--radius`) | 12px (`size-3`) | 12px peso 500 (`text-xs`) |
| `sm` | 32px (`h-8`) | 16px (`px-4`) | 8px (`gap-2`) | 8px | 16px (`size-4`) | 14px peso 500 (`text-sm`) |
| `default` | 40px (`h-10`) | 16px (`px-4`), padding vertical 8px (`py-2`) | 8px | 8px | 16px | 14px peso 500 |
| `lg` | 48px (`h-12`) | 24px (`px-6`); 16px (`px-4`) quando há ícone | 8px | 8px | 16px | 14px peso 500 |
| `icon-xs` | 24 × 24px (`size-6`) | 0 (sem padding: o ícone fica centrado, com 6px de cada lado) (decidido em 21/12/2026) | não se aplica | 8px | 12px | não se aplica |
| `icon-sm` | 32 × 32px (`size-8`) | 0 (sem padding: o ícone fica centrado, com 8px de cada lado) (decidido em 21/12/2026) | não se aplica | 8px | 16px | não se aplica |
| `icon` | 40 × 40px (`size-10`) | 0 (sem padding: o ícone fica centrado, com 12px de cada lado) (decidido em 21/12/2026) | não se aplica | 8px | 16px | não se aplica |
| `icon-lg` | 48 × 48px (`size-12`) | 0 (sem padding: o ícone fica centrado, com 16px de cada lado) (decidido em 21/12/2026) | não se aplica | 8px | 16px | não se aplica |

O raio vem do `--radius` do tema (0.5rem, 8px). A borda, quando a variante tem, é de 1px. Área de toque abaixo de 768px: no mínimo 44 × 44px (`min-h-11`, `min-w-11`).

**Cores por variante e estado** (fundo / texto / borda)

| Identificador | Padrão | Hover | Desabilitado |
|---|---|---|---|
| `default` | `--primary` / `--primary-foreground` / transparente | `--primary-hover` | `--disabled-bg` / `--disabled-text` / `--disabled-border` |
| `destructive` | `--destructive-strong` (sem ele, `--destructive`) / branco / transparente. No escuro, `--destructive` a 60% | o mesmo fundo a 90% | `--disabled-bg` / `--disabled-text` / `--disabled-border` |
| `destructive-secondary` | `--background` / `--destructive-ink` (sem ele, `--destructive` misturado a 25% de `--foreground`) / `--destructive` a 40%; sombra `--shadow-flat`. No escuro, fundo `--input` a 30% e borda `--destructive` a 60% | fundo `--destructive` a 10% (a 20% no escuro) | `--disabled-bg` / `--disabled-text` / `--disabled-border` |
| `secondary` | `--background` / `--foreground` / `--border`; sombra `--shadow-flat` | fundo `--border` (`--muted` no escuro) | `--disabled-bg` / `--disabled-text` / `--disabled-border` |
| `ghost` | transparente / herdado / sem borda | `--accent` / `--accent-foreground` (`--accent` a 50% no escuro) | transparente / `--disabled-text` |
| `link` | transparente / `--primary-ink` / sem borda | sublinhado, afastado 4px | transparente / `--disabled-text`, sem sublinhado |

Estados que valem para toda variante:

| Estado | Fundo | Texto | Borda e contorno |
|---|---|---|---|
| Foco | o da variante | o da variante | contorno sólido de 2px em `--ring`, afastado 2px (`--focus-ring-width`, `--focus-ring-offset`) |
| Pressionado | `--accent` | `--accent-foreground` | borda de 1px em `--primary`, o mesmo visual do Toggle pressionado (decidido em 17/12/2026) |
| Erro | o da variante | o da variante | borda de 1px em `--destructive` |
| Desabilitado | ver tabela acima | ver tabela acima | sem sombra, sem opacidade |

**Tipografia:** `text-label` (14/20px, peso 500); no denso, 12/16px peso 500, o mesmo que `text-caption`. Uma linha só, sem quebra.

**Tempos:** sucesso visível por 700ms (400ms com movimento reduzido).

## Conteúdo

- **Rótulo com verbo**, em pt-BR e na forma de ação: "Salvar", "Enviar para aprovação", "Excluir chamado". Nunca "OK", "Sim" ou "Confirmar" sem dizer o quê.
- **Curto:** o verbo e, se precisar, o objeto. Se o rótulo passa de quatro palavras, a explicação vai em outro lugar.
- **Primeira letra maiúscula, o resto minúsculo.** Sem caixa alta e sem travessão.
- **Ícone** no início para reforçar a ação, ou no fim para indicar direção. Ícone de 16px, 12px no denso.
- **Abre em outra aba:** ícone `arrow-up-right` no fim, sempre. É a opção "externo", como no Link: põe a seta no lugar do ícone do fim e o aviso ao leitor de tela; quando o botão é desenhado como um link (`<a href>`), também abre em nova aba com `rel` seguro.

## Posição

- **O primário fica sempre por último, à direita.** Em toda fila de botões com texto que encerra uma tarefa (rodapé de formulário, Dialog, Sheet, cabeçalho da página), o secundário vem antes: Cancelar, depois Salvar.
- **Exceção: as ações de um item** (linha da Table e cartão do formato Cartões), só com ícone. Lá a ordem é CTA, secundária e "⋮": a ação mais usada primeiro, no mesmo lugar em todas as linhas, e o menu por último. O porquê está na ficha da Table, "Ações por linha" (decidido em 22/12/2026).
- O grupo fica alinhado à direita da superfície. Informação de apoio (um resumo, um número) vai à esquerda do grupo.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Cor da variante | Sempre |
| Hover | Fundo um tom acima | Ponteiro em cima |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Pressionado | Fundo `--accent`, texto `--accent-foreground` e borda de 1px em `--primary`, como o Toggle pressionado | Opção "ativo". Na barra de ferramentas, o botão que liga e desliga é o **Toggle**, não o Button (decidido em 17/12/2026) |
| Carregando | Anel girando no lugar do ícone final (ou do ícone, se só com ícone); não aceita outro clique. No nível 2, o texto da fase no lugar do rótulo, com a largura do maior texto. **O foco fica no botão** (corrigido em 21/12/2026) | Requisição ao servidor (ver "Carregamento") |
| Sucesso | Check no lugar do ícone final (ou do ícone), desabilitado, por 700 ms (400 ms com movimento reduzido). O foco continua no botão | A requisição terminou bem (opção "sucesso") |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border` e texto `--disabled-text`, em toda variante com fundo (o Primário e o Perigo também ficam cinza); o Fantasma e o Link só com o texto. Sem opacidade (decisão 18). Sem hover nem clique, fora da ordem do Tab | A ação não existe neste momento e não precisa de explicação |
| Bloqueado | Igual ao desabilitado, mas alcança foco e ponteiro, e o tooltip diz o motivo | A ação existe, mas falta algo ("Falta: ação") |
| Erro | Borda `destructive` sólida | O botão faz parte de um campo com erro |

**Desabilitado ou bloqueado?** Se a pessoa vai se perguntar por que não pode clicar, é bloqueado, com o motivo no tooltip. Desabilitado mudo só quando o motivo é óbvio na tela.

## Carregamento

Todo botão que chama o servidor mostra carregamento. Regra completa no Guia 8, "Carregamento no botão". São dois níveis:

| Nível | Quando | Como fica | O que o botão recebe |
|---|---|---|---|
| 1, padrão | Toda requisição | Anel na posição do ícone final, com o rótulo mantido; o layout não mexe | "carregando" |
| 2 | Com reenvio ou etapas automáticas | O texto da fase no lugar do rótulo ("Salvando…", "Tentativa 2 de 4…", "Tentando novamente em 3s…", "Conferindo…"), com o anel. O botão tem a largura do maior texto possível e não muda de largura entre as fases, nem entre o rótulo e a fase | "carregando", o texto da fase atual e a lista de todas as fases (para reservar a largura) |

**Fluxo:** clique, anel e texto da fase, check de sucesso, a superfície fecha. No erro, o botão volta ao rótulo e a superfície continua aberta, com a mensagem de erro.

**Sucesso:** no estado de sucesso, o check entra no lugar do ícone final (ou do ícone, no só com ícone) e o botão fica desabilitado. Depois de 700 ms (400 ms com movimento reduzido), o botão avisa que o check terminou: é ali que a tela tira o sucesso ou fecha a superfície. **O toast de sucesso é da tela e aparece sempre**, junto com o check: o botão não dispara toast.

**Outros botões da superfície:** os que gravam ou excluem ficam bloqueados até a resposta. Cancelar e Fechar continuam ativos.

## Comportamento

- **Teclado:** Tab chega, Enter e Espaço acionam.
- Fora de formulário, o botão não envia o formulário por acidente (é `type="button"` por padrão).
- Um clique só: durante o carregamento, novos cliques são ignorados.

## Responsivo

- No celular, botões de rodapé podem ocupar a largura toda, empilhados, com o primário **em cima**. Empilhados, o Tab segue a tela: passa primeiro pelo primário, em cima (decidido em 21/12/2026).
- Área de toque de no mínimo 44 × 44px abaixo de 768px (decisão 18), por dentro e sem mudar o desenho: o denso (24), o pequeno (32) e o médio (40) ficam dentro de uma área invisível maior, centrada no botão. Vem no botão; quem usa só o visual do botão em células vizinhas (o dia do Calendar) não ganha a área, porque ali uma área invadiria a outra. A Pagination põe a área no próprio link.

## Acessibilidade

- **Só com ícone: tooltip obrigatório**, e é dele que sai o nome acessível. Um `aria-label` explícito vence o tooltip quando o nome precisa ser mais longo ("Mais ações do chamado 123").
- **Bloqueado: tooltip obrigatório** (é o motivo) e nome acessível obrigatório, mesmo com rótulo.
- Abre em outra aba: avisar o leitor de tela ("abre em nova aba"), além do ícone. A opção "externo" faz isso com um texto só para leitor de tela (padrão "abre em nova aba", que pode ser trocado); no só com ícone, o aviso entra no fim do nome acessível.
- **Botão que leva a outro endereço continua link** (corrigido em 21/12/2026). Com a aparência de botão e o destino num link (o externo, por exemplo), o leitor de tela anuncia "link", e não "botão": abre com Enter, como qualquer link, e o Espaço rola a página.
- **Carregando:** o nome do botão continua o rótulo ("Salvar"), mesmo com o texto da fase na tela, e o botão fica com `aria-busy` durante o envio.
- **O foco não sai do botão no envio** (corrigido em 21/12/2026). Carregando e sucesso deixam o botão indisponível (`aria-disabled`) sem tirá-lo da ordem do Tab: quem salvou pelo teclado continua no botão, e no Button Group e no Split Button também. Só o desabilitado sai da ordem do Tab.
- **Anúncio do envio:** uma região `aria-live="polite"` ao lado do botão, e não dentro (para não entrar no nome dele), anuncia só o início ("Salvando") e o fim ("Salvo" ou o erro). As fases do meio só quando mudam o que a pessoa deve fazer ("Tentando novamente em 3s"). Textos do anúncio: início (padrão: o texto da fase sem as reticências, ou "Carregando"), fim (padrão: "Concluído"), erro (a mensagem do erro, sem padrão) e fase (a fase do meio que deve ser lida). A região existe quando o anúncio ou a lista de fases é passado desde a montagem, e pode ser desligada.
- Foco sempre visível. Nunca tire o contorno de foco.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Cancelar (Secundário), depois Salvar (Primário), alinhados à direita | Salvar à esquerda de Cancelar |
| Um Primário por superfície | Dois Primários lado a lado |
| "Excluir chamado" no Perigo secundário do rodapé; "Excluir" no Perigo do Alert Dialog | Perigo cheio no rodapé, ao lado do Salvar |
| Botão só com ícone com tooltip "Editar" | Ícone de lápis sem tooltip |
| Bloqueado com "Falta: anexar o contrato" | Desabilitado sem explicação, numa ação que a pessoa esperava fazer |
| Link para ir à Matriz | Button que troca de página |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/button.tsx`. Variante e tamanho pelas props `variant` e `size`, com os identificadores acima. As classes de cada variante e tamanho ficam no `buttonVariants` (cva).

| Conceito da ficha | Prop |
|---|---|
| Ícone no início / no fim | `startIcon` / `endIcon` |
| Externo | `external` (e `externalLabel` para o texto do leitor de tela); com `render={<a href="…" />}`, abre em nova aba com `rel` seguro |
| Ativo (pressionado) | `active` |
| Bloqueado | `blocked`, sempre com `tooltip` (o motivo) |
| Carregando, nível 1 | `loading` |
| Texto da fase e lista de fases, nível 2 | `loadingText` e `loadingTexts` |
| Sucesso | `success`; ao fim dos 700ms o botão chama `onSuccessEnd` |
| Anúncio | `announce`, com `start`, `end`, `error` e `phase`; `announce={false}` desliga |
| Tooltip | `tooltip`; nos tamanhos `icon-xs`, `icon-sm`, `icon` e `icon-lg` o tipo não aceita o botão sem ele |

- `outline` e `tertiary` ainda são aceitos como sinônimos `@deprecated` de `secondary` e `link`, com o mesmo visual, até sair.
- O `type="button"` já vem por padrão.
- Com `render={<a href="…" />}`, o `<a>` fica sem `role` (corrigido em 21/12/2026): o Base UI punha `role="button"` em todo alvo de `render` com `nativeButton={false}`, e o link era anunciado como botão. O Espaço também não ativa o link. Um `role` passado por quem usa vence.
- Com `render`, o `startIcon`, o `endIcon` e a seta do `external` aparecem como no botão comum (corrigido em 21/12/2026): antes só o rótulo era desenhado, e o link do "Abrir no portal" ficava sem a seta.
- A área de toque de 44px é um `::after` no componente `Button`, e não no `buttonVariants`: quem usa só o `buttonVariants` (o dia do Calendar) não ganha a área; a Pagination põe o `touch-target` no próprio link.

```tsx
<Button
  loading={enviando}
  loadingText={fase}                                  // "Salvando…", depois "Tentativa 2 de 4…"
  loadingTexts={["Salvando…", "Tentativa 2 de 4…"]}   // todas, desde a montagem
  success={salvo}
  onSuccessEnd={() => setSalvo(false)}                // ou fechar a superfície
  announce={{ start: "Salvando", end: "Salvo", error: erro }}
>
  Salvar
</Button>
```

## O que muda no código

Nada pendente.
