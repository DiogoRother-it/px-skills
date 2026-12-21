# Collapsible

**Para que serve:** abrir e fechar um único trecho opcional, por um gatilho próprio no meio do conteúdo ("Mostrar mais", "Ver detalhes técnicos").
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha (os blocos com cabeçalho têm ficha própria: [Accordion](accordion.md))

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Um trecho só, que a maioria não precisa ler: o log técnico de um erro de integração no detalhe do chamado | São vários blocos do mesmo tipo, cada um com cabeçalho → **Accordion** (Guia 7) |
| Um texto longo cortado, com "Mostrar mais" no fim: a descrição do chamado aberta pelo e-mail | O conteúdo é campo obrigatório ou informação que a maioria precisa → deixe à vista, sem esconder (Guia 7) |
| Campos opcionais raros num formulário curto: "Mais opções" no cadastro de categoria | A pessoa troca entre seções grandes da mesma tela → **Tabs** (Guia 2) |
| | O conteúdo é uma tarefa à parte (editar, filtrar, ver detalhe) → **Sheet** (Guia 3) |
| | Explicar um elemento, sem interação → **Tooltip** (Guia 3) |
| | Ir para outra página com o restante → **Link** (Guia 5) |

**Collapsible ou Accordion?** Um trecho só, aberto por um botão ou link de texto no meio do conteúdo, é Collapsible. Vários blocos irmãos, cada um com o seu cabeçalho, é Accordion. A documentação do @cit avisa que essa troca já produziu defeito.

**Parecidos:** Guia 7 (abrir e fechar conteúdo).

## Qual usar (Guia 7)

| Situação | Use |
|---|---|
| Vários blocos do mesmo tipo, cada um com cabeçalho (perguntas frequentes, seções do detalhe, grupos de filtro) | Accordion |
| Um único trecho opcional com gatilho próprio ("Mostrar mais", "Ver detalhes técnicos") | **Collapsible** |

Não use Accordion nem Collapsible para esconder campo obrigatório ou informação que a maioria precisa.

## Variantes

Nenhuma. O gatilho segue a ficha do Button (`link` ou `ghost`).

## Especificação

### Anatomia

1. **Conjunto:** envolve o gatilho e o trecho. Obrigatório.
2. **Gatilho:** um Button `link` ou `ghost`. Obrigatório.
3. **Rótulo do gatilho**, que muda com o estado.
4. **Seta** (chevron), à direita do rótulo, que gira quando o trecho abre.
5. **Trecho:** o conteúdo que abre e fecha. Obrigatório.

O Collapsible é o primitivo cru: abre e fecha, sem visual nenhum. O visual vem do gatilho que quem monta escolhe, com as regras abaixo (as mesmas da ficha do Accordion).

**Posição do gatilho:**
- Logo antes do trecho que ele abre ("Ver detalhes técnicos" e, embaixo, o log).
- Logo depois, quando é "Mostrar mais" de um texto cortado. O gatilho continua no fim do texto depois de aberto, agora com "Mostrar menos".

### Medidas

| Parte | Medida | Origem |
|---|---|---|
| Conjunto e trecho | 0 de padding e de margem; ocupam a largura de quem os contém e o trecho corta o que passa da altura (decidido em 21/12/2026) | o código não põe medida no conjunto nem no trecho |
| Gatilho | as do Button escolhido | ficha do Button |
| Seta | 16px, o ícone de controle (decisão 7) | ficha do Button |
| Espaço entre o gatilho e o trecho aberto | 0 no componente; quem monta põe o espaço (12px no exemplo da vitrine). No "Mostrar mais" pronto de texto, 8px entre o texto e o gatilho (decidido em 21/12/2026) | `pt-3`, no exemplo; `gap-2` no texto pronto |
| Animação do trecho | desliza pela altura em 200ms; com movimento reduzido, abre de uma vez | altura medida pelo Base UI, `--duration-base`, `motion-reduce:transition-none` |

### Cores por estado

O Collapsible não tem cor própria. Gatilho com as cores do Button escolhido em cada estado (ver "Estados"). No exemplo da vitrine, o texto do trecho está em `--muted-foreground`.

### Tipografia

O rótulo segue o Button (`text-label`). O trecho não tem estilo próprio; no exemplo da vitrine, `text-body` (14/20px, no código `text-sm`).

## Conteúdo

- **O rótulo diz o que acontece e muda com o estado:** "Mostrar mais" e "Mostrar menos", "Ver detalhes técnicos" e "Esconder detalhes técnicos".
- **O rótulo diz o que está escondido** quando não é continuação de texto: "Ver detalhes técnicos", nunca só "Detalhes" ou "Mais informações".
- Primeira letra maiúscula, o resto minúsculo. Sem ponto final.
- **Conteúdo:** texto, lista de detalhe, campos opcionais. Sem Collapsible dentro de Collapsible, sem Accordion dentro.
- **Começa fechado.** O Guia 7 trata o trecho como opcional.
- **O "Mostrar mais" corta o texto em 3 linhas:** fechado, aparecem as 3 primeiras linhas (decidido em 17/12/2026).

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Gatilho com a seta para baixo; o trecho não aparece | Padrão |
| Hover | O hover do Button escolhido | Ponteiro em cima do gatilho |
| Foco | O contorno de foco do Button (2px na cor `--ring`, afastado 2px, decisão 18) | Navegando pelo teclado |
| Aberto | Seta virada para cima, rótulo trocado e o trecho à vista | Depois do clique, Enter ou Espaço |
| Desabilitado | O desabilitado do Button escolhido no gatilho (cores de desabilitado, sem opacidade, decisão 18), não abre | O trecho existe, mas não está disponível agora |

