# Button Group

**Para que serve:** juntar de 2 a 5 ações relacionadas numa unidade só, com os botões colados lado a lado (ou um embaixo do outro), todos à vista.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| São de 2 a 5 ações do mesmo assunto, que devem ficar à vista (Aprovar, Reprovar) | Escolher uma opção entre várias que se excluem, ou alternar a exibição (lista ou grade) → **Toggle Group** (Guia 2) |
| As ações têm o mesmo peso e a pessoa escolhe uma delas para executar | É a ação principal com variações dela (Salvar / Salvar e novo) → **Split Button** (Guia 4) |
| | São mais de 5 ações, ou ações raras → **Dropdown Menu** (Guia 4) |
| | As ações não têm relação entre si → **Button** soltos, na ordem da fila (secundário antes, principal por último) |
| | É ligar e desligar formatos numa barra de ferramentas → **Toggle Group** com seleção múltipla (Guia 2) |
| | É ir para outra página → **Link** (Guia 5) |

**Parecidos:** Guia 4 (ações agrupadas) e Guia 2 (ligar e escolher). O "segmentado de seleção única" da documentação antiga é o **Toggle Group**, não este componente.

## Qual usar (Guia 4)

| Situação | Use |
|---|---|
| 2 a 5 ações relacionadas, todas visíveis | **Button Group** |
| Uma ação principal frequente com variações dela (Salvar / Salvar e novo) | Split Button |
| Lista de ações sobre um item (botão "…" na linha ou "Ações" no cabeçalho) | Dropdown Menu |
| Atalho pelo botão direito | Context Menu, sempre repetindo ações que já estão visíveis em outro lugar |

## Variantes e tamanhos

O grupo não tem variante de cor: cada botão dentro dele é um Button, com a variante da ficha do Button. O que varia é a direção.

| Direção | Identificador | Quando usar |
|---|---|---|
| Horizontal | `horizontal` (padrão) | Os botões lado a lado, colados. O caso comum |
| Vertical | `vertical` | Os botões um embaixo do outro, colados. Só numa coluna estreita (painel lateral, Sheet) em que o grupo horizontal não cabe (decidido em 18/12/2026) |

**Tamanho:** o do Button. O grupo pode receber um tamanho e passá-lo a todos os botões; um botão com tamanho próprio mantém o dele.

| Tamanho | Altura | Identificador |
|---|---|---|
| Pequeno | 32px | `sm` |
| Médio | 40px | `default` (padrão) |
| Grande | 48px | `lg` |

Os botões de um grupo têm todos o mesmo tamanho. O denso (`xs`, 24px) e os tamanhos só com ícone seguem as regras da ficha do Button (denso só em linha de tabela, chip ou campo; só com ícone sempre com tooltip).

## Especificação

**Anatomia**

1. Contêiner do grupo: segura os botões juntos, sem espaço entre eles.
2. Botões (2 a 5): cada um é um Button completo, com rótulo, ícone opcional e os estados dele.
3. Junta: onde um botão encosta no outro, as bordas se sobrepõem em 1px e os cantos internos ficam retos.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Espaço entre os botões | 0, as bordas se sobrepõem em 1px | margem negativa de 1px |
| Raio dos cantos de fora | 8px | `--radius` (`rounded-md`), o do Button |
| Raio dos cantos internos (na junta) | 0 | |
| Altura, padding, ícone e fonte de cada botão | os do tamanho do Button | ficha do Button |

Na horizontal, o primeiro botão mantém os cantos da esquerda e o último, os da direita. Na vertical, o primeiro mantém os de cima e o último, os de baixo.

**Cores:** as da variante de cada Button (ficha do Button), em todos os estados. O grupo não acrescenta cor, fundo nem borda.

**Variante:** todos os botões do grupo têm a mesma variante. Se uma das ações é a principal, ela fica fora do grupo, à direita, como Primário (decidido em 18/12/2026).

**Tipografia:** a do Button: `text-label` (14/20px, peso 500); no denso, 12/16px peso 500.

