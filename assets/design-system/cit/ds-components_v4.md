# DS Components v4 — Stack shadcn/ui

> **O que é este arquivo**
> Specs de comportamento de todos os componentes do Design System — anatomia, estados, variações, tamanhos, regras de uso e acessibilidade.
> Define o "o quê" e o "como" de cada componente, independente de produto.
> Idêntico ao `ds-components.md` original, com uma seção nova: mapeamento de cada componente pro shadcn/ui.
>
> **Quando consultar**
> Sempre que for construir, revisar ou validar um componente. Antes de qualquer implementação, verificar: o componente existe aqui? Quais são seus estados? Há variação mais adequada ao contexto? O shadcn já resolve isso pronto, ou precisa de composição?
>
> **Hierarquia dos documentos**
> `ds-foundations_v4.md` → tokens, escalas, princípios (consultar para valores de base)
> `ds-components_v4.md` (este) → specs de componente + mapeamento shadcn/ui
> `ds-patterns.md` → como componentes se organizam em telas
> `uikit-[projeto].html` → implementação visual real (prevalece sobre este arquivo para valores visuais)
> `Engineering-directives_v4.md` → regras de implementação técnica na stack shadcn/ui
>
> **Regra geral**
> Sempre reutilizar um componente existente antes de criar um novo. Se nenhum componente existente serve, sinalizar — não inventar.

---

## As fichas mandam

Cada componente tem uma **ficha de uso** em [`fichas/`](fichas/README.md): para que serve, quando usar e quando não usar, estados, comportamento, acessibilidade e o que ainda diverge no código. **Quando a ficha e este documento discordam, vale a ficha.** Os grupos de componentes parecidos têm um guia de escolha em [`guias-de-escolha.md`](guias-de-escolha.md), e as decisões que as fichas citam ("decisão 4") estão em [`decisoes-ux.md`](decisoes-ux.md).

Este documento continua valendo para o que as fichas não cobrem (mapeamento shadcn/ui, histórico de implementação).

---

## Hierarquia de fontes por tipo de pergunta

> **Esta seção é a regra, não uma convenção.** Ela existe porque uma cadeia inteira de
> especificação, protótipo e revisão deixou passar seis divergências do design system em
> componentes que estavam **dentro** do catálogo. A causa medida: quem construía consultava
> só este documento, e este documento não é a fonte mais completa nem a mais atual para
> **anatomia**.

| A pergunta é sobre | A fonte é | Por quê |
|---|---|---|
| **Anatomia** — quais partes o componente tem, quais props aceita, o que já vem pronto | o `.tsx` em `src/components/ui/` | É o mais completo e o mais atual. Os componentes desta biblioteca são comentados decisão por decisão, e essas decisões não estão em lugar nenhum além do arquivo |
| **Comportamento e regra de uso** — quando usar, qual variação, o que é proibido | a ficha do componente em [`fichas/`](fichas/README.md); depois, este documento | A ficha é a regra validada pela UX. Este documento fica para o que ela não cobre |
| **Valor de cor** | `src/index.css` | O CSS real prevalece sobre a doc para valor visual |
| **Exemplo de composição** | `src/showcase/` | **Auditável, nunca verdade.** Ver a regra abaixo |

**O showcase é auditável, nunca verdade.** Ao copiar dele, confira contra a spec deste
documento e contra o `.tsx`. Se divergir, **a spec ganha** e a divergência do showcase vira
débito registrado. Isto não é desconfiança gratuita: o `showcase/Dados.tsx` chegou a ter
duas paginações que divergiam desta spec e uma da outra, e é o arquivo que todo projeto novo
copia.

### Todo componente tem regra

O índice está em [`fichas/README.md`](fichas/README.md). Os componentes que não têm entrada própria neste documento (`accordion`, `alert-dialog`, `badge`, `collapsible`, `command`, `context-menu`, `dropdown-menu`, `field`, `internal-control`, `label`, `multi-select`, `navigation-menu`, `password-input`, `responsive-dialog`, `separator`, `toggle`, `toggle-group`, `unsaved-guard` e as peças de IA) têm a regra na ficha. O `label` segue a ficha do `field`; o `password-input`, a do `input`; o `date-range-picker` e o `date-time-picker`, a família Date Picker abaixo.

Um componente novo só entra no catálogo com ficha. Divergir do `.tsx` continua sendo divergência declarada.

⚠️ **Dois pares são armadilha de escolha, e já produziram defeito:** `accordion` × `collapsible` (Guia 7) e `multi-select` × `combobox` (Guia 1). Antes de escolher entre eles, leia o guia.

---

## Mapeamento shadcn/ui

Antes de implementar qualquer componente abaixo, checar esta tabela. "Direto" significa que o shadcn resolve pronto via CLI. "Composição" significa montar com mais de uma primitiva shadcn/Radix — documentar a composição no próprio arquivo do componente quando isso acontecer. "Sem equivalente" significa que não existe solução shadcn/Radix, nem por composição — precisa de biblioteca externa ou construção própria.

| Componente | Status shadcn/ui | Observação |
|---|---|---|
| Button | Direto | `Button`, variantes via prop `variant` |
| Icon Button | Direto | `Button` com `size="icon"` |
| Button Group | Composição | Flex de `Button`; sem variante segmentada (regra na ficha) |
| Floating Action Button | Sem equivalente | Construir com `Button` + posicionamento próprio |
| Split Button | Composição | `Button` + `DropdownMenu` |
| Input Text | Direto | `Input` |
| Textarea | Direto | `Textarea` |
| Select Base | Direto | `Select` |
| Select com Busca (Autocomplete) | Composição | `Combobox` do @cit (`Popover` + `Command`): o valor sempre sai da lista |
| Multi Select | Composição | `MultiSelect` do @cit (`Popover` + `Command` + `Badge`) |
| Async Select | Composição | `Combobox` do @cit com `loading`, `error` e `onSearch` |
| Combobox de valor livre | Não existe | Só entra no DS quando um produto pedir (decisão da UX). Valor único livre é Input; vários valores livres, Tag input |
| Checkbox | Direto | `Checkbox` |
| Radio | Direto | `RadioGroup` |
| Switch | Direto | `Switch` |
| Date Picker Single | Composição | `Calendar` + `Popover` |
| Date Range Picker | Composição | `Calendar` (modo range) + `Popover` |
| Date Time Picker | Composição | `Calendar` + `Popover` + input de hora à parte — sem receita pronta |
| Slider (Single/Range/Step) | Direto | `Slider` — range e step são configuração do mesmo componente |
| Upload (todas as variações) | Sem equivalente | Não existe no shadcn. Usar input file nativo estilizado, ou lib externa (ex: react-dropzone) para variação com dropzone |
| Alert | Direto | `Alert` |
| Toast | Direto | `Sonner` (recomendação oficial do shadcn/ui para toast) |
| Loading | Construção própria do @cit | `Loading`, sobre o `Loader2` do Lucide, o mesmo do Button. O spinner do shadcn saiu do DS (decisão 10); regra na ficha |
| Skeleton | Direto | `Skeleton` |
| Progress | Direto | `Progress` |
| Navbar | Composição | `NavigationMenu` + layout próprio |
| Sidebar | Direto | `Sidebar` (componente oficial do shadcn/ui) |
| Tabs | Direto | `Tabs` |
| Breadcrumb | Direto | `Breadcrumb` |
| Pagination | Direto | `Pagination` |
| Stepper | Sem equivalente | Não existe pronto — construir sobre `Progress`/lista numerada, ou usar lib externa |
| Link | N/A | Elemento nativo estilizado, não é componente shadcn |
| Card (todas as variações) | Direto | `Card` — variações (Resumo/Informativo/Interativo) são composição de conteúdo, não componentes diferentes |
| Data Table básica | Direto | `Table` |
| Table com Interações / Expansão | Direto | `Table` com `useTableSort`, `useTablePagination` e `TablePagination`, sem TanStack. Linha que expande ainda será criada |
| Data Grid avançada | Sem equivalente | Exceção documentada — usar `TanStack Table` (ou similar) como motor, casca visual em Tailwind/shadcn |
| Drawer | Direto | `Sheet` (nome do componente no shadcn/ui) |
| Modal | Direto | `Dialog`. Modal e Dialog são um componente só, com os tamanhos `sm`, padrão, `lg` e `fullscreen` |
| Dialog (confirmação) | Direto | `AlertDialog`: confirmação de ação destrutiva ou irreversível (Guia 3). O `Dialog` fica para a tarefa curta |
| Popover | Direto | `Popover` |
| Tooltip | Direto | `Tooltip` |

