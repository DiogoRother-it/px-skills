# Record Cards

**Para que serve:** listar registros em cartões que se adaptam ao celular, cada um com o título, o status, os campos e as ações: a alternativa à tabela em tela estreita.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A tela é estreita (celular, painel) e a tabela não cabe nem empilhada | A pessoa compara muitos registros lado a lado, ordena e age em lote → **Table** (no celular, empilhada) |
| Cada registro tem poucos campos (até 4) e uma ou duas ações | Cada item tem mais contexto visual que dados (imagem, texto) → **Card** comum, padrão Listagem em cards |
| | Fluxo por etapas → Kanban |

**Parecidos:** a Table empilhada no celular já vira cartões. Use Record Cards quando a tela é só de cartões, em qualquer largura, ou quando o cartão precisa de título e ações próprias. Para a fila em cartões de largura cheia, com seleção em lote e a troca com a tabela, use o **formato Cartões da Table** (ficha da [Table](table.md), decidido em 20/12/2026).

## Variantes e tamanhos

| Forma | Como | Quando |
|---|---|---|
| Clicável inteiro | o título é o link ou botão para o detalhe, sem ações no rodapé | Um destino só: abrir o detalhe |
| Com "⋮" | o título é o link ou botão, e o "⋮" no canto | Abrir mais ações raras |
| Com ações | botões no rodapé, o título é só texto | Duas ações frequentes |

É a regra "um só jeito de usar o card" da ficha do Card. O acento só reforça o status.

## Especificação

**Anatomia**

1. Lista em grade.
2. Cada cartão é um **Card** `compact`.
3. Título: o identificador do registro.
4. Linha de apoio opcional (solicitante, categoria).
5. "⋮" no canto, opcional.
6. Status (**Badge**).
7. Os campos numa **Description List** `horizontal`.
8. Ações no rodapé, opcional.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Espaço entre os cartões | 16px | `gap-4` |
| Espaço entre status e campos | 16px | `gap-4` |
| Espaço entre Badges do status | 8px | `gap-2` |
| Espaço entre botões do rodapé | 8px | `gap-2` |
| Cartões da mesma fila | mesma altura; o rodapé vai para o fim | `h-full`, `mt-auto` |
| Superfície, preenchimento, raio, borda | as do Card `compact` | ficha do Card |
| Campos | as da Description List `horizontal` | ficha da Description List |

**Cores**

| Parte | Token |
|---|---|
| Título | a cor do título do Card |
| Linha de apoio | `muted-foreground` |
| Status | as do Badge, texto `-ink` (decisão 6) |
| Acento | o do Card, na cor do status |
| Superfície, hover e foco | as do Card |

**Tipografia**

- Título: 16px peso 600 (`text-title-4` em tamanho e peso), com linha de 22px (`leading-snug`), não os 24px do estilo.
- Linha de apoio: `text-body` (14px).
- Campos: os da Description List (`text-body` no rótulo, `text-label` no valor).

## Conteúdo

- **Título:** o número e o assunto ("INC-1042 Impressora do 3º andar").
- **Status:** Badge, com texto `-ink` (decisão 6).
- **Campos:** até 4, os mesmos em todos os cartões, valores formatados pelo idioma (Intl). Vazio: "Não informado" (configurável).
- **Ações:** secundário antes, primário por último, à direita.

## Estados

Os do Card: hover e foco só no clicável inteiro; carregando com o Skeleton de card em grade; vazio com **Empty**.

## Comportamento e teclado

Clicável inteiro: Tab chega no título, Enter abre; o alvo do título cobre o cartão todo, e o "⋮" fica por cima dele. Com ações: o Tab passa pelos botões.

- **Sem seleção em lote nos Record Cards.** Seleção e ação em lote são na Table (decidido em 17/12/2026). Para uma fila em cartões com seleção em lote, use o **formato Cartões da Table** (decidido em 20/12/2026): cartões largos de três faixas, um por linha, que dividem com a Tabela a seleção, a barra de lote, a ordenação e a paginação. Record Cards são cartões pequenos em grade, de poucos campos, sem lote.
- **Trocar entre tabela e cartões:** a pessoa pode trocar a vista com um Toggle Group, e a escolha fica guardada por tela (decidido em 17/12/2026).

## Responsivo

- Grade: 1 coluna abaixo de 640px, 2 a partir de 640, 3 a partir de 1024.
- Abaixo de 640px, o rodapé empilha na largura toda, com o primário em cima (ficha do Card). Empilhados, o Tab segue a tela: passa primeiro pelo primário, em cima, e depois pelos de baixo (decidido em 21/12/2026).
- Campos com o rótulo ao lado a partir de 640px; embaixo dele no celular.

## Acessibilidade

- Lista de cartões (`ul` e `li`), com a contagem anunciada.
- Título como h3 (padrão; o nível é configurável de h2 a h6).
- "⋮" com nome que diz o registro ("Ações do chamado INC-1042").

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Os mesmos campos em todos os cartões | Cada cartão com campos diferentes |
| Badge "Atrasado" e acento `destructive` | Só a barra vermelha |
| Table para comparar 40 contratos | Grade de 40 cartões para comparar |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/record-cards.tsx`, com `RecordCards` (o `ul` em grade) e `RecordCard`. Monta `Card` e `DescriptionList`.
- **Props do `RecordCard`:** `title`, `titleLevel` (padrão 3), `titleRender` (o título como `a` ou `button`; sem `actions`, o card fica `interactive`), `subtitle`, `status`, `fields` (`label` e `value`), `actions`, `menu` (botão `icon-sm` com Dropdown Menu), `accent` e `emptyLabel`.
- Na Table, a forma empilhada é o `stackOnMobile`. Carregando: `CardSkeleton`.
- **Trocar entre tabela e cartões:** `RecordViewToggle` (Toggle Group com "Tabela" e "Cartões"; `labels` com `group`, `table` e `cards`) ligado ao `useRecordView(storageKey, defaultView)`, que guarda a vista no navegador por tela (chave como `"chamados:vista"`; padrão `table`).
- Exemplo:

```tsx
<RecordCards>
  <RecordCard
    title="INC-1042 Impressora do 3º andar"
    titleRender={<a href="/chamados/1042" />}
    status={<Badge variant="destructive">Atrasado</Badge>}
    accent="destructive"
    fields={[{ label: "Solicitante", value: "Ana Paula Souza" }]}
  />
</RecordCards>
```

## O que muda no código

Nada pendente.