## Conteúdo

- **Rótulo com verbo** em cada botão, como no Button: "Aprovar", "Reprovar", "Exportar".
- **Rótulos curtos**, como no Button: o verbo e, se precisar, o objeto.
- **De 2 a 5 botões** (Guia 4). Com mais, use o Dropdown Menu.
- **Todos do mesmo contexto:** as ações agem sobre a mesma coisa.
- **Ordem:** a ação principal, se houver, não entra no grupo. Ela fica fora dele, à direita, como Primário (decidido em 18/12/2026).
- Primeira letra maiúscula, o resto minúsculo. Sem caixa alta e sem travessão.

## Estados

O grupo em si não tem estado. Cada botão segue os estados do Button (padrão, hover, foco, pressionado, carregando, sucesso, desabilitado, bloqueado), sem opacidade (decisão 18).

| Estado | Como fica no grupo |
|---|---|
| Foco | O botão com foco fica acima dos vizinhos, para o contorno de 2px em `--ring` não ser coberto pela junta |
| Um botão desabilitado | Só ele fica com as cores de desabilitado; os outros continuam ativos |
| Um botão carregando | Só ele mostra o carregamento (Guia 8). Os botões do grupo que também gravam ficam bloqueados até a resposta, como na ficha do Button |

## Comportamento e teclado

- **Tab** passa por cada botão do grupo, um a um, na ordem em que aparecem. O grupo não cria uma parada própria no Tab.
- **Enter** e **Espaço** acionam o botão com foco, como no Button.
- As setas não andam entre os botões: o grupo não é um controle de escolha (para isso, Toggle Group).

## Responsivo

- Abaixo de 768px, cada botão tem a área de toque de 44 × 44px do Button (decisão 18), por dentro, sem mudar o desenho.
- **Quando o grupo não cabe na largura** (no celular ou numa coluna estreita), as ações que sobram vão para o "…", como no Page Header (decidido em 18/12/2026).

## Acessibilidade

- O contêiner é um grupo (`role="group"`), para o leitor de tela anunciar que os botões andam juntos.
- Quando o assunto do grupo não está escrito perto dele, dê um nome ao grupo com `aria-label` ("Ações do chamado 1042").
- Cada botão segue a acessibilidade do Button: nome acessível, tooltip obrigatório no só com ícone, `aria-busy` no carregamento.
- O foco é sempre visível e nunca fica escondido atrás do botão vizinho.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Aprovar e Reprovar juntos, num grupo | Grupo com ações sem relação (Exportar, Excluir, Ajuda) |
| Lista ou grade no Toggle Group | Button Group para escolher uma opção que fica marcada |
| Até 5 botões, todos do mesmo tamanho | 7 botões colados; com mais de 5, Dropdown Menu |
| Salvar / Salvar e novo num Split Button | Salvar e Salvar e novo como dois botões do mesmo grupo |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/button-group.tsx`. Exporta `ButtonGroup`. Os filhos são `Button` do catálogo.

| Prop | O que é |
|---|---|
| `orientation` | `"horizontal"` (padrão) ou `"vertical"` |
| `size` | Tamanho passado a todos os filhos `Button` que não têm `size` próprio |
| `aria-label` | Nome do grupo, quando o assunto não está escrito perto |
| `children` | Os `Button` do grupo |

```tsx
<ButtonGroup aria-label="Decisão do chamado 1042" size="sm">
  <Button variant="secondary" onClick={reprovar}>Reprovar</Button>
  <Button variant="secondary" onClick={aprovar}>Aprovar</Button>
</ButtonGroup>
```

O que o React já faz sozinho:
- Põe `role="group"` e `data-orientation` no contêiner.
- Cola os botões: margem negativa de 1px e cantos internos retos, na horizontal e na vertical.
- Põe o botão com foco acima dos vizinhos (`z-10` no `:focus-visible`).
- Passa o `size` do grupo aos filhos que não têm `size` próprio.

## O que muda no código

Nada pendente.