---

## Índice de componentes

- **Actions** → Button, Icon Button, Button Group, Floating Action Button, Split Button
- **Inputs** → Input Text, Textarea, Select (família), Combobox, Checkbox, Radio, Switch, Date Picker (família), Slider (família), Upload (família)
- **Feedback** → Alert, Toast (componente `sonner`), Loading, Skeleton, Progress
- **Navegação** → Navbar, Sidebar, Tabs, Breadcrumb, Pagination, Stepper, Link
- **Data Display** → Card (família), Table (família)
- **Overlay / Surface** → Sheet (antigo Drawer), Dialog (antigo Modal), Popover, Tooltip

---

## Actions

Componentes que permitem ao usuário **executar ações** — pontos de decisão e interação direta.

**Usar quando:** o usuário precisa executar uma ação, existe decisão clara a ser tomada, ou é necessário disparar evento no sistema.
**Não usar quando:** a intenção é navegar (→ Navegação), exibir informação (→ Data Display), coletar dado (→ Inputs), ou comunicar estado (→ Feedback).

**Hierarquias possíveis:** Primária / Secundária / Terciária / Danger
**Formatos:** Texto + ícone / Apenas texto / Apenas ícone
**Tamanhos:** Small (32px) / Medium (40px) / Large (48px)
**Estados universais:** Default / Hover / Focus / Active / Disabled / Loading

**Regras gerais de Actions:**
- Apenas uma ação primária por contexto
- Labels claros e orientados à ação
- Ações destrutivas sempre usam Danger
- Fornecer feedback imediato após ação

**Qual usar?**

```
Ação principal da tela (salvar, enviar, confirmar)?
  → Button primário (só 1 por contexto)

Ação de apoio, importância visual reduzida?
  → Button secundário / terciário / ghost

Só ícone, espaço curto (toolbar, linha de tabela)?
  → Icon Button (exige tooltip)

Várias ações relacionadas lado a lado?
  → Button Group

Uma ação principal + variações no mesmo botão?
  → Split Button

Ação flutuante persistente (criar novo, sempre visível)?
  → Floating Action Button (exige tooltip)
```

---

### Button

**Descrição**
Executa ações dentro da interface. Comunica intenção, prioridade e consequência.

**Anatomia:** Container + Label + Ícone (opcional, `startIcon` e/ou `endIcon` — slots explícitos, não ícone solto misturado no texto) + Indicador de loading (opcional)

**Quando usar:** o usuário precisa executar uma ação clara com destaque na interface.
**Não usar:** ação secundária demais (→ Link), sem ação clara definida, excesso de botões na mesma área.

**Variações**

| Variação | Uso | Destaque |
|---|---|---|
| Primário (`default`) | Ação principal da tela | Máximo |
| Secundário (`secondary`) | Ações alternativas. Fundo branco com borda aparente. `outline` é sinônimo até sair | Menor que primário |
| Perigo (`destructive`) | Confirma a exclusão ou a ação irreversível | Alto, com cautela |
| Perigo secundário (`destructive-secondary`) | Excluir e Remover que não são a ação principal (borda e texto vermelhos) | Médio |
| Fantasma (`ghost`) | Ações de baixo impacto, barras de ferramenta | Discreto |
| Link (`link`) | Ação com cara de link. Une o antigo `tertiary` e o `link` | Mínimo |

Seis variantes (decisão 1 da UX, 2026-11-26).

**Tamanhos:** 24px (`xs`, só denso: dentro de linha de tabela, chip ou campo) / 32px (`sm`) / 40px (padrão) / 48px (`lg`). Fora do uso denso, o menor é 32px (decisão 3 da UX).

**Só ícone:** é um formato, não uma variante. Qualquer variante nos tamanhos `icon-xs` (24), `icon-sm` (32), `icon` (40) e `icon-lg` (48), sempre com tooltip, que dá o nome acessível (decisão 2 da UX).

**Ícone:** `startIcon` (esquerda), `endIcon` (direita), os dois juntos, ou nenhum — os três casos são só composição, não variações separadas do componente.

**Loading:**
- Desabilita o botão sozinho (não precisa passar `disabled` junto)
- Botão só-ícone: o spinner **substitui o ícone inteiro**
- Botão com label: o spinner **nasce sempre na posição de `endIcon`**, substituindo-o se houver um — nunca na posição de `startIcon`

**Regras:**
- **Apenas 1 botão primário por tela**
- Labels orientados à ação: "Salvar", "Enviar", "Excluir" — nunca "OK" ou "Confirmar" sem contexto
- Danger apenas em ações críticas
- Loading state durante processamento — não permite múltiplos cliques em ações críticas

**Acessibilidade:** Tab/Enter/Space, foco visível, label acessível (especialmente ícone-only), contraste adequado.

---

### Icon Button

**Descrição**
Botão representado apenas por ícone. Usado para ações compactas.

**Anatomia:** Container circular ou quadrado + Ícone

**Quando usar:** espaços reduzidos, ações recorrentes e reconhecíveis (editar, excluir), toolbars.
**Não usar:** quando a ação não é óbvia; ações críticas sem label.

**Tamanhos:** Small (32px) / Medium (40px) / Large (48px)

**Regras:**
- Ícone deve ser universalmente compreensível no contexto
- **Tooltip sempre obrigatório** — não é condicional a "quando a ação não é óbvia", vale para todo botão só-ícone sem exceção. Reforçado em nível de tipo na implementação (ver `Engineering-directives_v4.md`)
- Usar `aria-label` descritivo sempre (derivado automaticamente do texto do tooltip, se não for passado outro)

---

### Button Group

**Descrição**
Agrupamento de botões relacionados organizados como unidade.

**Anatomia:** Container do grupo + Botões (2 ou mais)

**Quando usar:** ações relacionadas, alternativas de escolha, filtros ou modos de visualização.
**Não usar:** ações não relacionadas, mais de 5 opções (considerar outro padrão).

**Variações:** Horizontal / Vertical (para escolha única entre opções, Toggle Group)
**Tamanhos:** Small (32px) / Medium (40px) / Large (48px)

**Regras:** Botões devem ser do mesmo contexto. Limitar a 3–5 itens.

---

### Floating Action Button (FAB)

**Descrição**
Botão flutuante que representa uma **ação principal global**, geralmente fixo na tela.

**Anatomia:** Container circular + Ícone

**Quando usar:** ação principal recorrente, interfaces mobile, criação rápida ("+ adicionar").
**Não usar:** quando há muitas ações diferentes, interfaces densas com muitas ações já visíveis.

