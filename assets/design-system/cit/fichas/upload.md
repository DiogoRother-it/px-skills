# Upload

**Para que serve:** enviar um ou vários arquivos num formulário, pelo botão ou arrastando para a área, com as restrições à vista, o andamento do envio e o erro de cada arquivo.
**Status:** `stable` (0.1.0) · **Implementação de referência:** React (@cit), no fim da ficha. Rótulo, ajuda e erro do campo seguem a ficha do [Field](field.md); tipo e tamanho seguem as [Validações BR](validacoes-br.md), seção Arquivo.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O formulário pede um documento: comprovante, contrato, evidência do chamado | O arquivo vai anexado à pergunta da IA ou a uma mensagem → **Attachment** |
| A pessoa envia vários arquivos de uma vez | A pessoa precisa assinar à mão na tela → **Signature pad** |
| A pessoa envia imagens e precisa conferir qual escolheu | O envio é uma importação em lote, sem formulário, só com andamento → **Progress** |
| O arquivo é grande e o envio demora | O arquivo só é exibido para baixar → um link para o arquivo, sem campo |

**Parecidos:** Attachment (arquivo na conversa com a IA).

## Qual usar

Não há guia numerado para arquivos. Vale o "Qual usar?" da documentação antiga:

| Situação | Use |
|---|---|
| Um arquivo, fluxo simples | Upload simples (padrão) |
| Vários arquivos | Upload `multiple` |
| Imagens ou conteúdo visual que a pessoa precisa reconhecer | Upload com `preview` |
| Arquivo grande ou envio demorado, que precisa mostrar o andamento | Upload assíncrono, com progresso |
| Arrastar e soltar melhora o trabalho (vários arquivos, arquivos que a pessoa já tem abertos na pasta) | Acrescente o `dropzone` ao tipo escolhido |

## Variantes e tamanhos

As variantes somam: um Upload pode ser `multiple`, com `preview`, assíncrono e com `dropzone` ao mesmo tempo.

| Variante | Identificador | O que muda |
|---|---|---|
| Simples | padrão | Botão "Selecionar arquivo". Escolher outro arquivo troca o anterior |
| Múltiplo | `multiple` | Botão "Selecionar arquivos". Os arquivos novos entram no fim da lista. Pode ter limite de quantidade, com o contador "2/5 arquivos" |
| Com miniatura | `preview` | Imagens mostram a miniatura do próprio arquivo na linha, no lugar do ícone |
| Assíncrono | assíncrono | Cada arquivo mostra a barra de andamento enquanto envia, com cancelar e, na falha de rede, tentar de novo |
| Área de arrastar | `dropzone` | Uma área tracejada, que recebe o arquivo arrastado e também abre o seletor ao clicar, no lugar do botão |

Tamanhos: o botão é o Button Secundário, no `default` (40px, padrão) ou no `sm` (32px), como o resto da família de campos (decisão 18; decidido em 18/12/2026).

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Rótulo (do Field) | Sim, sempre visível |
| 2 | Botão "Selecionar arquivo", com o ícone de envio à esquerda; ou a área de arrastar, com o ícone, o texto e as restrições | Sim, um dos dois |
| 3 | Restrições: tipos aceitos, tamanho máximo e, no `multiple` com limite, o contador | Sim, sempre que houver restrição |
| 4 | Aviso de limite de quantidade | Só quando a pessoa passa do limite |
| 5 | Lista de arquivos | Só com arquivo escolhido |
| 6 | Linha do arquivo: ícone do tipo (ou miniatura), nome, tamanho ou andamento ou erro, ícone do estado e ações | Uma por arquivo |
| 7 | Ações da linha: tentar de novo (só na falha de rede) e remover ou cancelar | Remover, sempre |
| 8 | Ajuda ou erro do campo (do Field) | Não |

### Medidas

| Medida | Valor | Origem |
|---|---|---|
| Espaço entre o botão (ou a área), o aviso e a lista | 16px | `gap-4` |
| Botão | Button Secundário `default` (40px de altura) ou `sm` (32px), largura do conteúdo, ícone de 16px | ficha do Button, `w-fit` |
| Espaço entre o botão e as restrições | 8px | `gap-2` |
| Área de arrastar | padding de 32px, borda tracejada de 2px, raio de 8px, 8px entre ícone, texto e restrições | `p-8`, `border-2 border-dashed`, `rounded-md`, `gap-2` |
| Ícone da área de arrastar | 24px | decisão 7 (destaque) |
| Espaço entre as linhas da lista | 8px | `gap-2` |
| Linha do arquivo | padding de 16px, 16px entre as partes, borda de 1px, raio de 8px | `p-4`, `gap-4`, `border`, `rounded-md` |
| Ícone do tipo ou miniatura | caixa de 40px, raio de 8px; ícone de 20px dentro; a miniatura cobre a caixa | `size-10`, `rounded-md`, `object-cover` |
| Nome e linha de baixo | 4px entre eles; o nome corta com reticências | `gap-1`, `truncate` |
| Barra de andamento | 8px de altura, raio inteiro, a largura do texto | ficha do Progress (`h-2`, `rounded-full`) |
| Ícone do estado (pronto, erro) | 20px | decisão 7 (ícone solto) |
| Ações da linha | botão só com ícone, Fantasma, 32px (`icon-sm`), ícone de 16px, com Tooltip | ficha do Button |

