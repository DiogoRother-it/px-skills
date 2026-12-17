# Formatos regionais

**Para que serve:** mostrar datas, horas, números e dinheiro como cada idioma escreve, sem montar o formato à mão na tela.
**Status:** `beta` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A tela mostra uma data, uma hora, um número ou um valor fora de campo: tabela, card, detalhe | A pessoa digita o valor → **Number input**, **Masked input**, **Time picker** ou **Date Picker**, que já formatam |
| O produto atende mais de um idioma | O texto é de interface ("Salvar", "Hoje") → o i18n do app (ADR-0014) |

## A regra

- **O formato sai do idioma, nunca do texto da tela.** Trocar a tradução não troca separador, ordem da data nem símbolo: isso é comportamento, e vem do idioma (o `locale`, como o do Currency Input e do Date Picker).
- **Idioma padrão: pt-BR.** Toda formatação recebe o idioma; o produto passa o idioma da pessoa.
- **Idiomas garantidos pelo @cit:** pt-BR, en e es (decidido em 17/12/2026).
- **A moeda é do dado, não do idioma.** Um valor em reais continua em reais em inglês ("R$1,234.50"); só a pontuação muda.
- **Percentual:** o número é o que a pessoa lê. 12,5 quer dizer 12,5%.
- **No servidor, sempre o valor neutro:** data em ISO (2026-12-16), hora em hh:mm, número com ponto decimal (1234.5). O formato regional é só para ler.

## Especificação

### Fonte dos formatos

Os formatos vêm dos dados CLDR (Unicode) do idioma, os mesmos do padrão Intl do navegador e do servidor (ECMA-402). Qualquer stack que use CLDR chega ao mesmo texto. Nenhum formato é escrito à mão.

### Formatos e opções

| Formato | Opções de formatação (CLDR) | pt-BR | en-US |
|---|---|---|---|
| Data (curta, padrão) | dia com 2 dígitos, mês com 2 dígitos, ano com 4 dígitos | 16/12/2026 | 12/16/2026 |
| Data média | estilo de data `medium` | 16 de dez. de 2026 | Dec 16, 2026 |
| Data longa | estilo de data `long` | 16 de dezembro de 2026 | December 16, 2026 |
| Data completa | estilo de data `full`, com o dia da semana | quarta-feira, 16 de dezembro de 2026 | Wednesday, December 16, 2026 |
| Hora | hora numérica, minuto com 2 dígitos, relógio do idioma | 14:30 | 2:30 PM |
| Número | decimal, de 0 a 3 casas, com milhar | 1.234.567,89 | 1,234,567.89 |
| Moeda (BRL, padrão) | moeda, 2 casas fixas, com milhar | R$ 1.234,50 | R$1,234.50 |
| Moeda (USD) | moeda, 2 casas fixas, com milhar | US$ 1.234,50 | $1,234.50 |
| Percentual | percentual, de 0 a 2 casas; o valor lido (12,5) é dividido por 100 antes de formatar | 12,5% | 12.5% |
| Separadores | o decimal e o de milhar do idioma | decimal ",", milhar "." | decimal ".", milhar "," |
| Símbolo da moeda | o símbolo da moeda no idioma | R$ (BRL) | $ (USD) |

- As casas decimais podem ser trocadas pela tela (mínimo e máximo); o máximo nunca fica abaixo do mínimo. O separador de milhar pode ser desligado.
- Valor que não é número, ou data que não existe, vira texto vazio.
- A data entra como data ou como texto (dd/mm/aaaa ou ISO). A hora entra como texto e é lida pela regra de hora da ficha [Validações BR](validacoes-br.md) ("930" vira 09:30) antes de formatar.

A prancha 09 da vitrine mostra a tabela ao vivo, pelo Intl do navegador.

## Comportamento

- Tudo passa pelo Intl do navegador ou do servidor: o mesmo resultado no front e no back.
- O símbolo da moeda é separado do número por um espaço que não quebra a linha: "R$" e o número nunca ficam em linhas diferentes.
- **Campos digitados só no formato brasileiro, por enquanto:** a data digitada (Masked input `data`) é sempre dd/mm/aaaa e o telefone segue a máscara brasileira, em qualquer idioma (decidido em 17/12/2026).
- **Hora digitada em 24 horas em todos os idiomas**, também em inglês. O relógio do idioma (2:30 PM) vale só para a hora exibida fora de campo (decidido em 17/12/2026).

## Acessibilidade

- O leitor de tela lê o número como está escrito no idioma da página: o `lang` do documento precisa ser o mesmo idioma das formatações.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Formatar a moeda pelo idioma da pessoa | "R$ " + o valor com duas casas e a vírgula trocada à mão |
| Formatar a data pelo idioma da pessoa | Juntar dia, mês e ano com barras na tela |
| ISO no servidor, formato regional na tela | Guardar "16/12/2026" no banco |

## Implementação React (@cit)

**Arquivos:** `registry/cit/lib/br/datas.ts` e `registry/cit/lib/br/numeros.ts`, funções puras sem React, que rodam no navegador e no Node. Usam `Intl.DateTimeFormat` e `Intl.NumberFormat`.

| Formato | Função |
|---|---|
| Data | `formatarData(data)` |
| Data média, longa e completa | `formatarData(data, { estilo: "medio" })`, `"longo"` e `"completo"` |
| Hora | `formatarHora("14:30")` |
| Número | `formatarNumero(1234567.89)` |
| Moeda (BRL) | `formatarMoeda(1234.5)` |
| Moeda (USD) | `formatarMoeda(1234.5, { moeda: "USD" })` |
| Percentual | `formatarPercentual(12.5)` |
| Separadores | `separadores()` |
| Símbolo da moeda | `simboloMoeda("USD", "en-US")` |

- Toda função recebe `locale` (padrão `"pt-BR"`). As de número recebem também `casasMinimas`, `casasMaximas` e `agrupar`.
- Faça `formatarMoeda(valor, { locale })` e `formatarData(data, { locale })`; não faça `"R$ " + valor.toFixed(2).replace(".", ",")` nem `${dia}/${mes}/${ano}` na tela.
- Para o idioma atual da página, o app usa `registry/cit/app/format.ts`, que lê o `lang` do documento.

## O que muda no código

- **Espanhol garantido (es):** a tabela de formatos desta ficha, a prancha 09 e os testes cobrem só pt-BR e en-US. Passam a cobrir também es (decidido em 17/12/2026).