**Regras:**
- Apenas 1 FAB por tela, representando ação principal global
- Sempre só-ícone → tooltip obrigatório, mesma regra do Icon Button
- Variação "speed dial": clique revela sub-ações empilhadas em coluna acima do botão principal (sem primitiva shadcn/Radix, ver mapeamento). Cada sub-ação também é só-ícone → também exige tooltip

---

### Split Button

**Descrição**
Combina ação principal com menu de ações secundárias.

**Anatomia:** Botão principal + Divisor + Botão secundário (abre menu) + Dropdown

**Quando usar:** existe ação padrão + variações, ações relacionadas com frequência diferente.
**Não usar:** apenas uma ação disponível, quando o menu pode confundir o usuário.

**Regra:** Ação principal deve ser clara; itens do menu devem ser diretamente relacionados.

---

## Inputs

Componentes que permitem ao usuário **inserir, selecionar ou modificar dados**.

**Usar quando:** usuário precisa fornecer dados, configurar algo, ou há fluxo de formulário.
**Não usar quando:** a informação é apenas exibida (→ Data Display), a ação é executar algo (→ Actions), intenção é navegar (→ Navegação).

**Regras gerais de Inputs:**
- Placeholder não substitui label — label deve ser sempre visível
- Campos obrigatórios claramente indicados
- Mensagens de erro específicas e úteis (não "campo inválido")
- Validação consistente em todos os inputs do sistema
- Labels associados corretamente (acessibilidade)

**Qual usar?**

```
Texto curto de linha única (nome, e-mail)?
  → Input Text

Texto longo (observações, descrição)?
  → Textarea

Escolher de uma lista pré-definida?
  → Select (ver família: Base / Busca / Multi / Async)

Escolher de uma lista longa ou vinda do servidor, buscando?
  → Combobox (o Select com busca; o valor sempre sai da lista)

Uma data ou período?
  → Date Picker (ver família)

Escolha binária ligada/desligada, efeito imediato?
  → Switch

Marcar uma ou várias opções (requer submissão)?
  → Checkbox

Escolher exatamente uma entre poucas opções visíveis?
  → Radio

Valor num intervalo, precisão não crítica?
  → Slider (ver família)

Enviar arquivo?
  → Upload (ver família)
```

---

### Input Text

**Descrição**
Entrada de dados textuais. Base para campos de busca e selects com digitação.

**Anatomia:** Label (sempre visível, ver a ficha do Field) + Campo + Placeholder + Helper text (opcional) + Mensagem de erro + Contador de caracteres (opcional) + Ícone (opcional, esquerda ou direita)

**Quando usar:** inserir dados textuais curtos ou médios, preencher formulários, realizar buscas, informações abertas sem opções pré-definidas.
**Não usar:** conjunto fechado de opções (→ Select), formato rígido (→ componente especializado), conteúdo longo (→ Textarea).

**Altura padrão:** 40px

**Estados:** Default / Focus (contorno de 2px na cor `--ring`, afastado 2px; a borda não muda) / Erro (borda `destructive` sólida + mensagem abaixo) / Disabled (fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text` — nunca opacidade reduzida, ver `ds-foundations_v4.md` §1)

**Validação:** pode ocorrer em tempo real, ao blur, ou ao submeter o formulário.

**Contador de caracteres:** opcional, é uma variável — pode existir ou não. Implementado via props `showCount` + `maxLength` juntos; sem os dois, não aparece nada. Posição: abaixo do campo, alinhado à direita.

---

### Textarea

**Descrição**
Entrada de textos longos e não estruturados — descrições, observações, justificativas.

**Anatomia:** Label (sempre visível, ver a ficha do Field) + Campo multilinha + Placeholder + Helper text (opcional) + Mensagem de erro + Contador de caracteres (opcional)

**Quando usar:** descrições longas, observações, comentários, conteúdo aberto não estruturado.
**Não usar:** conteúdo curto (→ Input Text), formato específico (→ componente especializado), seleção de opções (→ Select/Checkbox).

**Altura padrão:** 200px (comporta múltiplas linhas sem scroll imediato)

**Estados:** Default / Focus / Erro / Disabled (fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text` — nunca opacidade reduzida, ver `ds-foundations_v4.md` §1)

**Contador de caracteres:** opcional, é uma variável — pode existir ou não. Implementado via props `showCount` + `maxLength` juntos; sem os dois, não aparece nada. Posição: abaixo do campo, alinhado à direita.

---

### Select (família)

Permite selecionar uma ou mais opções de listas pré-definidas. Quatro variações por complexidade.

**Estrutura compartilhada:** Label (sempre visível, associado via `htmlFor`/`id`: clicar no label ativa o campo; ver a ficha do Field) + Campo de seleção + Placeholder + Helper text (opcional) + Mensagem de erro. Altura padrão: **40px**. Disabled: mesmo cinza real do Input/Button (`gray-100`/`gray-400`), vale nas 4 variações (Base, Busca, Multi, Async).

**Qual usar?**

Guia 1 (`guias-de-escolha.md`), detalhado nas fichas do Select, do Combobox e do Multi-select:

```
Uma opção de uma lista de até 7 fixas?
  → Select Base

Uma opção de uma lista de 8 ou mais, ou vinda do servidor (em qualquer quantidade)?
  → Combobox (o Select com busca)

Pode selecionar mais de uma opção?
  → Multi Select

Vários valores que a pessoa digita, fora de uma lista?
  → Tag input
```

**A regra da busca:** toda lista que abre ganha busca a partir de 8 opções, e sempre que as opções vêm do servidor. Até 7 opções fixas, abre sem busca. Vale também para o Multi Select.

**Select Base** (`Select`): seleção simples de listas curtas. Abre embaixo do campo ao clicar, fecha após seleção. Nunca tem busca.

**Select com Busca** (`Combobox`): filtragem por digitação, para listas de 8 ou mais ou vindas do servidor. O valor sempre sai da lista.

**Multi Select** (`MultiSelect`): múltiplas seleções. Por padrão, o campo mostra a contagem ("3 grupos selecionados"); na variante `badges`, os escolhidos aparecem também como etiquetas removíveis embaixo do campo.

**Async Select** (`Combobox` com `loading`, `error` e `onSearch`): dados carregados via API. Sempre com estado de carregamento e tratamento de erro.

---

### Combobox

**Descrição**
No código do @cit, o `Combobox` é o Select com busca: o valor sempre sai da lista. Cobre também o Async Select (`loading`, `error`, `onSearch`). A regra está na ficha do Combobox.

**Valor fora da lista:** o campo de texto livre com sugestões não existe no DS e só será criado quando um produto pedir (decisão da UX). Até lá, valor único livre é Input, e vários valores livres são Tag input.

**Quando usar:** uma opção de uma lista de 8 ou mais, ou vinda do servidor (Guia 1).

---

### Checkbox

**Descrição**
Seleção múltipla ou confirmação de uma opção. Requer submissão para efeito.

**Quando usar:** múltiplas opções independentes, confirmação de termos, seleção em lista.
**Não usar:** estado binário com efeito imediato (→ Switch), seleção única exclusiva (→ Radio).

**Estados:** Default / Checked / Indeterminate / Hover / Focus / Disabled

**Regra:** área de clique deve incluir o label — nunca só o checkbox visual.

---

### Radio

**Descrição**
Seleção única exclusiva entre opções de um grupo.

