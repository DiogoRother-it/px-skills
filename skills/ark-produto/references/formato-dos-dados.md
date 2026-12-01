# Formato dos dados do produto

O `scripts/gerar-paginas-md.py` lê um arquivo JSON. Pode ser **um produto só** (objeto) ou **uma lista de produtos**; com lista, passe `--produto <matrizId>`.

## De onde tirar

1. **Do protótipo do produto.** Se o repositório tiver um `produtos.json` no formato da vitrine (registros com `matrizId`, `detalhe` e `dados`), use direto.
2. **Montado com a pessoa.** Se não houver, entreviste o PM ou PX campo a campo e grave um `produto.json` na pasta de trabalho. Não invente: campo sem resposta fica vazio e a página sai sem aquela parte.

## Campos

Tudo é opcional, menos `detalhe.nome`. Campos ausentes viram seções vazias; revise antes de subir.

| Campo | Vai para | Observação |
|---|---|---|
| `matrizId` | seleção na lista | id curto, ex.: `aura` |
| `detalhe.nome` | todas | obrigatório |
| `detalhe.tagline` | Conheça o produto | uma frase |
| `detalhe.oQueE` | Conheça o produto, Visão geral | parágrafo |
| `detalhe.publicoAlvo` | Conheça o produto, Ficha | |
| `detalhe.diferencial` | Por que o produto | lista de frases |
| `detalhe.comoFunciona` | Visão geral | parágrafo |
| `detalhe.oQueFaz` | O problema que resolve | parágrafo |
| `detalhe.beneficios` | Benefícios | lista |
| `detalhe.categoria`, `segmento`, `mercadoAlvo`, `versao`, `versaoAnterior`, `temIA` | Ficha | |
| `detalhe.impactoValor` | Impacto | lista de resultados medidos |
| `detalhe.cases[]` | Cases | `cliente`, `segmento`, `problema`, `resultado`, `metricas[]` (`label`, `valor`) |
| `detalhe.funcionalidades`, `requisitosFuncionais`, `requisitosNaoFuncionais` | Funcionalidades e escopo | listas |
| `detalhe.integracoes[]` | Integrações | `nome`, `categoria`, `descricao`, `direcao` (`entrada`, `saida`, `bidirecional`), `status` (`ativa` ou outro) |
| `dados.modeloCobranca`, `dados.modalidadeContratacao` | Planos e matriz de ofertas | |
| `dados.planos[]` | Planos e matriz de ofertas | `nome`, `preco`, `complemento`, `publicoAlvo`, `destaque`, `funcionalidades[]`, `limitacoes[]`. Sem planos, a página não é gerada. |
| `dados.compare[]` | Planos e matriz de ofertas, seção "Compare recursos" | Opcional. Cada item: `nome` (categoria) e `rows[]` com `nome` (recurso) e `valores[]`, um por plano, na ordem de `dados.planos`. `true` vira "Sim", `false` vira "Não", texto fica como está. Sem `compare`, a seção não é gerada. |
| `dados.nota` | Planos e matriz de ofertas, fim da página | Opcional. Regra de negócio da matriz (ex.: troca de faixa, itens cobrados à parte). |

## Exemplo (fictício)

```json
{
  "matrizId": "exemplo",
  "detalhe": {
    "nome": "Produto Exemplo",
    "tagline": "Organiza pedidos de compra com IA.",
    "oQueE": "O Produto Exemplo centraliza pedidos de compra e aprovações.",
    "publicoAlvo": "Áreas de compras de empresas médias.",
    "diferencial": ["Aprovação em um clique", "Histórico completo por fornecedor"],
    "comoFunciona": "O pedido entra por formulário, a IA classifica e encaminha ao aprovador.",
    "oQueFaz": "Acaba com pedidos perdidos em e-mail.",
    "beneficios": ["Menos retrabalho", "Visão única dos pedidos"],
    "categoria": "Operações",
    "temIA": true,
    "impactoValor": ["Pedidos aprovados no mesmo dia (medido em piloto)"],
    "cases": [{"cliente": "Distribuidora do setor alimentício", "segmento": "Varejo",
               "problema": "Pedidos espalhados em planilhas.", "resultado": "Fluxo único de aprovação.",
               "metricas": [{"label": "Pedidos por semana", "valor": "1.200"}]}],
    "funcionalidades": ["Formulário de pedido", "Fila de aprovação"],
    "integracoes": [{"nome": "ERP", "categoria": "Financeiro", "descricao": "Envia o pedido aprovado",
                     "direcao": "saida", "status": "ativa"}]
  },
  "dados": {
    "modeloCobranca": "Por usuário",
    "modalidadeContratacao": "SaaS",
    "planos": [{"nome": "Essencial", "preco": "sob consulta", "funcionalidades": ["Até 50 usuários"]}]
  }
}
```
