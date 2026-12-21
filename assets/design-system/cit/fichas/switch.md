# Switch

**Para que serve:** ligar ou desligar uma configuração com efeito imediato, sem botão Salvar.
**Status:** `stable` (0.2.0) · **Implementação de referência:** React (@cit), no fim da ficha. Rótulo e ajuda seguem a ficha do [Field](field.md)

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

## Tamanhos

| Tamanho | Trilho | Identificador | Quando usar |
|---|---|---|---|
| Pequeno | 14 × 24 | `sm` | Linha de tabela e listas densas |
| Médio | 18 × 32 | `default` | Listas de configurações e o caso comum |

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Trilho (`role="switch"`) | Sim |
| 2 | Bolinha, que corre no trilho | Sim |
| 3 | Anel de salvando, dentro da bolinha | Só salvando |
| 4 | Rótulo, numa linha (Field em linha) | Sim, sempre visível |
| 5 | Ajuda, embaixo do rótulo | Não. Para dizer o efeito quando não é óbvio |

**Posição do rótulo:** numa lista de configurações, rótulo e ajuda à esquerda e o Switch alinhado à direita da linha. Solto, o Switch vai à esquerda do rótulo, como o Checkbox.

### Medidas por tamanho

| Medida | `default` | `sm` | Origem |
|---|---|---|---|
| Trilho (altura × largura) | 20 × 32px | 14 × 24px | `h-5 w-8`, `h-3.5 w-6` |
| Bolinha | 16px | 12px | `size-4`, `size-3` |
| Anel de salvando | 12px | 10px | `size-3`, `size-2.5` |
| Raio | total | total | `rounded-full` |
| Borda | 1px, transparente | igual | `border-transparent` |
| Sombra do trilho | `--sh-flat` (nenhuma no desabilitado) | igual | `shadow-flat` |
| Área de toque abaixo de 768px | 44 × 44px, invisível, sem mudar o desenho | igual | utilitário `touch-target` do tema |
| Espaço entre Switch e rótulo | 8px | 8px | `gap-2` do Field em linha |
| Padding | não tem | não tem | |

### Cores por estado

| Estado | Trilho | Bolinha |
|---|---|---|
| Desligado | `--input`, cheio também no escuro (decidido em 20/12/2026: a 80%, ficava a 2,88:1 do card) | `--background` (no escuro, `--foreground`) |
| Ligado | `--primary` | `--background` (no escuro, `--primary-foreground`) |
| Hover, ligado | `--primary-hover` | igual ao estado |
| Hover, desligado | `--input-hover`, um tom acima do `--input` (no escuro, mais claro e a 80%, para a bolinha ficar a 3,42:1 do trilho) (decidido em 17/12/2026; no escuro clareia, decidido em 20/12/2026: escurecer deixava o trilho a 1,96:1 do card) | igual ao estado |
| Foco | igual ao estado; contorno de 2px em `--ring`, afastado 2px | igual ao estado |
| Desabilitado, ligado ou desligado | `--disabled-fill`, sem sombra | `--disabled-text` |
| Salvando | igual ao estado; cursor de progresso | anel em `--primary` |

Rótulo e ajuda seguem a ficha do Field (desabilitado: `--disabled-text`).

### Tipografia

- Rótulo: `text-label` (14px, peso 500).
- Ajuda: `text-body` (14px).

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
| Hover | Trilho um tom acima: ligado, `--primary-hover`; desligado, `--input-hover` (decidido em 17/12/2026). No escuro os dois clareiam, como o resto do tema escuro | Ponteiro em cima |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Desabilitado | Trilho em `--disabled-fill`, ligado ou desligado, bolinha em `--disabled-text` e rótulo em `--disabled-text`. Sem opacidade (decisão 18); a posição da bolinha diz o estado | A configuração não pode mudar agora (sem permissão, depende de outra) |
| Salvando | A bolinha já está na nova posição, com um anel pequeno girando dentro dela; o Switch fica bloqueado e marcado como ocupado (`aria-busy`) (decisão da UX, 2026-11-26) | Entre o clique e a resposta do servidor |

**Desabilitado sem explicação** só quando o motivo é óbvio. Se a pessoa vai se perguntar ("por que não consigo ligar?"), a ajuda da linha diz o motivo.

## Comportamento