**Quando usar:** escolha exclusiva obrigatória entre opções, decisão que precisa ser explícita.
**Não usar:** múltiplas seleções (→ Checkbox), estado binário imediato (→ Switch), muitas opções (→ Select).

**Regras:**
- Sempre organizar em grupo lógico com label de grupo
- Deve haver sempre estado inicial claro (pré-selecionado ou nenhum, quando permitido)
- Até 5 opções, à vista (Guia 1); de 6 a 7 → Select; 8 ou mais, ou vindas do servidor → Combobox

---

### Switch

**Descrição**
Estado binário (ligado/desligado) com efeito **imediato**, sem necessidade de confirmação.

**Quando usar:** ativar/desativar funcionalidade, efeito instantâneo, ação reversível.
**Não usar:** decisão que precisa de confirmação (→ Checkbox), dentro de formulário com submissão posterior.

**Estados:** Off / On / Hover / Focus / Disabled / Salvando (`loading`)

**Tamanhos:** `sm` (trilho de 14 × 24, para linha de tabela e lista densa) e padrão (18 × 32).

**Regra:** mudança reflete imediatamente no sistema — se precisar de salvar, usar Checkbox.

---

### Date Picker (família)

Seleção de datas. Três variações por necessidade.

**Estrutura compartilhada:** Label (sempre visível, ver a ficha do Field) + Input + Placeholder com formato + Overlay de calendário + Navegação de mês/ano. Altura padrão: **40px**.

**Qual usar?**

```
Uma única data?
  → Date Picker (Single)

Intervalo de datas (início e fim)?
  → Date Range Picker

Data + horário?
  → Date Time Picker

Existem restrições de negócio (limites, datas bloqueadas)?
  → Tipo escolhido + validações configuradas
```

**Date Picker Single** — calendário para data única. Fecha após seleção. Padrão default do shadcn/Calendar, sem sidebar nem etapa de confirmação. Bloqueio de datas via prop `disabledDates` (ex: data de nascimento não pode ser futura → `{ after: new Date() }`).

**Date Range Picker** — dois calendários lado a lado (via `numberOfMonths={2}` do Calendar, que já resolve nativamente clique início/fim e troca de ordem). Diferente do Single: **não aplica direto** — sidebar de atalhos (Hoje/Ontem/Últimos 7 dias/Este mês/Mês anterior/Este trimestre/Trimestre anterior/Este ano, com detecção automática do atalho ativo pelas datas atuais) + contador de dias selecionados + rodapé com Limpar/Aplicar. Modelo herdado do range picker legado do projeto — mantido de propósito por já validado com o usuário. Usa `showOutsideDays={false}` (só aqui, não no Single/DateTime): num picker de dois meses, o dia que vaza pro mês vizinho apareceria duplicado e, quando é início/fim do período, pintado nos dois calendários.

**Date Time Picker** — Calendar (`mode="single"`) + Popover + campo de hora à parte. A hora usa `<Input type="time">` nativo (HH:mm, granularidade de minuto) em vez de selects de hora/minuto: mais simples e já traz teclado/acessibilidade de graça. Segue o mesmo padrão de duas etapas do Range Picker — edita em estado `pending` e só confirma via Limpar/Aplicar. Enquanto não houver data selecionada, o campo de hora e o botão Aplicar ficam desabilitados (o dia define a base; a hora só faz merge sobre ela). Bloqueio de datas via `disabledDates`, igual ao Single.

---

### Slider (família)

Seleção de valores em intervalo contínuo ou discreto.

**Estrutura compartilhada:** Label (sempre visível, ver a ficha do Field) + Track + Thumb + Valor mínimo e máximo.

**Qual usar?**

```
Valor único?
  → Slider (Single Value)

Intervalo (mínimo e máximo)?
  → Range Slider

Valores discretos com incrementos definidos?
  → Slider com Step/Ticks
```

**Regra geral:** usar slider apenas quando a interação visual agrega valor. Para precisão crítica, usar Input.

**Implementação:** as três variações são o mesmo `Slider` do shadcn/Radix, muda só a prop — Single `value={[n]}` (um thumb), Range `value={[a, b]}` (dois thumbs, Radix já ordena e limita), Step `step={n}` (incrementos discretos). Disabled é cinza real (Gray-200 track / Gray-300 range e thumb / Gray-100 fundo do thumb), não opacidade reduzida — mesma regra do Button/Input; como o Radix propaga `data-disabled` pra Track/Range/Thumb, cada parte é pintada direto. Foco igual ao resto do DS: contorno de 2px na cor `--ring`, afastado 2px (`focus-ring`, decisão 18). Exibir o valor atual ao lado do Label quando ele importa pro usuário.

---

### Upload (família)

Envio de arquivos. Quatro variações por complexidade.

**Qual usar?**

```
Um único arquivo, fluxo simples?
  → Upload Simples

Múltiplos arquivos?
  → Upload Múltiplo

Imagens ou conteúdo visual com preview?
  → Upload com Preview

Arquivos grandes, upload demorado, precisa de feedback de progresso?
  → Upload Assíncrono (com progresso)

Drag and drop melhora a experiência?
  → Adicionar Dropzone ao tipo escolhido
```

**Regras gerais:** informar restrições antes da interação (tipo, tamanho máximo), permitir remover/cancelar, tratar erros por arquivo.

**Implementação:** sem primitiva no shadcn/Radix (o registry tem 61 componentes, nenhum de arquivo) — construído sobre `<input type="file">` nativo. As quatro variações e o dropzone são combinações de props do mesmo componente `Upload`: Simples (padrão), Múltiplo (`multiple`), Preview (`preview` → thumbnail de imagem via `URL.createObjectURL`), Assíncrono (`simulateUpload` → barra de progresso) e Dropzone (`dropzone` → área de arrastar-e-soltar, soma a qualquer variação). O **dropzone é feito na mão** com os eventos nativos de drag (`onDragOver/onDragLeave/onDrop`), sem lib externa (decisão do projeto: evitar dependência). O progresso assíncrono é **MOCK** (timer), sem backend — trocar por progresso real de XHR/fetch na integração. A barra de progresso é interna e provisória (div + width dinâmico via `style`, regra 13) até o componente `Progress` do shadcn entrar na base; marcada com `INTEGRATION BOUNDARY`. Disabled é cinza real (Gray-200/100/400), não opacidade. Erro é por arquivo (tipo/tamanho), com cor `destructive`.

---

## Feedback

Componentes que comunicam ao usuário o **estado do sistema, resultado de ações ou informações relevantes**.

**Regras gerais:**
- Mensagens claras, objetivas e úteis — nunca "Erro ocorreu"
- Feedback de erro deve explicar como resolver
- Evitar múltiplos feedbacks simultâneos conflitantes
- Usar nível de interrupção adequado à gravidade

**Níveis de interrupção:**
- Não intrusivo → Toast, Skeleton
- Moderadamente intrusivo → Alert inline
- Altamente intrusivo → Modal, Dialog

**Qual usar?**

```
Confirmar resultado de uma ação, sem interromper (salvo, enviado)?
  → Toast

Comunicar estado persistente na tela (aviso, erro que vale para o formulário todo)?
  → Alert (4 variantes semânticas); erro de um campo fica no campo

Conteúdo ainda carregando, quero preservar o layout?
  → Skeleton

Operação com duração/etapas mensuráveis?
  → Progress (linear/circular)

Espera curta e indeterminada?
  → Loading (spinner)

Decisão que precisa interromper e bloquear o fluxo?
  → Modal / Dialog (ver Overlay / Surface)
```

---

### Alert

**Descrição**
Mensagens importantes e persistentes dentro da interface, sem bloquear o fluxo.

