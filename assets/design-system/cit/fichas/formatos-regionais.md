# Formatos regionais

**Para que serve:** mostrar datas, horas, números e dinheiro como cada idioma escreve, sem montar o formato à mão na tela.
**Status:** `beta` (0.0.0) · **Código:** `registry/cit/lib/br/datas.ts` (`formatarData`, `formatarHora`) e `registry/cit/lib/br/numeros.ts` (`formatarNumero`, `formatarMoeda`, `formatarPercentual`, `separadores`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A tela mostra uma data, uma hora, um número ou um valor fora de campo: tabela, card, detalhe | A pessoa digita o valor → **Number input**, **Masked input**, **Time picker** ou **Date Picker**, que já formatam |
| O produto atende mais de um idioma | O texto é de interface ("Salvar", "Hoje") → o i18n do app (ADR-0014) |

## A regra

- **O formato sai do idioma, nunca do texto da tela.** Trocar a tradução não troca separador, ordem da data nem símbolo: isso é comportamento, e vem do `locale` (como o `locale` do CurrencyInput e do Date Picker).
- **Idioma padrão: pt-BR.** Toda função recebe `locale`; o produto passa o idioma da pessoa.
- **A moeda é do dado, não do idioma.** Um valor em reais continua em reais em inglês ("R$1,234.50"); só a pontuação muda.
- **Percentual:** o número é o que a pessoa lê. 12,5 quer dizer 12,5%.
- **No servidor, sempre o valor neutro:** data em ISO (2026-12-16), hora em hh:mm, número com ponto decimal (1234.5). O formato regional é só para ler.

## Tabela

| Formato | Função | pt-BR | en-US |
|---|---|---|---|
| Data | `formatarData(data)` | 16/12/2026 | 12/16/2026 |
| Data longa | `formatarData(data, { estilo: "longo" })` | 16 de dezembro de 2026 | December 16, 2026 |
| Hora | `formatarHora("14:30")` | 14:30 | 2:30 PM |
| Número | `formatarNumero(1234567.89)` | 1.234.567,89 | 1,234,567.89 |
| Moeda (BRL) | `formatarMoeda(1234.5)` | R$ 1.234,50 | R$1,234.50 |
| Moeda (USD) | `formatarMoeda(1234.5, { moeda: "USD" })` | US$ 1.234,50 | $1,234.50 |
| Percentual | `formatarPercentual(12.5)` | 12,5% | 12.5% |
| Separadores | `separadores()` | decimal ",", milhar "." | decimal ".", milhar "," |

A prancha 09 da vitrine mostra a tabela ao vivo, pelo `Intl` do navegador.

## Comportamento

- Tudo passa pelo `Intl` do navegador ou do Node: o mesmo resultado no front e no back.
- O `Intl` separa o símbolo da moeda com espaço que não quebra a linha: "R$" e o número nunca ficam em linhas diferentes.
- Data digitada (Masked input `data`) é sempre dd/mm/aaaa; a máscara de outros idiomas: **A decidir pela UX**.

## Acessibilidade

- O leitor de tela lê o número como está escrito no idioma da página: o `lang` do documento precisa ser o mesmo `locale` das funções.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| `formatarMoeda(valor, { locale })` | `"R$ " + valor.toFixed(2).replace(".", ",")` |
| `formatarData(data, { locale })` | `${dia}/${mes}/${ano}` na tela |
| ISO no servidor, formato regional na tela | Guardar "16/12/2026" no banco |

## O que muda no código

- **A decidir pela UX:** máscara de data digitada e telefone para outros idiomas (hoje só o brasileiro).
- **A decidir pela UX:** hora de 12 horas (AM e PM) nos campos em inglês; hoje só a leitura (`formatarHora`) segue o idioma.
- **A decidir pela UX:** quais idiomas o @cit garante além de pt-BR e en.
