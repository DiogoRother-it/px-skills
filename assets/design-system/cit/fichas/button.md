# Button

**Para que serve:** executar uma ação na tela, como salvar, enviar, filtrar ou abrir um painel.
**Status:** `stable` · **Código:** `registry/cit/ui/button.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa precisa executar uma ação clara | A ação leva a outra página → **Link** (Guia 5) |
| A ação tem efeito na tela ou no servidor | É ligar ou desligar algo com efeito imediato → **Switch** (Guia 2) |
| | São várias ações sobre um item → **Dropdown Menu** (Guia 4) |
| | É a ação principal com variações dela → **Split Button** (Guia 4) |

**Parecidos:** Guias 4 (ações agrupadas), 5 (ir ou fazer) e 8 (carregamento no botão).

## Variantes

| Variante | Nome no código | Quando usar |
|---|---|---|
| Primário | `default` | A ação principal da tela ou da superfície. **Uma por contexto** |
| Secundário | `secondary` | Ações de apoio ao lado da primária: Cancelar, Voltar, Exportar |
| Perigo | `destructive` | O botão que **confirma** uma exclusão ou ação irreversível, dentro do Alert Dialog |
| Perigo secundário | `destructive-secondary` | Excluir, Remover ou Desvincular quando não é a ação principal da superfície (rodapé de gaveta, linha de tabela) |
| Fantasma | `ghost` | Ações discretas e repetidas: barra de ferramentas, botões só com ícone em linha |
| Link | `link` | Ação de baixo destaque dentro de um texto ou ao lado de um campo ("Limpar filtros", "Ver mais"). Não navega: para isso, use o Link |

`outline`, `tertiary` e `primary` não fazem parte do DS. `outline` é igual ao Secundário; `tertiary` virou Link; `primary` nunca existiu (use o padrão). No código, `outline` e `tertiary` ainda são aceitos como sinônimos `@deprecated` de `secondary` e `link`, com o mesmo visual, até sair.

## Tamanhos

| Tamanho | Altura | Nome no código | Quando usar |
|---|---|---|---|
| Denso | 24 | `xs` | Só dentro de linha de tabela, chip ou campo |
| Pequeno | 32 | `sm` | Barras de ferramentas, filtros, cabeçalho de card |
| Médio | 40 | padrão | Formulários, rodapés de superfície, cabeçalho de página |
| Grande | 48 | `lg` | Ação principal isolada em tela vazia ou de entrada |

**Só com ícone** é um formato, não uma variante: qualquer variante nos tamanhos `icon-xs` (24), `icon-sm` (32), `icon` (40) e `icon-lg` (48), quadrado. Nesses tamanhos o `tooltip` é obrigatório pelo tipo.

## Conteúdo

- **Rótulo com verbo**, em pt-BR e na forma de ação: "Salvar", "Enviar para aprovação", "Excluir chamado". Nunca "OK", "Sim" ou "Confirmar" sem dizer o quê.
- **Curto:** o verbo e, se precisar, o objeto. Se o rótulo passa de quatro palavras, a explicação vai em outro lugar.
- **Primeira letra maiúscula, o resto minúsculo.** Sem caixa alta e sem travessão.
- **Ícone** à esquerda (`startIcon`) para reforçar a ação, ou à direita (`endIcon`) para indicar direção. Ícone de 16px, 12px no denso.
- **Abre em outra aba:** ícone `arrow-up-right` à direita, sempre. É a opção `external`, como no Link: põe a seta no lugar do `endIcon` e o aviso ao leitor de tela; com `render={<a href="…" />}`, também abre em nova aba com `rel` seguro.

## Posição

- **O primário fica sempre por último, à direita.** Em toda fila de botões, o secundário vem antes: Cancelar, depois Salvar.
- O grupo fica alinhado à direita da superfície. Informação de apoio (um resumo, um número) vai à esquerda do grupo.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Cor da variante | Sempre |
| Hover | Fundo um tom acima | Ponteiro em cima |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Pressionado | Fundo `--accent` e anel interno | Botão que liga e desliga, em barra de ferramentas (`active`) |
| Carregando | Anel girando no lugar do ícone final (ou do ícone, se só com ícone); não aceita outro clique. No nível 2, o texto da fase no lugar do rótulo, com a largura do maior texto | Requisição ao servidor (ver "Carregamento") |
| Sucesso | Check no lugar do ícone final (ou do ícone), desabilitado, por 700 ms (400 ms com movimento reduzido) | A requisição terminou bem (`success`) |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border` e texto `--disabled-text`, em toda variante com fundo (o Primário e o Perigo também ficam cinza); o Fantasma e o Link só com o texto. Sem opacidade (decisão 18). Sem hover nem clique, fora da ordem do Tab | A ação não existe neste momento e não precisa de explicação |
| Bloqueado | Igual ao desabilitado, mas alcança foco e ponteiro, e o tooltip diz o motivo | A ação existe, mas falta algo ("Falta: ação") |
| Erro | Borda `destructive` sólida | O botão faz parte de um campo com erro |