A regra de uso está na [ficha do Alert](fichas/alert.md).

**Anatomia:** Ícone (obrigatório) + Título (opcional) + Texto + Ação (opcional) + Fechar (opcional)

**Quando usar:** mensagens que precisam persistir (problemas de configuração, avisos de contexto), erro que vale para o formulário todo (o envio falhou). Erro de um campo fica no campo (Guia 8).
**Não usar:** mensagens temporárias (→ Toast), erro de um campo (→ mensagem do campo), situação que exige bloqueio (→ Modal/Dialog).

**Variações:** Success / Destructive (erro; `error` é nome antigo, decisão 5) / Warning / Info. Com ou sem ação. Sempre na largura do contêiner.

**Estados:** Default / Dismissed

**Implementação:** `shadcn add alert` ("Direto"), mas reescrito de grid pra **flex** (regra de layout do projeto) e estendido pras 4 variantes semânticas (o shadcn só traz `default`/`destructive`). Ícone é automático por variante (Info/CheckCircle2/AlertTriangle/XCircle do Lucide), trocável via `icon`, nunca escondido (o ícone é obrigatório) — cor + ícone juntos, nunca cor como único sinal. Fundo tingido `/10` + borda `/30`–`/40`; **título em `foreground` e descrição em `muted-foreground`** de propósito, pra garantir contraste AA sem depender da cor semântica no texto (amber/red em texto pequeno falham AA). Ação via prop `action`; fechar via `onDismiss` (botão ícone-only com tooltip).

---

### Toast (componente `sonner`)

O `toast` do shadcn saiu do DS (decisão 10); quem pedir `@cit/toast` recebe o `sonner`.

**Descrição**
Feedback temporário e não intrusivo após uma ação.

**Anatomia:** Texto + Ícone (opcional) + Ação (opcional)

**Quando usar:** confirmação rápida pós-ação, feedback leve de sistema.
**Não usar:** mensagens críticas que exigem leitura; situações que requerem ação obrigatória.

**Variações:** Success / Error / Warning / Info

**Comportamento:** aparece automaticamente, some após tempo definido (tempo suficiente para leitura). Evitar múltiplos simultâneos.

**Implementação:** `shadcn add sonner` ("Direto", base Sonner). Monta-se `<Toaster />` uma vez no root e dispara com `toast.success/error/warning/info("Título", { description?, action? })`. Anatomia: ícone + título + **descrição opcional** (o segundo parâmetro `description` do Sonner, usar quando o UX pedir) + ação. Divergências do que o shadcn gera:
- **Removido o next-themes** — o dark mode do projeto é a classe `.dark` manual, então o tema é lido dela direto, sem depender de `ThemeProvider`.
- **Superfície neutra (popover)** — sem fundo tingido; o sinal semântico vem do ícone + do texto (cor nunca é o único sinal).
- **Ícone preenchido (filled)** por variante: disco na cor semântica via `fill="var(--…)"` no ícone Lucide + glifo no token `-foreground` (branco em success/error/info, escuro no warning) — garante contraste do glifo. Setado inline no `sonner.tsx`.
- **Título** em `popover-foreground` e **descrição** em `muted-foreground`, estilizados pelos `classNames` do `Toaster`, em 14/20px (mesma filosofia do Alert, texto sempre legível). A descrição usa `!important` porque o Sonner injeta a cor dela com seletor mais específico em runtime.
- **Posição fixa topo-direita** (`position="top-right"`).
- **Barra de contagem regressiva** por toast (ficha do Toast, decidido em 17/12/2026): pseudo-elemento `::after` que encolhe (`scaleX` 1→0) na duração do toast (`--toast-duration`, default 4000ms), na cor da variante (primary quando sem tipo). Pausa no hover (junto com o auto-dismiss do Sonner) e é desligada em `prefers-reduced-motion`. Duração custom exige passar o mesmo valor em `style: { "--toast-duration" }` na chamada.
- Spinner de loading respeita `motion-reduce`.

---

### Loading

**Descrição**
Indica processamento em andamento.

**Anatomia:** Spinner ou barra de progresso indeterminada

**Quando usar:** aguardar resposta do sistema, operação sem duração previsível.
**Não usar:** carregamento longo de conteúdo estruturado (→ Skeleton).

**Variações:** Inline / Fullscreen. Tamanhos: Small / Medium / Large.

**Implementação:** sem base no shadcn — composição própria sobre o spinner `Loader2` do Lucide (mesmo do Button), `animate-spin` com `motion-reduce`. Tamanhos Small 16 / Medium 24 / Large 48 (spinner de progresso, não ícone de UI — daí sair da escala 16/20/24). Inline (default) é um `<span role=status>` com label opcional; fullscreen é um overlay `position:fixed inset-0 z-50` com backdrop `bg-background/80` e spinner centralizado (fixed é overlay, não layout — permitido). Sem label, um texto `sr-only` "Carregando" garante o anúncio pro leitor de tela. A alternativa "barra indeterminada" do doc já é o `Progress` sem `value` — não duplicado aqui.

---

### Skeleton

**Descrição**
Representa o layout enquanto o conteúdo carrega. Reduz percepção de espera.

**Anatomia:** Blocos estruturais que espelham o layout real do conteúdo

A regra de uso está na [ficha do Skeleton](fichas/skeleton.md).

**Quando usar:** carregamento de conteúdo com estrutura conhecida (cards, listas, tabelas). A escolha é pela forma do conteúdo (Guia 8), não pelo tempo.
**Não usar:** espera de até 300ms, em que nada aparece (padrão Loading State); área sem forma conhecida (→ Loading); requisição disparada por botão (→ Button com `loading`).

**Variações:** Texto / Card / Lista / Tabela

**Regra:** Skeleton deve refletir o layout real — não usar blocos genéricos que não correspondem ao conteúdo final.

**Implementação:** `shadcn add skeleton` ("Direto"). É um único bloco pulsante (`bg-muted`, radius via `--radius`), sem variantes — as variações Texto/Card/Lista/Tabela são **composições**: monta-se o layout com vários `<Skeleton>` de tamanhos diferentes espelhando o conteúdo real. Pulsação respeita `prefers-reduced-motion` (`motion-reduce:animate-none`). O bloco fica escondido do leitor de tela (`aria-hidden`); o `SkeletonRegion` marca a área que carrega com `aria-busy`, anuncia "Carregando" e só mostra o esqueleto depois de 300ms (`useSkeletonDelay` para quem monta à mão).

---

### Progress

**Descrição**
Indica o progresso de uma tarefa com duração conhecida.

**Anatomia:** Barra ou indicador circular + Valor percentual (opcional)

**Quando usar:** processos longos com duração estimável (upload, processamento em lote).
**Não usar:** processos rápidos (→ Loading).

**Variações:** Determinado (valor conhecido) / Indeterminado (duração variável). Linear / Circular.

**Regra:** nunca usar progresso falso — deve refletir o estado real.

**Implementação:** `shadcn add progress` traz só o **linear determinado**. Estendido pra cobrir a matriz inteira: **linear indeterminado** (`<Progress />` sem `value` → barra desliza; keyframe `progress-indeterminate` em `index.css`, só `transform`, com `motion-reduce`) e **circular** (`<CircularProgress>`, composição SVG própria — não existe no shadcn; determinado via `stroke-dashoffset`, indeterminado via `animate-spin`, `showValue` opcional pro % central). O gráfico circular é SVG (não ícone Lucide) porque é encoding de dado contínuo, permitido pela regra de ícones. É o `Progress` que fecha o `INTEGRATION BOUNDARY` da barra do Upload assíncrono.

