# Tela · <nome da tela>

**ID:** `<PROD>-<FLUXO>-<TELA>` · **História:** `../<fluxo>/stories/<historia>.md` (ou `existente, sem mudança de comportamento`) · **Versão:** vN · <label>
**Onde fica:** <de onde o usuário chega e para onde vai; descreva o destino, nunca a URL ou o arquivo>
**Identifica o item pelo campo:** `<campo do dado, ex.: matrizId>`
**Dados:** `dados/<arquivo>.json` (formato real da API). <O que vem pronto do back e o que a tela calcula.>
**Referências:** `referencia/<tela>-*.png`, capturadas do preview da versão aprovada.

## Quem vê o quê

| Item | <papel A> | <papel B> |
|---|---|---|
| <elemento> | <aparece / não aparece / desabilitado> | |

## Estrutura (de cima para baixo)

<!-- Uma seção por região. Medidas e tokens saem de `medidas/<tela>.md` (gerado por referencias.mjs
     medir): copie de lá, nunca estime. Valor visual sempre por token (`--primary`, `--sh-flat`). -->

### 1. <Região>

<Altura, padding, gap, fundo e sombra, por token.>

- **<Elemento>:** `@cit/<componente>` <variante>. <Texto, ícone (nome do Lucide), comportamento.>
- **Abaixo de <N>px:** <o que muda>.

### 2. <Região>

| Controle | Componente | Largura | Opções / texto |
|---|---|---|---|
| <nome> | `@cit/<componente>` | <px> | <placeholder, opções, aria-label> |

## Comportamento

<Regras da tela em passos numerados: filtragem, ordenação, o que acontece em cada ação. Cite as RNs
pelo ID (`RN-<SIGLA>-<DOMÍNIO>-<NN>`), sem repetir o enunciado.>

## Estados

<!-- Todo estado tem uma linha e uma referência. Estado sem imagem é estado que o dev vai inventar. -->

| Estado | Quando | O que aparece | Referência |
|---|---|---|---|
| Carregando | <gatilho> | <spinner ou skeleton, texto, o que fica visível> | `<tela>-loading.png` |
| Erro | <gatilho, por tipo de falha se forem diferentes> | <ícone, texto, ação de tentar de novo> | `<tela>-erro.png` |
| Vazio | <gatilho> | <ícone, texto, ação> | `<tela>-vazio.png` |
| Default | <gatilho> | Tudo o que está descrito acima | `<tela>-default.png` |
| Sem permissão | <gatilho> | <o que aparece> | `<tela>-sem-permissao.png` |
| Tablet / celular | 768 / 375px | <o que muda> | `<tela>-tablet.png`, `<tela>-mobile.png` |
| Escuro | Tema escuro | O mesmo layout, só os tokens mudam | `<tela>-dark.png` |

<!-- Estado sem referência porque o preview não consegue mostrá-lo nesta entrega: descreva em texto,
     escreva "sem referência nesta entrega" na coluna Referência e registre como Pergunta em aberto. -->

## Fora desta leva

| O que aparece | O que a tela faz nesta entrega |
|---|---|
| <aba, item de menu, link para outro módulo> | <leva para…, fica desabilitado, mostra o texto…> |

## Ícones

| Onde | Ícone (Lucide) | De onde vem |
|---|---|---|
| <elemento ou item de lista> | `<nome>` | <fixo / mapeado do campo X do dado: valor → ícone> |

Os SVGs estão em `assets/icones/`.

## Pop-ups e mensagens

| Gatilho | Tipo | Conteúdo | Ações |
|---|---|---|---|
| <ação> | <toast / diálogo / tooltip> | <título e texto exatos> | <botões e o que cada um faz> |

## Acessibilidade

- Ordem de tabulação: <sequência>.
- <Nomes acessíveis de botões só com ícone, anúncios de estado, movimento reduzido.>

## Textos

Use os textos exatamente como estão nesta spec, sem travessão e sem caixa alta total.

## Conferência

- Compare com `referencia/` na mesma largura e tema. Tolerância: <2>px em posição e tamanho;
  diferença de renderização de fonte é aceita.
- Cor, espaçamento, ordem e texto precisam bater.