### Cores por estado

| Parte | Estado | Fundo | Texto e ícone | Borda |
|---|---|---|---|---|
| Área de arrastar | padrão | transparente | texto `--foreground`; ícone e restrições em `--muted-foreground` | `--input`, tracejada |
| Área de arrastar | hover | `--accent` | igual | `--input` |
| Área de arrastar | arquivo por cima | `--accent` | igual | `--primary` |
| Área de arrastar | foco | igual ao estado | igual | contorno de 2px em `--ring`, afastado 2px |
| Área de arrastar | desabilitado | `--disabled-bg` | `--disabled-text`, também o ícone | `--disabled-border` |
| Botão | todos | os do Button Secundário | | |
| Restrições e contador | | | `--muted-foreground` | |
| Aviso de limite | | | `--warning-ink` | |
| Linha | padrão | transparente | nome `--foreground`; tamanho `--muted-foreground` | `--border` |
| Linha | erro | transparente | mensagem `--destructive-ink`; ícone de erro `--destructive` | `--destructive-border` |
| Caixa do ícone do tipo | | `--muted` | ícone `--muted-foreground` | |
| Ícone de pronto | | | `--primary` | |
| Barra de andamento | | trilho `--primary` a 20% | preenchimento `--primary` | |

Desabilitado: o botão e a área usam as cores de desabilitado, sem opacidade (decisão 18); as ações da linha seguem o Button Fantasma desabilitado.

### Tipografia

- Texto do botão: o do Button (`text-label`, 14px, peso 500).
- Texto da área de arrastar: `text-label` (14px, peso 500).
- Nome do arquivo: `text-label` (14px, peso 500).
- Restrições, contador, tamanho, mensagem de erro do arquivo e aviso de limite: `text-body-sm` (12px).
- Rótulo, ajuda e erro do campo: ver a ficha do Field.

## Conteúdo

- **Rótulo sempre visível**, acima, com o que se envia: "Comprovante de residência", "Evidências". O texto do botão diz a ação, o rótulo diz o quê.
- **Botão:** "Selecionar arquivo" (simples) ou "Selecionar arquivos" (`multiple`).
- **Área de arrastar:** "Arraste arquivos aqui ou clique para selecionar".
- **Restrições antes da escolha**, sempre que houver: tipos e tamanho máximo, embaixo do botão ou dentro da área. Os tipos usam os nomes legíveis das Validações BR ("PDF, imagem"), nunca o valor técnico ("image/*") (decidido em 18/12/2026).
- **Tamanho do arquivo:** na maior unidade que cabe, até 1 casa decimal, no idioma, base 1024: "5 MB", "1,5 kB" (Validações BR).
- **Contador** (`multiple` com limite): "2/5 arquivos".
- **Erros do arquivo**, na redação aprovada das Validações BR: "Tipo de arquivo não aceito. Use PDF, imagem." e "O arquivo passa de 5 MB. Escolha um arquivo menor.". Obrigatório sem arquivo: "Escolha um arquivo.".
- **Falha de rede:** "Falha no envio. Verifique a conexão e tente novamente.".
- **Aviso de limite:** com o plural pelo número, nunca "(s)": "Limite de 3 arquivos. 2 não foram adicionados." (decidido em 18/12/2026).
- **Nomes das ações:** "Remover arquivo", "Cancelar envio" (enquanto envia) e "Tentar novamente".
- **Obrigatório:** asterisco vermelho depois do rótulo (decisão 14).

## Estados

Do campo:

| Estado | Como fica | Quando |
|---|---|---|
| Vazio | Botão ou área, com as restrições | Sem arquivo |
| Arquivo por cima | Área com borda `--primary` e fundo `--accent` | `dropzone`, arrastando um arquivo sobre a área |
| Foco | Contorno sólido de 2px em `--ring`, afastado 2px (decisão 18) | Botão ou área com o foco do teclado |
| No limite | Botão ou área desabilitados; o contador mostra o limite ("5/5 arquivos") | `multiple` com a quantidade máxima já escolhida |
| Passou do limite | Aviso em `--warning-ink`; os arquivos que sobram ficam de fora | A pessoa escolheu mais arquivos do que cabem |
| Erro do campo | Mensagem embaixo, do Field | Obrigatório sem arquivo, ou regra de negócio ao salvar |
| Desabilitado | Cores de desabilitado, sem opacidade (decisão 18) | O campo não se aplica agora |