---

## Navegação

Componentes que permitem ao usuário **se mover entre páginas, seções ou estados do sistema**.

**Usar quando:** o usuário precisa mudar de contexto, navegar entre páginas ou entender sua localização.
**Não usar quando:** a intenção é executar uma ação (→ Button), exibir dado (→ Data Display), ou coletar dado (→ Inputs).

**Regras gerais:**
- Estado ativo sempre visível
- Labels claros e descritivos
- Estrutura semântica adequada (nav, ul, li)
- Evitar profundidade excessiva de hierarquia

**Qual usar?**

```
Navegação principal entre páginas, no topo?
  → Navbar

Muitas seções / hierarquia, acesso lateral constante?
  → Navegação de produto é o Cabeçalho global (menu lateral fora, decidido em 14/12/2026); Sidebar só dentro de uma tela, como filtros ou árvore

Alternar visões do MESMO contexto, sem trocar de página?
  → Tabs

Mostrar onde o usuário está numa hierarquia de 3+ níveis?
  → Breadcrumb

Percorrer páginas de uma listagem grande?
  → Pagination

Fluxo linear com etapas sequenciais (wizard)?
  → Stepper

Levar a outra página/recurso dentro de um texto?
  → Link
```

---

### Navbar

**Descrição**
Organiza e dá acesso às principais áreas do sistema. Geralmente posicionada no topo.

**Anatomia:** Logo/Branding + Links de navegação + Itens de ação + Menu do usuário + Busca (opcional) + Indicadores (ex: notificações)

**Quando usar:** sistema com múltiplas áreas principais, acesso rápido necessário, consistência entre páginas.
**Não usar:** aplicação de tela única, navegação já resolvida por Sidebar dominante, interface focada/imersiva.

**Variações:** Com links / Com dropdown / Com busca / Com ações / Fixa (sticky) / Scrollável

**Tamanho padrão:** 56px de altura

**Estados:** Default / Hover (itens) / Active (página atual) / Focus / Scroll (com sombra)

**Regras:**
- Apenas itens essenciais — evitar excesso de links
- Logo à esquerda, ações à direita (padrão reconhecível)
- Deve ser responsiva (colapsar em telas menores)

---

### Sidebar

**Descrição**
Navegação lateral para sistemas com muitas seções ou hierarquia mais profunda. Geralmente lateral esquerda.

**Anatomia:** Logo/Branding (opcional) + Itens de navegação + Grupos de categorias + Ícones (opcional) + Estado ativo + Submenus (opcional) + Ações secundárias + Controle de colapso

**Quando usar:** sistema com muitas seções, hierarquia de navegação (níveis), acesso constante a áreas principais.
**Não usar:** sistema simples (poucas páginas), navegação linear, espaço horizontal crítico.

**Variações:** Expandida (com labels) / Colapsada (apenas ícones) / Com submenus (accordion) / Fixa / Retrátil (overlay)

**Tamanhos:** Largura expandida: 256px / Largura colapsada: 64px / Altura: 100% da viewport

**Estados:** Default / Hover / Active / Focus / Expandido / Colapsado / Submenu aberto

**Regras:**
- Máximo 2–3 níveis de hierarquia
- Em mobile: virar Sheet
- Em modo colapsado: tooltip ao hover para labels

**Implementação:** `shadcn add sidebar` ("Direto", componente oficial). Composição em `sidebar.tsx` sobre `SidebarProvider` (estado open/collapsed com persistência via cookie `sidebar_state`, 7 dias) + atalho de teclado **Ctrl/Cmd+B** para colapsar/expandir. Larguras via CSS var: **expandida 16rem (256px)**, **colapsada em ícone 4rem (64px)**, **mobile 18rem (288px)**. No mobile (`useIsMobile`, hook `@/hooks/use-mobile`) a Sidebar vira **Sheet** (Drawer), conforme a regra do DS. Modo colapsado usa `collapsible="icon"` com **Tooltip automático** nos itens (a label vira tooltip ao hover). Submenus via `SidebarMenuSub`. Não é a navegação do produto: essa é o Cabeçalho global (decidido em 14/12/2026). A Sidebar fica para navegação dentro de uma tela. Cores próprias do sidebar via tokens `--sidebar-*` no `index.css`.

> **Responsividade:** parcial — o colapso desktop↔ícone e a virada mobile→Sheet estão validados. Auditoria responsiva completa da biblioteca (todos os breakpoints, todos os componentes) segue como dívida transversal no backlog (ver `CONTINUITY.md`).

---

### Tabs

**Descrição**
Navegação paralela entre seções de mesmo nível dentro de um contexto.

**Quando usar:** conteúdo dividido em seções claras e relacionadas, usuário precisa alternar entre visões do mesmo contexto.
**Não usar:** navegação entre páginas diferentes (→ Navbar/Sidebar), mais de 7 tabs visíveis, conteúdo pouco relacionado entre si.

A regra de uso está na [ficha das Tabs](fichas/tabs.md).

**Variações:** Horizontal / Vertical / Com ícone. A contagem (Badge) não é variação, é conteúdo da aba (`count` no `TabsTrigger`).

**Estados:** Default / Hover / Active (tab atual) / Focus / Disabled

**Regras:** cada tab deve ter conteúdo substancialmente diferente; usar tabs para separar, não para fragmentar artificialmente.

**Implementação:** `shadcn add tabs` ("Direto", Base UI). Um estilo só: **`line`** (sublinhado, indicador embaixo do item ativo); o segmentado (`default`, fundo `muted`) saiu do DS (decisão 15) e segue só como `@deprecated`. Desabilitado com o texto em `--disabled-text`, sem opacidade (decisão 18); `gap-1.5` do trigger ajustado pra `gap-2` (grid). Orientação horizontal/vertical via `orientation`. Na horizontal, a fila rola de lado quando não cabe, com a borda esmaecida e a aba ativa levada à vista. Ícone entra como filho do `TabsTrigger`; a contagem, pela prop `count`.

---

### Breadcrumb

**Descrição**
Indica a localização atual do usuário na hierarquia do sistema.

**Quando usar:** hierarquia de navegação com 3+ níveis, usuário precisa entender o caminho percorrido.
**Não usar:** sistemas flat sem hierarquia, tela inicial/raiz.

**Separador padrão:** `/` ou `›`

**Regra:** último item (página atual) não é clicável.

**Implementação:** `shadcn add breadcrumb` ("Direto"). `gap-1.5`/`gap-2.5` ajustados pra `gap-2`; separador (`ChevronRight`) e ellipsis alinhados à escala de ícone (16px). Último item é o `BreadcrumbPage` (`aria-current="page"`, sem link) e usa a **cor `primary`** (decisão do projeto — página atual destacada).

---

### Pagination

**Descrição**
Controla a navegação entre páginas de uma listagem.

**Quando usar:** listagens com volume alto de dados que não cabem em tela única.
**Não usar:** listas curtas (mostrar tudo), quando scroll infinito faz mais sentido para o contexto.

**Variações:** Com números de página / Com setas prev/next / Com seletor de itens por página

**Regras:** indicar sempre a página atual; mostrar quantidade total quando possível.

**Regras não-negociáveis (as três que a cadeia já errou):**

