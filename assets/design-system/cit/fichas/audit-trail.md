# Audit Trail

**Para que serve:** mostrar as alterações de um registro: quem alterou, quando e, campo a campo, o valor de antes e o de depois.
**Status:** `beta` · **Código:** `registry/cit/ui/audit-trail.tsx` (monta `Timeline` e `UserAvatar`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A aba Histórico de um registro, para auditoria (chamado, contrato, cadastro) | Só a sequência de eventos importa, sem os valores → **Timeline** |
| Quem lê precisa saber o valor anterior | É a atividade de várias pessoas em vários registros → **Activity Feed** |

## Anatomia

Uma Timeline. Cada entrada: avatar de quem alterou (ou o ícone do sistema), "**Nome** alterou 2 campos" (ou a `action` própria, como "criou o chamado"), data e hora, e o quadro das mudanças: o nome do campo e, ao lado, o valor antigo riscado, a seta e o valor novo.

## Variantes e tamanhos

Uma só.

## Conteúdo

- **Campo:** o mesmo rótulo do formulário.
- **Valores:** já formatados (datas e números por Intl, listas pelo nome, não pelo código).
- **Valor vazio:** "Não informado" (`labels.empty`), sem riscado.
- **Resumo:** "alterou 1 campo" ou "alterou N campos"; `action` troca a frase (criação, exclusão, mudança sem campos).
- **Textos por prop** (ADR-0014): `labels.summary`, `labels.empty`, `labels.from`, `labels.to`, `labels.system`.

## Estados

Não é interativo. Carregando: `ListSkeleton` com `avatar`. Sem alterações: **Empty**.

## Comportamento e teclado

Sem teclado próprio. **A decidir pela UX:** recolher as mudanças de entradas longas e mostrar texto longo (descrição) com diferença marcada.

## Responsivo

Abaixo de 640px, o nome do campo fica em cima e os valores embaixo. Valores longos quebram linha.

## Acessibilidade

- O "de" e o "para" estão no texto, lidos pelo leitor de tela: "Status, de Em andamento para Aguardando peça". O riscado e a seta são só visuais.
- A cor não marca a mudança.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Prioridade: Média → Alta" com quem e quando | "Registro alterado" |
| Valor pelo nome ("Suporte N1") | Valor pelo código interno ("grp_0042") |
| "Não informado" no valor vazio | Seta saindo de um espaço em branco |
| Vermelho e verde nunca como o único sinal de antes e depois | Antigo em vermelho e novo em verde, sem texto |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: as da Timeline; quadro de mudanças com borda, fundo `muted` a 40%, 16px de espaço interno e 8px entre as linhas; campo e valores em 1 por 2 da largura a partir de 640px; seta de 16px.

## O que muda no código

- Componente novo.
- **A decidir pela UX:** diferença dentro de texto longo; recolher entradas com muitos campos; filtro por campo ou por pessoa.
