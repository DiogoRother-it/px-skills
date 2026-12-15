# Switch

**Para que serve:** ligar ou desligar uma configuração com efeito imediato, sem botão Salvar.
**Status:** `stable` (0.2.0) · **Código:** `registry/cit/ui/switch.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A mudança vale **na hora**, sem Salvar ("Receber notificações por e-mail") | A opção vale ao salvar o formulário → **Checkbox** (Guia 2) |
| O estado é binário: ligado ou desligado | Está num formulário com botão Salvar, mesmo que seja uma opção só → **Checkbox** (Guia 2) |
| A ação é reversível: desligar desfaz o ligar | Ligar ou desligar um formato ou filtro numa barra de ferramentas → **Toggle** (Guia 2) |
| Ativar ou desativar um registro numa lista de configurações ou numa linha de tabela | Alternar como o conteúdo aparece (lista ou grade) → **Toggle Group** (Guia 2) |
| | A escolha tem mais de duas saídas → **Radio** (Guia 2) |
| | A ação é destrutiva ou irreversível, ou pede confirmação → **Button** com **Alert Dialog** (Guia 3) |

**Parecidos:** Guia 2 (ligar e escolher).

## Qual usar (Guia 2)

| Situação | Use |
|---|---|
| Marcar uma opção que vale ao salvar o formulário | Checkbox |
| Ligar ou desligar algo com efeito imediato, sem salvar | **Switch** |
| Ligar ou desligar um formato ou filtro numa barra de ferramentas | Toggle |
| Alternar como o mesmo conteúdo aparece | Toggle Group |
| Trocar de conteúdo na mesma página | Tabs |
| Escolher o valor de um campo de formulário | Radio |

**Nunca Switch dentro de formulário com botão Salvar.** A pessoa liga o Switch, acha que já valeu e sai sem salvar. Se a tela tem Salvar, todas as opções binárias dela são Checkbox.

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Trilho e bolinha | `Switch` (o trilho é o `Root`, a bolinha é o `Thumb`) | Sim |
| Rótulo | `FieldLabel`, numa linha `Field orientation="horizontal"` | Sim, sempre visível |
| Ajuda | `FieldDescription` dentro de `FieldContent`, embaixo do rótulo | Não. Para dizer o efeito quando não é óbvio |

**Posição do rótulo:** numa lista de configurações, rótulo e ajuda à esquerda e o Switch alinhado à direita da linha. Solto, o Switch vai à esquerda do rótulo, como o Checkbox.

## Tamanhos

| Tamanho | Trilho | Nome no código | Quando usar |
|---|---|---|---|
| Pequeno | 14 × 24 | `size="sm"` | Linha de tabela e listas densas |
| Médio | 18 × 32 | padrão | Listas de configurações e o caso comum |

## Conteúdo

- **O rótulo diz o que fica ligado**, e não muda com o estado: "Notificações por e-mail", nunca "Ativar notificações" que vira "Desativar notificações".
- **Sem "Ligado" e "Desligado" escritos ao lado.** A posição e a cor da bolinha já dizem, e o leitor de tela anuncia o estado.
- **Afirmativo.** Ligado quer dizer sim. Evite "Não exibir…".
- **Ajuda** quando o efeito não é óbvio ou atinge outras pessoas ("Os agentes do grupo passam a ver este campo").
- Primeira letra maiúscula, o resto minúsculo. Sem ponto final no rótulo.
- **Sem asterisco e sem erro de validação.** O Switch sempre tem um valor válido (ligado ou desligado).

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Desligado | Trilho `--input`, bolinha `--background` à esquerda | Sempre |
| Ligado | Trilho `--primary`, bolinha à direita | A configuração está ativa |
| Hover | Trilho um tom acima (hoje não muda) | Ponteiro em cima |
| Foco | Borda `--ring` e anel de 3px a 50% | Navegando pelo teclado |
| Desabilitado | **Opacidade de 50%**, ligado ou desligado (decisão 4: controles usam opacidade). Hoje o código não mostra nada. Ver "O que muda no código" | A configuração não pode mudar agora (sem permissão, depende de outra) |
| Salvando | A bolinha já está na nova posição, com um anel pequeno girando dentro dela; o Switch fica bloqueado (decisão da UX, 2026-11-26) | Entre o clique e a resposta do servidor |

**Desabilitado sem explicação** só quando o motivo é óbvio. Se a pessoa vai se perguntar ("por que não consigo ligar?"), a ajuda da linha diz o motivo.

## Comportamento

- **Teclado:** Tab chega ao Switch; Espaço liga e desliga.
- **Clicar no rótulo também alterna.** A área de clique é a linha toda.
- **O efeito é imediato.** Não há Salvar nem Cancelar. O que mudou vale na hora, para a pessoa e para quem for afetado.
- **Quando grava no servidor, segue o Guia 8, como o botão** (decisão da UX, 2026-11-26): o Switch muda na hora, mostra o carregamento e fica bloqueado até a resposta, sem aceitar outro clique. O leitor de tela ouve o início e o fim, e o Switch fica marcado como ocupado.
- **Sucesso:** o Switch fica na nova posição e o toast de sucesso aparece, como no botão (Guia 8) (decisão da UX, 2026-11-26).
- **Erro:** o Switch volta à posição anterior e um toast diz o que falhou (Guia 8).
- **Nunca abre confirmação.** Se a mudança precisa de "Tem certeza?", não é Switch: é Button com Alert Dialog.

## Responsivo

- No celular, a linha inteira (rótulo e Switch) é clicável e tem no mínimo 44px de altura.
- O Switch continua alinhado à direita da linha; o rótulo quebra em mais linhas, nunca empurra o Switch para baixo.
- No celular, use o tamanho médio, mesmo em lista densa.

## Acessibilidade

- **Rótulo ligado ao Switch**, sempre (`FieldLabel` com o mesmo `id`). O leitor de tela anuncia "Notificações por e-mail, chave, ligado".
- **Switch sem rótulo visível** (linha de tabela): nome acessível obrigatório que identifica o registro ("Ativar grupo Suporte N1").
- **Estado não só pela cor:** a posição da bolinha também muda.
- Mudança que falhou e voltou: o toast de erro é anunciado.
- Foco sempre visível.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Switch numa tela de preferências sem botão Salvar | Switch num formulário com Salvar (use Checkbox) |
| "Notificações por e-mail", o mesmo rótulo ligado ou desligado | "Ativar notificações" que vira "Desativar notificações" |
| Excluir com Button e Alert Dialog | Switch "Excluir após 30 dias" que apaga na hora, sem confirmação |
| Switch voltando à posição anterior quando a gravação falha, com toast | Switch ligado na tela que não valeu no servidor |
| Toggle para o negrito na barra do editor | Switch numa barra de ferramentas |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: trilho de 18,4 × 32px com bolinha de 16px (padrão) e trilho de 14 × 24px com bolinha de 12px (`sm`); raio total; borda transparente de 1px. Ligado em `--primary`; desligado em `--input`. Linha montada com `Field` horizontal: 8px entre o Switch e o rótulo; rótulo de 14px peso 500; ajuda de 14px.

## O que muda no código

- **O desabilitado não aparece.** As classes usam `disabled:` e `group-disabled/switch:`, que casam a pseudo-classe `:disabled`. O `Switch.Root` do Base UI é um `<span>` (confirmado no `SwitchRoot.d.ts`, Base UI 1.8.0), que nunca é `:disabled`. Mesmo defeito já corrigido no `checkbox.tsx`. Trocar por `data-disabled:` e `group-data-disabled/switch:` e, pela decisão 4, aplicar opacidade de 50% em vez das cores de campo (`--disabled-fill`, `--disabled-bg`).
- **Rótulo do desabilitado:** o `Label` usa `peer-disabled:opacity-50`, que também não vale. Trocar por `peer-data-disabled:`.
- **Altura do padrão:** o trilho tem 18,4px (`h-[1.15rem]`), número solto, fora da escala.
- **Hover:** não há estilo.
- **Salvando:** não há estado de carregamento nem retorno automático ao valor anterior no erro. Depende da decisão da UX acima.
- **Área de toque de 44px no celular:** nada no código garante.
- **Documentação de padrões:** o `ds-patterns.md` lista o Switch entre os componentes do formulário com Salvar. Contradiz o Guia 2 e a própria entrada do Switch na documentação de componentes. Tirar o Switch dessa lista.
- **Documentação de componentes:** diz que o Switch não tem tamanhos; o código tem `sm` e padrão. Lista "Hover" como estado, que o código não tem.

Das decisões da UX de 2026-11-26:
- Estado de carregamento no Switch (`loading`): anel na bolinha, bloqueado, `aria-busy`, e a mesma região de anúncio do Button.
