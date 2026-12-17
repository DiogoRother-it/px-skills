# Description List

**Para que serve:** mostrar os pares de rótulo e valor de um registro (dados do solicitante, resumo do chamado, detalhe do contrato), em uma ou duas colunas.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Poucos pares de rótulo e valor de um item só, para ler (é a "lista de detalhe" da ficha da Table) | Vários registros com os mesmos campos → **Table** |
| Corpo do Sheet de detalhe, bloco do detalhe, campos de um **Record Card** | Os valores se editam ali → formulário com **Field** |
| | Números de um painel → **Stat Group** ou **Metric Card** |

## Variantes e tamanhos

| Opção | Identificador | Quando usar |
|---|---|---|
| Uma coluna | colunas `1` (padrão) | Sheet, coluna estreita, Record Card |
| Duas colunas | colunas `2` | Bloco largo do detalhe; os pares mais curtos |
| Rótulo em cima | `vertical` (padrão) | Quase sempre |
| Rótulo ao lado | `horizontal` | Lista estreita e longa, como o Record Card |
| Com divisória | `divided` | Lista longa em uma coluna |
| Par na largura toda | `full`, no par | Texto longo (descrição, endereço) em duas colunas |

Um tamanho de texto: 14px.

## Especificação

**Anatomia**

1. Lista de descrição.
2. Cada par: rótulo.
3. Valor.
4. Divisória opcional entre os pares.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Espaço entre rótulo e valor (`vertical`) | 4px | `gap-1` |
| Espaço entre rótulo e valor (`horizontal`) | 16px | `gap-4` |
| Largura no `horizontal` | rótulo 1/3, valor 2/3 (decidido em 17/12/2026; o código ainda usa 2 e 3 partes) | grade `1fr` e `2fr` |
| Espaço entre os pares | 16px | `gap-y-4` |
| Espaço entre as colunas | 24px | `gap-x-6` |
| Com divisória | 16px acima e abaixo de cada par, linha de 1px embaixo, sem espaço extra entre os pares | `py-4`, `border-b` |

**Cores**

| Parte | Token |
|---|---|
| Rótulo | `muted-foreground` |
| Valor | `foreground` |
| Valor vazio ("Não informado") | `muted-foreground` |
| Divisória | `border` |

**Tipografia**

- Rótulo: `text-body` (14px, peso 400).
- Valor: `text-label` (14px, peso 500).
- Valor vazio: `text-body` (14px, peso 400).

## Conteúdo

- **Rótulo** igual ao do formulário do mesmo campo, primeira letra maiúscula.
- **Valor vazio:** "Não informado" (regra da Table para texto; o texto é configurável). Número vazio segue a regra da Table: traço com "Sem valor", montado por quem usa (decidido em 17/12/2026).
- **Datas e números** formatados pelo idioma (Intl) antes de entrar.
- **Status** no valor usa Badge.
- Ordem: a mesma do formulário do registro.

## Estados

Não é interativo. Carregando: o Skeleton de detalhe (ficha do Skeleton), que tem a mesma forma.

## Comportamento e teclado

Sem teclado próprio; links e botões no valor seguem os deles.

## Responsivo

- Duas colunas valem a partir de 640px; abaixo, uma coluna.
- `horizontal` vale a partir de 640px; abaixo, o rótulo volta para cima do valor.
- Valor longo quebra linha, sem cortar.

## Acessibilidade

- `dl`, `dt` e `dd`: o leitor de tela lê o rótulo com o valor.
- O valor vazio tem texto ("Não informado"), nunca um espaço em branco.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Não informado" no campo vazio | Valor em branco |
| Par na largura toda (`full`) na descrição | Descrição longa espremida em meia coluna |
| Description List no corpo do Sheet de detalhe | Uma Table de duas colunas para rótulo e valor |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/description-list.tsx`, com `DescriptionList` e `DescriptionItem`.
- **`DescriptionList`:** `columns` (1 ou 2, padrão 1), `orientation` (`vertical` ou `horizontal`) e `divided`.
- **`DescriptionItem`:** `label`, o valor como filho (`null`, `undefined` ou "" vira o vazio), `emptyLabel` (padrão "Não informado") e `span="full"`.
- Carregando: `DetailSkeleton`.
- Exemplo:

```tsx
<DescriptionList columns={2}>
  <DescriptionItem label="Solicitante">Ana Paula Souza</DescriptionItem>
  <DescriptionItem label="Descrição" span="full">{descricao}</DescriptionItem>
</DescriptionList>
```

## O que muda no código

- Componente novo.
- Proporção no `horizontal`: falta trocar a grade de 2 e 3 partes por 1/3 rótulo e 2/3 valor.
