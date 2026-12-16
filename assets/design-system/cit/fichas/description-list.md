# Description List

**Para que serve:** mostrar os pares de rótulo e valor de um registro (dados do solicitante, resumo do chamado, detalhe do contrato), em uma ou duas colunas.
**Status:** `beta` · **Código:** `registry/cit/ui/description-list.tsx` (`DescriptionList` e `DescriptionItem`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Poucos pares de rótulo e valor de um item só, para ler (é a "lista de detalhe" da ficha da Table) | Vários registros com os mesmos campos → **Table** |
| Corpo do Sheet de detalhe, bloco do detalhe, campos de um **Record Card** | Os valores se editam ali → formulário com **Field** |
| | Números de um painel → **Stat Group** ou **Metric Card** |

## Anatomia

Lista de descrição (`dl`). Cada par (`DescriptionItem`): rótulo (`dt`) em `muted-foreground` e valor (`dd`) em peso 500. Divisória opcional entre os pares.

## Variantes e tamanhos

| Opção | Nome no código | Quando usar |
|---|---|---|
| Uma coluna | `columns={1}` (padrão) | Sheet, coluna estreita, Record Card |
| Duas colunas | `columns={2}` | Bloco largo do detalhe; os pares mais curtos |
| Rótulo em cima | `orientation="vertical"` (padrão) | Quase sempre |
| Rótulo ao lado | `orientation="horizontal"` | Lista estreita e longa, como o Record Card |
| Com divisória | `divided` | Lista longa em uma coluna |
| Par na largura toda | `span="full"` no item | Texto longo (descrição, endereço) em duas colunas |

Um tamanho de texto: 14px.

## Conteúdo

- **Rótulo** igual ao do formulário do mesmo campo, primeira letra maiúscula.
- **Valor vazio:** "Não informado" (regra da Table para texto), por `emptyLabel`. Número vazio segue a regra da Table (traço com "Sem valor"), montado por quem usa.
- **Datas e números** formatados por Intl antes de entrar.
- **Status** no valor usa Badge.
- Ordem: a mesma do formulário do registro.

## Estados

Não é interativo. Carregando: `DetailSkeleton` (ficha do Skeleton), que tem a mesma forma.

## Comportamento e teclado

Sem teclado próprio; links e botões no valor seguem os deles.

## Responsivo

- `columns={2}` vale a partir de 640px; abaixo, uma coluna.
- `horizontal` vale a partir de 640px; abaixo, o rótulo volta para cima do valor.
- Valor longo quebra linha, sem cortar.

## Acessibilidade

- `dl`, `dt` e `dd`: o leitor de tela lê o rótulo com o valor.
- O valor vazio tem texto ("Não informado"), nunca um espaço em branco.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Não informado" no campo vazio | Valor em branco |
| `span="full"` na descrição | Descrição longa espremida em meia coluna |
| Description List no corpo do Sheet de detalhe | Uma Table de duas colunas para rótulo e valor |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: 14px; 4px entre rótulo e valor; 16px entre os pares e 24px entre as colunas; com divisória, 16px acima e abaixo de cada par; no `horizontal`, rótulo e valor em 2 por 3 da largura.

## O que muda no código

- Componente novo.
- **A decidir pela UX:** proporção rótulo e valor no `horizontal`; se o valor vazio de número segue o traço da Table aqui também.