- **Teclado:** Tab chega ao Switch; Espaço liga e desliga.
- **Clicar no rótulo também alterna.** A área de clique é a linha toda.
- **O efeito é imediato.** Não há Salvar nem Cancelar. O que mudou vale na hora, para a pessoa e para quem for afetado.
- **Quando grava no servidor, segue o Guia 8, como o botão** (decisão da UX, 2026-11-26): o Switch muda na hora, mostra o carregamento e fica bloqueado até a resposta, sem aceitar outro clique. O Switch fica marcado como ocupado, e uma região de anúncio ao lado dele lê **"Salvando"** no início e **"Salvo"** no fim, ou a mensagem do erro quando a gravação falha (decidido em 18/12/2026).
- **Sucesso:** o Switch fica na nova posição e o toast de sucesso aparece, como no botão (Guia 8) (decisão da UX, 2026-11-26).
- **Erro:** o Switch volta à posição anterior e um toast diz o que falhou (Guia 8). Quem monta controla o valor: muda na hora, liga o salvando durante a gravação e, no erro, volta o valor anterior.
- **Nunca abre confirmação.** Se a mudança precisa de "Tem certeza?", não é Switch: é Button com Alert Dialog.

## Responsivo

- No celular, área de toque de no mínimo 44 × 44px (decisão 18): abaixo de 768px, o trilho tem uma área invisível de 44px em volta, sem mudar o desenho. O rótulo ligado também é clicável.
- O Switch continua alinhado à direita da linha; o rótulo quebra em mais linhas, nunca empurra o Switch para baixo.
- No celular, use o tamanho médio, mesmo em lista densa.

## Acessibilidade

- **Rótulo ligado ao Switch**, sempre (o `for` do rótulo com o mesmo `id`). O leitor de tela anuncia "Notificações por e-mail, chave, ligado".
- **Switch sem rótulo visível** (linha de tabela): nome acessível obrigatório que identifica o registro ("Ativar grupo Suporte N1").
- **Estado não só pela cor:** a posição da bolinha também muda.
- **Gravação no servidor é anunciada** (decidido em 18/12/2026): "Salvando" ao começar e "Salvo" ao terminar, ou a mensagem do erro. A região de anúncio fica fora do Switch, para não entrar no nome dele.
- Mudança que falhou e voltou: o toast de erro também é anunciado.
- Foco sempre visível.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Switch numa tela de preferências sem botão Salvar | Switch num formulário com Salvar (use Checkbox) |
| "Notificações por e-mail", o mesmo rótulo ligado ou desligado | "Ativar notificações" que vira "Desativar notificações" |
| Excluir com Button e Alert Dialog | Switch "Excluir após 30 dias" que apaga na hora, sem confirmação |
| Switch voltando à posição anterior quando a gravação falha, com toast | Switch ligado na tela que não valeu no servidor |
| Toggle para o negrito na barra do editor | Switch numa barra de ferramentas |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/switch.tsx`, sobre o `Switch` do Base UI (o trilho é o `Root`, a bolinha é o `Thumb`).

| Contrato | No React |
|---|---|
| Valor | `checked`, `onCheckedChange` |
| Tamanho | `size="sm"` ou `size="default"` (padrão) |
| Salvando | `loading` |
| Anúncio da gravação | `announce`: `start` (padrão "Salvando"), `end` (padrão "Salvo") e `error` (sem padrão; passe a mensagem junto com o fim do `loading` quando falhar). A região existe quando `loading` ou `announce` é passado; `false` desliga |
| Desabilitado | `disabled` |
| Rótulo | `FieldLabel`, numa linha `Field orientation="horizontal"` |
| Ajuda | `FieldDescription` dentro de `FieldContent` |

O que o React já faz sozinho:
- Com `loading`, a troca é recusada no Base UI (`eventDetails.cancel()`), sem `disabled` (que pintaria de desabilitado) e sem `readOnly` (que seria anunciado como somente leitura); marca `aria-busy` e `data-loading`.
- O `Root` do Base UI é um `<span>`: o desabilitado é `data-disabled`, e não `:disabled`.
- Com `loading` passado, uma região `aria-live="polite"` (`data-slot="switch-announce"`, `sr-only`) fica ao lado do `Root`, como a do Button: lê o `start` quando o `loading` liga e, quando desliga, o `error` se houver, senão o `end`. O Switch passa a devolver dois elementos; quem o usa como `render` de outro componente não passa `loading` ou passa `announce={false}`.

```tsx
async function mudar(ligado: boolean) {
  setLigado(ligado)
  setErro(undefined)
  setSalvando(true)
  try {
    await salvarPreferencia(ligado)
    toast.success("Preferência salva.")
  } catch {
    setLigado(!ligado)
    setErro("Não foi possível salvar a preferência.")
    toast.error("Não foi possível salvar a preferência.")
  } finally {
    setSalvando(false)
  }
}

<Field orientation="horizontal" fieldId="email">
  <FieldContent>
    <FieldLabel>Notificações por e-mail</FieldLabel>
    <FieldDescription>Quando um chamado da sua fila mudar de situação.</FieldDescription>
  </FieldContent>
  <FieldControl>
    <Switch
      checked={ligado}
      loading={salvando}
      announce={{ error: erro }}
      onCheckedChange={mudar}
    />
  </FieldControl>
</Field>
```

## O que muda no código

Nada pendente.