1. **Elipse obrigatória** quando a janela de páginas não cabe. Nunca listar todas as páginas: com 40 páginas o rodapé vira uma régua de 40 botões. Usar o `PaginationEllipsis`, que existe e é exportado.
2. **Contagem em texto**, na forma **"Mostrando 1 a 10 de 124 resultados"**. ⚠️ **Sem travessão:** a forma "Mostrando X-Y de Z", que esta spec pedia antes com **en dash**, viola a regra dura de copy do próprio design system. Escrever "a".
3. **Seletor de itens por página é um controle**, um `Select` de verdade (10/25/50/100, default 10). Texto fixo dizendo "10 resultados por página" **não** é o seletor: é a aparência dele sem a função.

**Anatomia por variant da tabela que o rodapé acompanha:**

| Variant da `Table` | Rodapé | Borda interna do `PaginationContent` |
|---|---|---|
| `spaced` (default) | Card compacto `w-fit`, com a anatomia de uma linha da tabela | **Sai.** O card já é a moldura; mantê-la produz moldura dupla e engorda o rodapé de 58px para 68px |
| `divided` | Faixa `border-t` de largura cheia, contagem à esquerda e controles à direita | **Fica.** Não há moldura externa |

**Implementação:** `shadcn add pagination` ("Direto"; usa `buttonVariants`). Gotcha corrigida: a variante da página ativa vinha como `outline` (inexistente no nosso Button) → trocada por `secondary`; padding `px-2.5` do prev/next ajustado pro grid (`px-4`). Página ativa = `isActive` no `PaginationLink`. Decisões do projeto: **textos e aria-labels em português** ("Anterior"/"Próximo"/"Mais páginas"/"paginação"); **borda `--border` a 50%** em volta dos controles (no `PaginationContent`).

⛔ **Não compor o rodapé de tabela à mão.** O `pagination.tsx` exporta **`TablePagination`**, que já entrega contagem, seletor de itens por página, elipse e a anatomia certa por variant. As props têm exatamente os nomes que o `useTablePagination` devolve, então o ponto de uso é `<TablePagination {...pg} onPageChange={pg.setPage} onPageSizeChange={pg.setPageSize} variant="divided" itemLabel="tickets" />`. As três regras acima eram cumpridas de forma diferente em cada cópia enquanto a composição era manual; agora não sobra o que divergir.

---

### Stepper

**Descrição**
Indica o progresso em fluxos com múltiplas etapas lineares.

**Quando usar:** fluxo de cadastro/configuração com etapas sequenciais, onboarding, wizard.
**Não usar:** navegação não linear, fluxos simples de 1–2 etapas.

**Variações:** Horizontal / Vertical / Com labels / Apenas ícones

**Estados:** Não iniciado / Em andamento / Concluído / Erro / Desabilitado

**Regras:** o usuário deve poder ver todas as etapas e entender sua posição. Não ocultar etapas futuras.

---

### Tour Guiado

**Descrição**
Walkthrough do produto com spotlight e balão sobre elementos reais da tela, atravessando páginas.

**Quando usar:** onboarding de novo usuário, apresentar uma jornada completa do produto, destacar uma feature nova.
**Não usar:** dica pontual e isolada num único elemento (usar Tooltip), fluxo de poucos passos numa tela só (usar Stepper).

**Variações:** Passo tipo "aba" (alvo em navbar/header, sempre visível, sem rolagem) / Passo tipo "conteúdo" (alvo no corpo da tela, com rolagem até o elemento).

**Estados:** Passo intermediário / Primeiro passo (sem botão Voltar) / Último passo (botão vira Concluir) / Alvo ainda não montado (retry com spotlight ausente) / Alvo fora da viewport (sem bolinha radar) / Fechado via Pular, X ou Esc.

**Regras:** cada passo aponta pra um elemento marcado com `data-tour="id"` na tela de destino; a navegação entre passos em páginas diferentes usa reload completo por padrão (produtos com client router passam seu próprio `navigate`); progresso persistido para sobreviver ao reload; respeita `prefers-reduced-motion` (spotlight, balão e radar sem transição/animação).

**Implementação:** sem componente no shadcn, composição própria (`tour.tsx`) sobre `Button` + `Card`. Exporta `TourTrigger` (gatilho que inicia o tour) e `TourOverlay` (spotlight + balão), ambos configurados com a mesma lista de `steps` e um `storageKey` obrigatório (namespacia o `localStorage` entre produtos diferentes que reusam o componente).

---

### Link

**Descrição**
Navegação textual para outro contexto, página ou âncora.

**Quando usar:** referências internas ou externas, ações secundárias onde Button seria muito pesado visualmente.
**Não usar:** ações que modificam dados (→ Button), navegação principal (→ Navbar/Sidebar).

**Variações:** Inline (dentro de texto) / Standalone (link isolado)

**Regras:** underline em hover/focus, cor distinta do texto comum, indicar links externos.

**Implementação:** sem componente no shadcn — `<a>` nativo estilizado (`link.tsx`). Cor `primary`, underline só no hover/focus (`underline-offset-4`), foco com o contorno de 2px na cor `--ring`, afastado 2px (`focus-ring`, decisão 18). Prop `external` adiciona o ícone `ArrowUpRight` (Lucide) + `target="_blank"` + `rel="noopener noreferrer"`. `inline-flex` serve tanto inline (dentro de texto) quanto standalone.

---

## Data Display

Componentes para **exibir dados, conteúdo e informações estruturadas**.

---

### Card (família)

Container visual para agrupar informações relacionadas. A regra de uso está na [ficha do Card](fichas/card.md). Os três usos abaixo são composição do mesmo componente, que tem props próprias: `variant` (`elevated`, `flat`, `ghost`), `accent` com `accentPlacement` (barra à esquerda, no topo ou tinta), `density` (24px ou 16px) e `interactive` (card clicável, que é link ou botão de verdade). Raio de 12px sempre.

**Estrutura compartilhada:** Container + Header (opcional) + Corpo + Footer (opcional)

**Qual usar?**

```
Exibir métricas ou KPIs?
  → Card de Resumo (Dashboard)

Conteúdo descritivo, sem interação principal?
  → Card Informativo

Interação direta (clicar, executar ação)?
  → Card Interativo
```

**Card de Resumo (Dashboard)**
Para indicadores e métricas. Anatomia: Container + Título + Valor principal (destaque) + Indicador secundário (variação) + Gráfico (opcional). Pode atualizar dinamicamente e permitir drill-down.

**Card Informativo**
Leitura de conteúdo, sem ação. Priorizar escaneabilidade e hierarquia clara. Usar quando dados são descritivos, não estruturados em tabela.

**Card Interativo**
Clicável total ou com ações internas. Deve indicar claramente a interatividade (hover state, cursor). Evitar múltiplos pontos clicáveis conflitantes. Clicável total é `interactive` com `render` de link ou botão; com o "…" no canto, o `CardTitle` é o alvo e o "…" fica por cima.

---

### Table (família)

Organiza dados estruturados em linhas e colunas. A regra de uso está na [ficha da Table](fichas/table.md).

**Estrutura compartilhada:** Cabeçalho (colunas) + Linhas (dados) + Células + Estados (loading, empty, erro)

> **Regra — sem rolagem horizontal (inegociável).** Uma tabela **não deve** ter scroll horizontal. Se as colunas não cabem na largura disponível, a saída **nunca** é ativar `overflow-x`; é **reduzir colunas**, nesta ordem de preferência:
> 1. **Priorizar** — mantenha só as colunas essenciais pra tarefa; corte o secundário.
> 2. **Realocar** — mova o secundário pra tooltip ou pra um **Sheet de detalhe** ao clicar na linha (a linha que expande ainda será criada).
> 3. **Repensar a densidade** — se ainda não cabe, a tela provavelmente pede outra abordagem (cards, agrupamento), não uma tabela mais larga.
>
> No mobile isso é ainda mais crítico: colunas secundárias colapsam/somem (ver responsividade), nunca viram scroll lateral. O `overflow-x-auto` do contêiner da tabela é só rede de segurança: nenhum desenho depende dele.

