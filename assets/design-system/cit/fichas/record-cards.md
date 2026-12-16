# Record Cards

**Para que serve:** listar registros em cartões que se adaptam ao celular, cada um com o título, o status, os campos e as ações: a alternativa à tabela em tela estreita.
**Status:** `beta` · **Código:** `registry/cit/ui/record-cards.tsx` (`RecordCards` e `RecordCard`; monta `Card` e `DescriptionList`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A tela é estreita (celular, painel) e a tabela não cabe nem empilhada | A pessoa compara muitos registros lado a lado, ordena e age em lote → **Table** (no celular, `stackOnMobile`) |
| Cada registro tem poucos campos (até 4) e uma ou duas ações | Cada item tem mais contexto visual que dados (imagem, texto) → **Card** comum, padrão Listagem em cards |
| | Fluxo por etapas → Kanban |

**Parecidos:** a Table empilhada (`stackOnMobile`) já vira cartões no celular. Use Record Cards quando a tela é só de cartões, em qualquer largura, ou quando o cartão precisa de título e ações próprias.

## Anatomia

Lista (`ul`) em grade. Cada cartão (`RecordCard`) é um Card `compact`: título (o identificador do registro), linha de apoio, status (Badge), os campos numa Description List com o rótulo ao lado, e as ações no rodapé ou o "…" no canto.

## Variantes e tamanhos

| Forma | Como | Quando |
|---|---|---|
| Clicável inteiro | `titleRender` (link ou botão), sem `actions` | Um destino só: abrir o detalhe |
| Com "…" | `titleRender` e `menu` | Abrir mais ações raras |
| Com ações | `actions` (botões no rodapé), sem `titleRender` | Duas ações frequentes |

É a regra "um só jeito de usar o card" da ficha do Card. `accent` só reforça o status.

## Conteúdo

- **Título:** o número e o assunto ("INC-1042 Impressora do 3º andar").
- **Status:** Badge, com texto `-ink` (decisão 6).
- **Campos:** até 4, os mesmos em todos os cartões, valores por Intl. Vazio: "Não informado" (`emptyLabel`).
- **Ações:** secundário antes, primário por último, à direita.

## Estados

Os do Card: hover e foco só no clicável inteiro; carregando com `CardSkeleton` em grade; vazio com **Empty**.

## Comportamento e teclado

Clicável inteiro: Tab chega no título, Enter abre. Com ações: o Tab passa pelos botões.

## Responsivo

- Grade: 1 coluna abaixo de 640px, 2 a partir de 640, 3 a partir de 1024.
- No celular, o rodapé empilha na largura toda, com o primário em cima (ficha do Card).
- Campos com o rótulo ao lado a partir de 640px; embaixo dele no celular.

## Acessibilidade

- Lista de cartões (`ul`), com a contagem anunciada.
- Título como h3 (padrão, `titleLevel`).
- "…" com nome que diz o registro ("Ações do chamado INC-1042").

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Os mesmos campos em todos os cartões | Cada cartão com campos diferentes |
| Badge "Atrasado" e acento `destructive` | Só a barra vermelha |
| Table para comparar 40 contratos | Grade de 40 cartões para comparar |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: as do Card `compact` e da Description List; título de 16px; 16px entre os cartões e entre as partes.

## O que muda no código

- Componente novo.
- **A decidir pela UX:** seleção em lote nos cartões (a ficha do Card diz que não existe); trocar entre tabela e cartões pela pessoa.
