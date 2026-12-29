## O Design System é obrigatório em toda UI

Vale para toda sessão, frente ou subagente que cria, altera ou testa UI:

1. **Antes de construir:** tela nova passa pela `px-request` e pela `px-proto`; ajuste em tela pronta, pela `px-change`.
   Abra a ficha de **cada** componente usado em `docs/design-system/fichas/` e o guia do grupo em
   `docs/design-system/guias-de-escolha.md`. A versão vigente é a do ARK (espaço `ds-cit`): na dúvida, ou se a cópia
   local não tiver o componente, consulte lá.
2. **A ficha manda em como cada componente é usado.** Uma tela pronta fora da ficha não é precedente: é divergência
   a levar ao PX responsável.
3. **No QA e antes do commit:** confira a tela também contra as fichas e diga quais abriu. `cit-check` e `lint` sem
   erro não provam isso: eles não verificam as regras de uso.
4. **Exceção só com o ok específico do PX responsável.** Ao pedir, cite a regra, a ficha e o que ela manda fazer. O ok
   dado a um conjunto ou a um commit não aprova exceção.
5. **Quem divide o trabalho** repete esta seção na instrução de cada frente e só aceita a entrega com a lista das
   fichas abertas.