De cada arquivo:

| Estado | Como fica | Quando |
|---|---|---|
| Enviando | Barra de andamento no lugar do tamanho; a ação é "Cancelar envio" | Assíncrono, durante o envio |
| Pronto | Tamanho do arquivo e ícone de pronto em `--primary` | Depois do envio, ou logo ao escolher, sem envio assíncrono |
| Erro de validação | Borda `--destructive-border`, mensagem em `--destructive-ink` no lugar do tamanho, ícone de erro. Só remover | Tipo não aceito ou tamanho acima do máximo |
| Erro de rede | Igual ao erro de validação, mais "Tentar novamente" | O envio falhou no meio |

## Comportamento e teclado

- **Abrir o seletor:** clique, Enter ou Espaço no botão ou na área. O seletor do sistema já filtra pelos tipos aceitos.
- **Arrastar:** só com `dropzone`. Soltar o arquivo na área tem o mesmo efeito de escolher. Arrastar é atalho: o clique e o teclado sempre abrem o seletor.
- **Validação por arquivo, na hora de escolher:** tipo e tamanho, nessa ordem (Validações BR). O arquivo que não passa entra na lista com o erro, para a pessoa ver qual foi recusado e por quê, e não vale para o envio do formulário.
- **Simples:** escolher outro arquivo troca o anterior. Soltar vários arquivos na área fica só com o primeiro, que troca o anterior (corrigido em 20/12/2026).
- **Limite de quantidade:** só no `multiple`. O que passa do limite fica de fora, com o aviso. Remover um arquivo libera a vaga e tira o aviso.
- **Remover** tira o arquivo da lista. Enquanto envia, a mesma ação cancela o envio.
- **Tentar novamente:** só na falha de rede. Reenvia o mesmo arquivo do começo.
- **Escolher de novo o mesmo arquivo** funciona (depois de removê-lo, por exemplo).
- **O andamento é real:** a barra mostra o que o envio já mandou, nunca um tempo simulado (ficha do Progress).

## Responsivo

- No celular, a área de arrastar ocupa a largura toda; o botão fica com a largura do texto.
- No toque, arrastar não se aplica: a área funciona como botão, e tocar abre o seletor de arquivos do sistema.
- Abaixo de 768px, as ações da linha (32px) ganham a área de toque de 44 × 44px (decisão 18), sem mudar o desenho.
- O nome do arquivo corta com reticências; o tamanho, o andamento e as ações não quebram a linha.

## Acessibilidade