**Erro dentro de um trecho fechado:** ao enviar, o trecho com campo em erro abre sozinho, como no Accordion. Erro escondido é erro que a pessoa não vê.

**Conteúdo carregando:** Skeleton dentro do trecho, com a forma do conteúdo (Guia 8). O gatilho já aparece.

## Comportamento

- **Teclado:** Tab chega ao gatilho; **Enter ou Espaço** abrem e fecham. O foco fica no gatilho.
- **O conteúdo do trecho fechado sai da página** (padrão do código). Num texto que a pessoa pode procurar com Ctrl+F, ligar a busca do navegador no trecho fechado (o atributo HTML `hidden="until-found"`): a busca acha o texto e abre o trecho.
- **Animação:** o trecho desliza ao abrir e fechar, como o Accordion; com movimento reduzido, abre de uma vez (decidido em 17/12/2026).
- **Aberto ou fechado não fica guardado** entre visitas: cada visita começa fechada (decidido em 17/12/2026).

## Responsivo

- O trecho ocupa a largura de onde está, em qualquer tela.
- No celular, o gatilho tem área de toque de 44px, mesmo com o Button `link`.
- No celular, o Collapsible é uma boa troca para conteúdo secundário que deixaria a tela longa demais.

## Acessibilidade

- O componente informa no gatilho se o trecho está aberto ou fechado (`aria-expanded`, sempre) e, só enquanto está aberto, liga o gatilho ao trecho (`aria-controls`): fechado, o trecho sai da página, e não há o que ligar.
- **O gatilho é um botão**, nunca um link: ele não muda o endereço (Guia 5).
- A seta é decorativa e fica escondida do leitor de tela; o estado vem do próprio gatilho e do rótulo.
- Foco sempre visível. Nunca tire o contorno de foco.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Ver detalhes técnicos" para o log de integração no detalhe do chamado | Log técnico sempre aberto no meio do detalhe |
| "Mostrar mais" no fim da descrição longa do chamado | Accordion com um bloco só para cortar a descrição |
| "Mostrar mais" que vira "Mostrar menos" | Rótulo "Detalhes" que não muda ao abrir |
| Gatilho Button `link` ou `ghost` com a seta à direita | Gatilho com cara de botão principal, ou sem seta |
| Campos opcionais raros em "Mais opções" | Campo obrigatório escondido num trecho fechado |
| Accordion para as seções do detalhe | Vários Collapsible empilhados fazendo papel de Accordion |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/collapsible.tsx`, sobre o Collapsible do Base UI. O `CollapsibleContent` tem só a animação de altura; o `CollapsibleButton` é o gatilho pronto.

| Parte | Componente | Props |
|---|---|---|
| Conjunto | `Collapsible` | `open`, `defaultOpen`, `onOpenChange`, `disabled` |
| Gatilho pronto | `CollapsibleButton` | `variant` (`link`, o padrão, ou `ghost`), `label` (padrão "Mostrar mais"), `openLabel` (padrão "Mostrar menos"), `disabled` |
| Gatilho cru | `CollapsibleTrigger`, montado sobre um Button pelo `render` | |
| Trecho | `CollapsibleContent` | `hiddenUntilFound` (busca do navegador no trecho fechado) |
| "Mostrar mais" de texto longo | `CollapsibleText` | o texto nos filhos; fechado, mostra 3 linhas cortadas (`line-clamp-3`) e o gatilho logo depois; `label`, `openLabel` e `variant` como no `CollapsibleButton`. O gatilho só aparece quando o texto passa de 3 linhas |

```tsx
<Collapsible>
  <CollapsibleButton
    label="Ver detalhes técnicos"
    openLabel="Esconder detalhes técnicos"
  />
  <CollapsibleContent>…</CollapsibleContent>
</Collapsible>
```

Erro num trecho fechado: o trecho abre pelo `open` controlado do `Collapsible`, que quem monta o formulário liga ao enviar com erro, como no Accordion. As medidas desta ficha foram lidas do código.

O que o React já faz sozinho: `aria-expanded` no gatilho, sempre, e `aria-controls` só enquanto o trecho está aberto, vindos do Base UI. Fechado, o `CollapsibleContent` sai do DOM, e o gatilho fica sem `aria-controls` (não aponta para um id que não existe). O `CollapsibleButton` troca o rótulo pelo estado, põe a seta de 16px à direita, escondida do leitor de tela, e gira a seta ao abrir (sem giro com movimento reduzido). Com o `CollapsibleTrigger` cru, rótulo e seta ficam com quem monta.

## O que muda no código

Nada pendente.
