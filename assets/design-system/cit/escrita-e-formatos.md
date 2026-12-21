# Escrita e formatos

Como os produtos da Central IT escrevem na tela e como mostram datas, horas, números, moeda e documentos. Vale para todo texto de interface: título, botão, rótulo, ajuda, mensagem de erro, aviso, vazio e confirmação. As fichas dizem o texto de cada componente; este guia diz o jeito de escrever que todas seguem.

Decidido em 20/12/2026.

## 1. Tom

- **Fale com a pessoa usando "você".** "Você tem alterações não salvas." Nunca "o usuário" no texto da tela.
- **Direto e curto.** A frase diz o que importa primeiro. "Chamado salvo." e não "O seu chamado foi salvo com sucesso no sistema."
- **Sem culpar.** O erro diz o que aconteceu, não o que a pessoa fez de errado. "Este CPF não é válido." e não "Você digitou um CPF inválido."
- **Sem jargão técnico** na tela de quem usa. "Não foi possível conectar." e não "Erro 503: Service Unavailable." O código técnico, quando ajuda o suporte, fica em texto secundário (ficha do [Exception State](fichas/exception-state.md)).
- **Sem exclamação**, a não ser numa comemoração de verdade (primeiro acesso concluído, meta batida).

## 2. Maiúsculas

**Só a primeira palavra leva maiúscula**, em título, botão, rótulo, item de menu, aba e Badge: "Novo chamado", "Salvar alterações", "Central de ajuda".

- Nome próprio, nome de produto e sigla mantêm a maiúscula: "Abrir no ITSM", "CPF do titular", "Integração com o Hyper Agents".
- Nunca caixa alta no texto todo. A hierarquia vem do tamanho e do peso, não da caixa (o lint de caixa alta confere).

## 3. Pontuação

- **Rótulo não tem ponto final:** título, botão, rótulo de campo, item de menu, aba, Badge, cabeçalho de coluna.
- **Frase tem ponto final:** descrição, ajuda do campo, mensagem de erro, texto de vazio, corpo de Alert e de Toast.
- Sem travessão. Use vírgula, dois-pontos ou uma frase nova (o lint de travessão confere).
- Reticências só em estado que está acontecendo: "Salvando…", "Carregando…". Nunca para cortar texto à mão; o corte é do componente.

## 4. Gênero

**Escreva a frase sem marcar gênero.** Reescreva em vez de escolher um gênero ou usar x e @.

| Faça | Não faça |
| --- | --- |
| Boas-vindas | Bem-vindo, Bem-vindo(a), Bem-vindx |
| Quem aprova | O aprovador |
| Pessoa responsável | O responsável |
| Você foi adicionado ao grupo → Seu acesso ao grupo foi liberado | Você foi adicionado(a) ao grupo |

Quando o nome da pessoa está na frase e o produto sabe como ela prefere ser tratada, pode usar o gênero dela. Sem essa informação, frase neutra.

## 5. Ações

- **Verbo no infinitivo, com o objeto quando ajuda:** "Salvar", "Excluir chamado", "Enviar para aprovação". Nunca "OK", "Sim" ou "Confirmar" sozinho num diálogo: o botão diz o que vai acontecer.
- **O botão do diálogo repete o verbo do título.** Título "Excluir 3 chamados?", botão "Excluir".
- **Cancelar** é sempre "Cancelar" e vem antes; a ação vem por último, à direita.
- **Link diz para onde vai:** "Ver todos os chamados", nunca "Clique aqui".

## 6. Mensagens

| Tipo | Como escrever | Exemplo |
| --- | --- | --- |
| Erro de campo | O que está errado e, se não for óbvio, como corrigir | "Informe um e-mail com @." |
| Erro do sistema | O que não deu certo e o que a pessoa pode fazer | "Não foi possível salvar. Tente novamente." |
| Sucesso | O que aconteceu, no passado, curto | "Chamado salvo." |
| Vazio | O que falta e como começar | "Nenhum chamado aberto. Os chamados novos aparecem aqui." |
| Confirmação | Pergunta com a ação e o objeto; consequência na descrição | "Excluir 3 chamados?" / "Essa ação não pode ser desfeita." |
| Andamento | Gerúndio, com reticências | "Enviando 12 de 48…" |

## 7. Datas e horas

| Onde | Formato | Exemplo |
| --- | --- | --- |
| Tabela, campo, card, filtro | Data curta | 18/12/2026 |
| Dentro de uma frase | Por extenso | "O prazo vence em 18 de dezembro de 2026." |
| Hora | 24 horas, com dois dígitos | 14:30 |
| Data com hora | Data curta, "às", hora | 18/12/2026 às 14:30 |
| Período | Data inicial, "a", data final | 18/12/2026 a 22/12/2026 |

**Tempo relativo, só no mesmo dia:**

| Quando | Mostra |
| --- | --- |
| Menos de 1 minuto | agora |
| Menos de 1 hora | há 5 minutos |
| Hoje, há 1 hora ou mais | há 3 horas |
| Dia anterior (mesmo que há menos de 24 horas) | ontem às 22:00 |
| Antes disso | 16/12/2026 às 14:30 |

A data e a hora exatas ficam sempre no Tooltip do tempo relativo. Fuso horário só aparece quando a pessoa e o registro estão em fusos diferentes: "14:30 (horário de Brasília)".

## 8. Números

- **Separadores do Brasil:** ponto no milhar, vírgula no decimal. 1.234 e 1.234,5.
- **Percentual** sem espaço antes do símbolo: 12,5%.
- **Zero é zero,** nunca traço: 0, 0,00 ou R$ 0,00. O traço fica para valor que não existe (ficha da [Table](fichas/table.md)).
- **Unidade** com espaço: 15 MB, 30 dias, 2 horas.

**Abreviar números grandes:** a recomendação é abreviar no indicador (card de número, eixo e rótulo de gráfico), e o produto pode mostrar o número completo quando o tamanho exato importar.

| Valor | Abreviado | Completo |
| --- | --- | --- |
| 1.234 | 1,2 mil | 1.234 |
| 3.400.000 | 3,4 mi | 3.400.000 |
| 2.100.000.000 | 2,1 bi | 2.100.000.000 |
| R$ 1.250.000,00 | R$ 1,3 mi | R$ 1.250.000,00 |

Quando abrevia, o número completo fica no Tooltip. Em tabela e campo, o número é sempre completo.

## 9. Moeda

- **Real com símbolo e duas casas, sempre:** R$ 1.234,56 e R$ 1.200,00. Espaço entre o R$ e o número.
- **Negativo com sinal antes do símbolo:** -R$ 50,00. A cor de erro só quando o negativo é um prejuízo ou um problema; um estorno ou um desconto fica na cor do texto.
- **Outra moeda,** pelo símbolo dela no mesmo formato: US$ 1.234,56, € 1.234,56.
- **Na tabela:** a coluna continua **centralizada**, como toda coluna da tabela, e os valores ficam **alinhados à direita entre si**, num bloco de largura fixa que fica no centro da coluna. Assim as vírgulas e os centavos se alinham sem a coluna sair do centro (ficha da [Table](fichas/table.md)).

## 10. Documentos e contatos

O formato de CPF, CNPJ, CEP e telefone é o das máscaras da ficha [Validações BR](fichas/validacoes-br.md): 123.456.789-09, 12.345.678/0001-95, 01310-100, (11) 91234-5678. Na tela, o documento aparece sempre com a máscara; sem máscara, só no valor que vai ao servidor.

## O que muda no código

Nada pendente.
