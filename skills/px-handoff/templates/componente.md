# Componente · <Nome> (do produto, não existe no @cit)

**Base:** `@cit/<componente>` <variante, densidade> · **Usado em:** <telas>
**Referências:** `referencia/<componente>-*.png`

## Entrada

<Campos que o componente recebe e de onde vêm (campo da API, papel do usuário, configuração).>

## Anatomia e medidas

<!-- Medidas de `medidas/<componente>.md` (referencias.mjs medir). -->

```
┌──────────────────────────────┐  <fundo, borda, raio, sombra por token>
│ <partes, na posição real>    │  <padding, gap>
└──────────────────────────────┘
```

| Parte | Especificação |
|---|---|
| <parte> | <tamanho, fonte, cor por token, ícone, quando aparece, o que faz ao clicar> |

## Estados

| Estado | Visual |
|---|---|
| Repouso | Como acima |
| Hover | <mudanças, transição e duração; o que não acontece com movimento reduzido> |
| Foco (teclado) | <anel, onde aparece> |
| Desabilitado | <opacidade, cursor> |
| <estado de dado> | <variação> |

## Acessibilidade

- <Nome acessível, papel, ordem de tabulação, controles aninhados.>