**Desabilitado ou bloqueado?** Se a pessoa vai se perguntar por que não pode clicar, é bloqueado, com o motivo no tooltip. Desabilitado mudo só quando o motivo é óbvio na tela.

## Carregamento

Todo botão que chama o servidor mostra carregamento. Regra completa no Guia 8, "Carregamento no botão". São dois níveis:

| Nível | Quando | Como fica | No código |
|---|---|---|---|
| 1, padrão | Toda requisição | Anel na posição do ícone final, com o rótulo mantido; o layout não mexe | `loading` |
| 2 | Com reenvio ou etapas automáticas | O texto da fase no lugar do rótulo ("Salvando…", "Tentativa 2 de 4…", "Tentando novamente em 3s…", "Conferindo…"), com o anel. O botão tem a largura do maior texto possível e não muda de largura entre as fases, nem entre o rótulo e a fase | `loading` + `loadingText` (a fase atual) + `loadingTexts` (todas as fases, para reservar a largura) |

**Fluxo:** clique, anel e texto da fase, check de sucesso, a superfície fecha. No erro, o botão volta ao rótulo e a superfície continua aberta, com a mensagem de erro.

**Sucesso:** com `success`, o check entra no lugar do ícone final (ou do ícone, no só com ícone) e o botão fica desabilitado. Depois de 700 ms (400 ms com movimento reduzido), o botão chama `onSuccessEnd`: é ali que quem usa desliga o `success` ou fecha a superfície. **O toast de sucesso é de quem usa e aparece sempre**, junto com o check: o botão não dispara toast.

**Outros botões da superfície:** os que gravam ou excluem ficam bloqueados até a resposta. Cancelar e Fechar continuam ativos.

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

## Comportamento

- **Teclado:** Tab chega, Enter e Espaço acionam.
- Fora de formulário, o botão não envia o formulário por acidente (é `type="button"` por padrão).
- Um clique só: durante o carregamento, novos cliques são ignorados.

## Responsivo

- No celular, botões de rodapé podem ocupar a largura toda, empilhados, com o primário **em cima**.
- Área de toque de no mínimo 44 × 44px abaixo de 768px (decisão 18), por dentro e sem mudar o desenho: o denso (24), o pequeno (32) e o médio (40) ficam dentro de uma área invisível maior, centrada no botão. Já vem no Button; quem usa só o `buttonVariants` (o dia do Calendar, a Pagination) não ganha a área, porque ali as células são vizinhas.

## Acessibilidade

- **Só com ícone: tooltip obrigatório**, e é dele que sai o nome acessível. O tipo não aceita `icon-xs`, `icon-sm`, `icon` ou `icon-lg` sem `tooltip`. Um `aria-label` explícito vence o tooltip quando o nome precisa ser mais longo ("Mais ações do chamado 123").
- **Bloqueado: tooltip obrigatório** (é o motivo) e nome acessível obrigatório, mesmo com rótulo.
- Abre em outra aba: avisar o leitor de tela ("abre em nova aba"), além do ícone. O `external` faz isso com um texto só para leitor de tela (`externalLabel`, padrão "abre em nova aba"); no só com ícone, o aviso entra no fim do nome acessível.
- **Carregando:** o nome do botão continua o rótulo ("Salvar"), mesmo com o texto da fase na tela, e o botão fica com `aria-busy` durante o envio.
- **Anúncio do envio:** uma região `aria-live="polite"` ao lado do botão, e não dentro (para não entrar no nome dele), anuncia só o início ("Salvando") e o fim ("Salvo" ou o erro). As fases do meio só quando mudam o que a pessoa deve fazer ("Tentando novamente em 3s"). É a opção `announce`: `start` (padrão: o `loadingText` sem as reticências, ou "Carregando"), `end` (padrão: "Concluído"), `error` (a mensagem do erro, sem padrão) e `phase` (a fase do meio que deve ser lida). A região existe quando `announce` ou `loadingTexts` é passado desde a montagem; `announce={false}` desliga.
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

## Medidas

Geradas do código, nunca escritas à mão: altura e padding por tamanho, raio, fonte, ícone e token de cada parte, em cada estado. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: rótulo de 14px peso 500, espaço de 8px entre ícone e rótulo (4px no denso), padding lateral de 16px (24px no grande, 8px no denso), raio de 8px.

## O que muda no código

Nenhuma diferença entre esta ficha e o código atual.
