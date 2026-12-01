# Lacunas · o que a spec não respondeu

Toda pergunta que a spec não respondeu entra aqui. Não é falha do dev: é defeito da spec, e a
correção vai para a branch de UX.

**Tipo** (diz se o dev trava ou segue):

- **Negócio:** regra de negócio ou dado. **Trava**, chama o PX.
- **Comportamento:** o que acontece, para onde leva, o que aparece em cada estado, o que está escrito. **Trava**, chama o PX.
- **Visual:** coberto pelo @cit ou pela referência. **Segue** pelo @cit e pela imagem, e anota.
- **Montagem:** stack do dev ou defeito do pacote. **Segue**, e anota.

Na dúvida, trava. Regra de negócio nunca é decidida pelo dev.

**Como usar (dev):** no que trava, segure aquele ponto, siga com o que não depende dele e chame o PX
responsável numa issue ou no canal do produto. No que segue, anote o que faltou e o que você fez.
**Como usar (PX):** responda o que travou (o PX é o dono do produto), corrija a spec, a história
ou a referência na origem e marque a entrega em que a correção saiu. A linha só fecha quando a
correção está na branch de UX. Se uma lacuna marcada como Visual ou Montagem precisou ser refeita,
corrija o Tipo: era de comportamento.

| # | Data | Tela / componente | Tipo | Lacuna | O que o dev fez (só no que segue) | Resposta do PX | Saiu em |
|---|---|---|---|---|---|---|---|
| 1 | <AAAA-MM-DD> | <tela> | <Negócio, Comportamento, Visual ou Montagem> | <o que faltou ou contradisse> | <o que foi feito> | <resposta> | <label> |
