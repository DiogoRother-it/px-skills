# Blocos

Decidido em 18/12/2026.

**Bloco é uma montagem pronta de componentes, com estrutura fixa e espaços que o produto preenche.** O produto troca o conteúdo dos espaços (textos, itens, dados, destinos), mas não muda a ordem, as medidas, o visual nem o comportamento. Se falta um dado, a parte daquele espaço não aparece, e o resto continua igual.

Exemplo: o Cabeçalho global. Todo produto usa a mesma barra, na mesma ordem. O produto preenche o símbolo e o nome dele, os domínios e as telas do menu, os agentes, a busca, as notificações e os itens da conta. Sem agentes, a pílula de agentes não aparece.

## Componente, bloco e padrão

| Camada | O que é | Quem decide a estrutura | Exemplo |
|---|---|---|---|
| **Componente** | Uma peça só, com variantes e estados | O DS | Button, Input, Dialog |
| **Bloco** | Uma montagem pronta de componentes, igual em todo produto, com espaços para preencher | O DS. O produto só preenche | Cabeçalho global, Telas de acesso |
| **Padrão** | Uma receita de tela que o PX monta com componentes e blocos, adaptando ao caso | O PX, seguindo a receita | Listagem com filtros, Formulário em página, Endereço ([`ds-patterns.md`](ds-patterns.md)) |

**Quando algo vira bloco:** quando a montagem se repete igual em vários produtos e a diferença entre eles é só o conteúdo. Se cada tela precisa mudar a estrutura, é padrão.

## Os blocos do @cit

| Bloco | Ficha | O que o produto preenche | Status | Implementação React |
|---|---|---|---|---|
| Casca de página | [`casca-de-pagina.md`](fichas/casca-de-pagina.md) | O cabeçalho, o breadcrumb, o cabeçalho da página, o conteúdo e, se quiser, a largura máxima e a margem lateral | `novo` | Ainda não existe |
| Cabeçalho global | [`cabecalho-global.md`](fichas/cabecalho-global.md) | Marca, menu, agentes, os itens do "+" de criar, sugestões da IA, busca, notificações, ajuda, itens da conta e o aviso de crise | `novo` | Ainda não existe. Base: `Navbar` |
| Telas de acesso | [`telas-de-acesso.md`](fichas/telas-de-acesso.md) | Lateral, marca, textos, o destino do código e o que acontece ao enviar | `beta` | `auth-layout` e os blocos do fluxo |
| Telas de exceção | [`exception-state.md`](fichas/exception-state.md) | Textos, a área sem permissão, a previsão da manutenção, o protocolo, os destinos das ações e a tentativa | `beta` | `exception-state` |
| Telas de IA | [`telas-de-ia.md`](fichas/telas-de-ia.md) | O texto da resposta, o status, as fontes, as etapas, a ação a aprovar e as sugestões | `beta` | Sem componente próprio: montados com as peças, na prancha 05 da vitrine |

## Contrato dos espaços

Cada bloco tem o contrato dos espaços em duas formas, com o mesmo conteúdo (decidido em 18/12/2026):

1. **Na ficha:** uma tabela com o espaço, o que leva, se é obrigatório e o que acontece sem o dado.
2. **Num arquivo JSON Schema** em [`contratos/`](contratos/), que qualquer stack e a IA do produto leem e usam para validar os dados antes de montar o bloco. Os nomes dos espaços são os mesmos nos dois, em minúsculas com hífen (`largura-maxima`).

Já têm contrato: Casca de página e Cabeçalho global. Telas de acesso, Telas de exceção e Telas de IA ainda têm só a lista do que o produto preenche.

## O que toda ficha de bloco tem

Além das seções de toda ficha ([`fichas/README.md`](fichas/README.md)), a ficha de bloco tem a seção **"O que é fixo e o que o produto preenche"**, antes de "Faça / Não faça", com três listas:

1. **Fixo:** o que é igual em todo produto e não se troca (ordem, medidas, visual, comportamento, regras).
2. **O produto preenche:** os espaços e o que entra em cada um.
3. **Quando falta um dado:** o que some ou o que aparece no lugar.

E o contrato dos espaços, na tabela e no JSON Schema.

Bloco novo só entra com ficha, como componente.