- **Um controle só por campo:** o botão (ou a área, que também é um botão). O campo de arquivo nativo do HTML fica fora do Tab e da árvore de acessibilidade (`tabindex="-1"`, `aria-hidden="true"`); o botão abre o seletor por ele.
- **Rótulo ligado ao botão**, pelo Field: o leitor de tela ouve o rótulo do campo ("Comprovante de residência") além do texto do botão. As restrições entram só na descrição (`aria-describedby`), e não no nome (corrigido em 20/12/2026).
- **Ações da linha** com nome que diz o quê, saído do Tooltip: "Remover arquivo", "Cancelar envio", "Tentar novamente".
- **Miniatura** com texto alternativo: o nome do arquivo.
- **Barra de andamento** com nome (`aria-label`) e valor (`role="progressbar"` com `aria-valuenow`).
- **Aviso de limite** anunciado sem interromper (`role="status"`).
- **Erro do arquivo e fim do envio** anunciados ao leitor de tela assim que acontecem, como o erro de campo. Quando vários arquivos terminam juntos, ou logo um depois do outro, todos entram no anúncio, e não só o último (corrigido em 20/12/2026).
- **As restrições visíveis ficam escondidas do leitor de tela** (`aria-hidden="true"`) no botão e na área: já são lidas como descrição do controle, e não se repetem (corrigido em 20/12/2026).
- **Estado não só pela cor:** o ícone e o texto dizem pronto ou erro.
- **Foco depois de remover:** a linha sai da tela, e o foco vai para o "Remover arquivo" da linha seguinte (ou da anterior, se era a última). Sem linhas, vai para o botão ou a área de escolher (corrigido em 20/12/2026).
- Foco sempre visível no botão, na área e nas ações.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Tipos: PDF · Máx: 5 MB" visível antes de escolher | Recusar o arquivo sem ter dito antes o que é aceito |
| Mostrar o arquivo recusado na lista com o motivo | Ignorar o arquivo recusado sem dizer nada |
| `preview` para fotos de evidência | Miniatura para PDF e planilha |
| Barra com o andamento real do envio | Barra que anda por tempo, sem relação com o envio |
| Attachment para o arquivo na pergunta da IA | Upload dentro do campo de pergunta da IA |
| Rótulo "Contrato assinado" acima do botão | Só o botão "Selecionar arquivo", sem rótulo |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/upload.tsx`. Usa o `Button` e o `Progress` (`registry/cit/ui/progress.tsx`). Exporta `Upload`, `DEFAULT_UPLOAD_LABELS` e o tipo `UploadLabels`.

| Contrato | No React |
|---|---|
| Múltiplo | `multiple` |
| Tipos aceitos | `accept` (a mesma sintaxe do atributo HTML: `"image/*"`, `".pdf,.doc"`) |
| Tamanho máximo | `maxSize`, em bytes |
| Limite de quantidade | `maxFiles` (só com `multiple`) |
| Miniatura | `preview` |
| Área de arrastar | `dropzone` |
| Assíncrono | `upload(file, { onProgress, signal })`: o envio real, entregue pelo produto. Informa o andamento (0 a 100) por `onProgress`; resolver é o fim do envio; rejeitar é a falha de rede, com "Tentar novamente"; remover a linha aborta pelo `signal`. Tipo `UploadHandler`. Sem ele, `simulateUpload` (MOCK: progresso por timer, sem servidor) e `simulateError` (MOCK: a primeira tentativa falha aos 60%) |
| Tamanho do botão | `size="default"` (padrão, 40px) ou `"sm"` (32px) |
| Desabilitado | `disabled` |
| Arquivos escolhidos | `onFilesChange(files)`: só os que passaram na validação |
| Textos | `labels` (parcial; mescla com `DEFAULT_UPLOAD_LABELS`): `selectOne`, `selectMany`, `dropzone`, `types(tipos legíveis)`, `maxSize(tamanho)`, `fileCount(atual, max)`, `limitNotice(max, ignorados)`, `typeNotAccepted(tipos legíveis)`, `tooLarge(tamanho)`, `networkError`, `retry`, `cancel`, `remove`, `progress(nome)` (nome da barra), `uploaded(nome)` e `fileError(nome, erro)` (anúncios). `invalidType` (texto fixo) está obsoleto: se vier, ainda vale no lugar do `typeNotAccepted` |
| Idioma do tamanho | `locale` (padrão `"pt-BR"`) |
| Identificador e Field | `id` vai no botão (ou na área), para o rótulo do Field nomeá-lo; `aria-invalid`, `aria-describedby`, `aria-required`, `aria-label` e `aria-labelledby` também. As restrições entram no `aria-describedby` |

O que o React já faz sozinho:
- Valida tipo e tamanho de cada arquivo ao escolher ou soltar, pelo `validarArquivo` das Validações BR (`@/lib/br/regras`), com as mensagens aprovadas. Os tipos da restrição e da mensagem saem com os nomes legíveis ("PDF, imagem") e o tamanho pelo `formatarTamanho`, no `locale`.
- Anuncia o erro de cada arquivo (`role="alert"`) e o fim de cada envio (`role="status"`), em regiões só para o leitor de tela. Os que mudam juntos, ou a menos de 1,5s do anúncio anterior, somam no mesmo texto (corrigido em 20/12/2026).
- Sem `multiple`, soltar vários arquivos fica com o primeiro (corrigido em 20/12/2026).
- Corta o excedente do `maxFiles` e mostra o aviso.
- Cria e libera as URLs das miniaturas.
- Esconde o campo nativo do Tab e do leitor de tela, e abre o seletor pelo botão ou pela área.
- Limpa o campo nativo depois de cada escolha, para o mesmo arquivo poder ser escolhido de novo.
- As ações da linha são `Button` `ghost` `icon-sm` com `tooltip`, que dá o nome acessível.

```tsx
<Field required>
  <FieldLabel>Evidências</FieldLabel>
  <FieldControl>
    <Upload
      multiple
      dropzone
      preview
      accept="image/*,.pdf"
      maxSize={5 * 1024 * 1024}
      maxFiles={5}
      onFilesChange={setArquivos}
    />
  </FieldControl>
</Field>
```

## O que muda no código

Nada pendente.

Diferenças entre a documentação antiga e o código:
- A documentação antiga diz que a barra de andamento é interna e provisória até o Progress entrar na base. O código já usa o `Progress`.