**Qual usar?**

```
Apenas visualizar dados, sem interação?
  → Data Table (básica)

Usuário precisa selecionar, editar, excluir ou ordenar?
  → Table com Interações

Precisa mostrar detalhes adicionais sem poluir a tabela?
  → Sheet de detalhe ao clicar na linha (a linha que expande ainda será criada)
```

Data Grid (edição na célula, colunas configuráveis) fica fora do DS até um produto pedir.

**Data Table (básica)**
Leitura passiva, sem interação complexa. Priorizar legibilidade e alinhamento correto de dados: tudo centralizado; em dados quantitativos (valores, quantidades, totais, percentuais), a coluna continua centralizada e os valores ficam alinhados entre si, à direita num bloco centralizado (`TableCell numeric`). Variações: com/sem zebra (`striped`), com/sem footer.

**Table com Interações**
CRUDs e gestão de dados. Suporta ações por linha (inline ou no "…" da linha, que é um Dropdown Menu; o Context Menu do botão direito só repete essas ações), seleção com checkbox (`useRowSelection`, com "Selecionar todos os N resultados" no `TableSelectAllBanner`), e ordenação por coluna (`useTableSort`). Não sobrecarregar cada linha com excesso de ações.

**Table com Expansão** (a criar, decisão 13)
Para dados hierárquicos. Clique na linha expande/recolhe conteúdo adicional abaixo. Não esconder informação crítica na expansão. A regra entra na ficha quando for desenhada.

---

## Overlay / Surface

Componentes que aparecem **sobre o conteúdo principal**, mantendo ou interrompendo o contexto da tela.

> **Regra — um overlay por vez, nunca empilhar (inegociável).** Overlay não sobe em cima de overlay. Quando um novo precisa aparecer, faça **switch** (fecha o atual e abre o próximo no lugar), nunca cascata:
> - **Modal sobre Modal → proibido.** Sempre switch.
> - **Popover que abre overlay → proibido.** O Popover pode abrir dentro de um Dialog ou de um Sheet (as listas dos campos dependem disso), mas nunca dispara Dialog, Sheet ou Alert Dialog por cima de si: fecha e o overlay abre no lugar (switch).
> - **Sheet → Dialog ou Alert Dialog → permitido.** Esta é a **única** sobreposição aceita (Guia 3). O inverso (Dialog abrindo Sheet) não.
>
> Motivo: pilha de overlays confunde o foco, o Escape e o "onde eu estou". Switch mantém um único contexto ativo. Confirmação destrutiva dentro de um Dialog → um **Alert Dialog substitui o Dialog** (troca), e não uma confirmação no próprio Dialog (Guia 3, muda a regra antiga).

**Qual usar?**

```
Tarefa secundária num painel lateral, sem sair da tela?
  → Sheet

Tarefa curta que pede foco total?
  → Dialog (sm, padrão ou lg)

Confirmar uma ação destrutiva ou irreversível?
  → Alert Dialog

Fluxo longo, várias etapas?
  → Página própria

Conteúdo contextual por clique, ancorado a um elemento?
  → Popover

Dica curta ao passar mouse/foco, sem interação?
  → Tooltip

No mobile, um Dialog ficaria apertado?
  → Responsive Dialog (vira painel de baixo)
```

---

### Sheet (antigo Drawer)

O `drawer` saiu do DS (decisão 10). Painel lateral é o **Sheet**, pela direita, e quem pedir `@cit/drawer` recebe o Sheet. A regra está na [ficha do Sheet](fichas/sheet.md).

---

### Dialog (antigo Modal)

A documentação antiga separava **Modal** (fluxo focado, de Small a Fullscreen) e **Dialog** (confirmação, pequeno e fixo). No código os dois são o mesmo `Dialog`, com os tamanhos `sm`, padrão, `lg` e `fullscreen` (este só para visualizar documento ou imagem, decisão 15). Vale um componente só, o Dialog, para a **tarefa curta que pede foco total**.

- **Confirmação** de ação destrutiva ou irreversível não é Dialog: é **Alert Dialog** (Guia 3). Confirmação de ação simples e reversível não precisa de confirmação.
- **Confirmação destrutiva dentro de um Dialog:** o Alert Dialog **substitui** o Dialog (troca), nunca empilhado e nunca escrita dentro do próprio Dialog.
- **No celular**, o Dialog vira o **Responsive Dialog** (painel de baixo). O Drawer saiu do DS (decisão 10).
- Pode ser disparado por um Sheet; nunca abre um Sheet por cima de si.

A regra está na [ficha do Dialog](fichas/dialog.md) e na [do Alert Dialog](fichas/alert-dialog.md).

---

### Popover

**Descrição**
Conteúdo contextual com interação, exibido próximo ao elemento de origem.

**Anatomia:** Container + Conteúdo + Ações (opcional)

**Quando usar:** ações rápidas contextuais, informações interativas que precisam de espaço, mini formulários.
**Não usar:** conteúdo complexo que precisa de mais espaço (→ Dialog ou Sheet).

**Comportamento:** abre no clique, próximo ao elemento, e fecha ao clicar fora, com Escape ou pelo `PopoverClose` de dentro dele.

**Regras:**
- Não deve bloquear fluxo principal.
- **Nunca abre overlay por cima** (Dialog, Sheet, Alert Dialog): se a ação precisa de um, faça switch (fecha o Popover e abre o overlay no lugar). O Drawer saiu do DS.
- Pode abrir dentro de um Dialog ou de um Sheet.
- Select com busca, Multi Select, Combobox e os Date Pickers já são componentes prontos do @cit (`combobox.tsx`, `multi-select.tsx`, `date-picker.tsx`, `date-range-picker.tsx`, `date-time-picker.tsx`). Quem desenha usa os componentes, não monta Popover com Command.
- A regra está na [ficha do Popover](fichas/popover.md).

---

### Tooltip

**Descrição**
Exibe um texto curto que explica um elemento, sem interação dentro dele.

**Anatomia:** Container + Texto curto + Seta

**Quando usar:** explicar ícones sem label, dar o nome do botão só com ícone, dizer o motivo de um botão bloqueado, ponto de ajuda (?) curto.
**Não usar:** conteúdo com link, botão ou campo (→ Popover), texto de mais de 2 linhas (→ Popover ou texto na tela).

**Posições:** Top (padrão) / Bottom / Left / Right

**Comportamento:** abre no hover do mouse (depois de 500 ms, `delay` do `TooltipProvider`), no foco pelo teclado e no **toque** (`openOnTouch`: por padrão, só quando o gatilho não é uma ação). Fecha ao sair, com Esc ou tocando fora.

**Tamanho:** a largura acompanha o texto até 288px (`max-w-72`), em no máximo **2 linhas, sem exceção**. Acima disso é Popover (decisão da UX, 2026-11-26).

**Regras:**
- Não depender só do mouse: foco e toque abrem o tooltip, e o componente já faz isso.
- Nunca é a única forma de uma informação essencial, com **duas exceções obrigatórias**: o nome do botão só com ícone (decisão 2) e o motivo do botão bloqueado moram no tooltip. Por isso o toque abre o tooltip.
- A regra está na [ficha do Tooltip](fichas/tooltip.md).
