# Comece aqui · Handoff UX de <Produto>

Este pacote diz **como as telas devem ficar e se comportar**. **Como implementar** é com vocês:
stack, arquitetura, rotas, bibliotecas, estado, testes e processo de entrega. Nada aqui é código
de produção nem exigência técnica.

## O que tem aqui

| Pasta | O que é | Como usar |
|---|---|---|
| `tokens/cit.version` | Commit do DS @cit usado nesta entrega | Usem o @cit nesse commit |
| `tokens/<produto>.css` | Styleguide do produto: só o que muda em relação ao @cit | Carreguem **depois** do CSS do @cit |
| `tokens/<produto>.tokens.json` | Os mesmos tokens em JSON (W3C Design Tokens) | Para gerar outro formato (SCSS, tema, mobile) |
| `telas/casca.md` | Cabeçalho, menu, banner e o que aparece em toda tela | Comecem por aqui |
| `telas/*.md` | Uma spec por tela: estrutura, medidas, comportamento, estados, pop-ups, textos | É o que vocês implementam |
| `componentes/*.md` | Componentes do produto que não existem no @cit | Construam com a biblioteca de vocês, seguindo a spec |
| `medidas/*.md` | Medidas reais tiradas do protótipo, com o token de cada valor, e o tamanho por largura | Consulta quando a spec não bastar (pontos de quebra, grades) |
| `interacoes.md` | Medidas dos componentes do @cit usados, tooltip, toast, foco e tema | Vale para todas as telas |
| `referencia/*.png` | Imagem de cada estado, capturada da versão aprovada | O gabarito para conferir |
| `textos/*.yml` | Todo texto visível e o nome de cada botão, aba, campo, tooltip e toast, por estado | Copiem daqui os textos e os nomes acessíveis: são exatos |
| `dados/*.json` | Respostas de exemplo da API, as mesmas que geraram as referências | Mock enquanto o back não chega. Com eles, a tela de vocês mostra o mesmo texto das imagens |
| `regras-negocio.md` | Todas as regras (RN-*) desta entrega | As specs citam pelo ID |
| `<fluxo>/stories/` | Histórias com critérios de aceite e BDD | O contrato de comportamento |
| `personas/`, `flows/`, `tours/` (quando existem) | Quem validou a usabilidade, a jornada entre telas e o onboarding | Para validar depois de pronto. Não é necessário para implementar |
| `procedencia.md` | Sobre qual versão do DS e do protótipo o pacote foi gerado | Para rastrear divergência. Não é necessário para implementar |
| `assets/` | Banner, logo, imagens de marca e os SVGs dos ícones usados (`icones/`) | Copiem para o projeto |
| `lacunas.md` | O que a spec não respondeu e como foi resolvido | Anotem aqui o que faltar (ver abaixo) |
| `../preview/proto.html` | O protótipo navegável, fora do pacote | Abre com dois cliques. Serve para sentir o fluxo |

## Montar os tokens

1. **Com Tailwind v4 e o registry @cit:** o tema vem do @cit; carreguem `tokens/<produto>.css` depois dele.
2. **Sem Tailwind** (Angular, PHP, HTML, mobile): gerem o CSS só com variáveis do @cit, ou usem o JSON.
   `node ferramentas/cit-css-puro.mjs <repo do @cit>/registry/cit/theme/brands.css > cit-tokens.css`
3. **No elemento raiz:** `data-brand="<marca>"` e `data-produto="<produto>"`. O tema escuro liga com a
   classe `dark`.

## Combinados

- **Valor visual vem de token.** Nas specs, `--primary` é variável do @cit ou do styleguide e `--sh-*`
  são as sombras do @cit.
- **Componente que existe no @cit:** se a stack de vocês usa o @cit, usem o do @cit. Se não usa,
  reproduzam pelas medidas de `interacoes.md`.
- **O DS vence o protótipo.** Se o protótipo contradiz uma regra do @cit, sigam o @cit e anotem em
  `lacunas.md`: o defeito é nosso.
- **Cor, espaço, texto e hierarquia são da UX.** Se precisarem mudar algum para funcionar na stack de
  vocês, avisem que corrigimos na origem.
- **Pronto, do lado da UX,** é quando a tela bate com `referencia/` em todos os estados e larguras,
  dentro da tolerância da seção "Conferência" de cada tela. Como vocês verificam e entregam é com vocês.

## Achou lacuna ou contradição?

É defeito nosso. Antes de seguir, vejam de que tipo é:

| Tipo | Exemplos | O que fazer |
|---|---|---|
| **Regra de negócio ou dado** | o que conta num KPI, de onde vem um sinal, opções fixas ou derivadas, formato do erro | **Trava.** Chamem o PX |
| **Comportamento ou texto** | para onde leva, o que abre, o que aparece em cada estado, o que está escrito | **Trava.** Chamem o PX |
| **Visual coberto pelo @cit ou pela referência** | atraso do tooltip, toast, sombra, layout no mobile | **Segue.** Usem o @cit e a imagem, e anotem |
| **Montagem ou defeito do pacote** | token que quebra o tema, nome de ícone, mock curto | **Segue.** Resolvam na stack de vocês e anotem |

**Trava:** segurem aquele ponto, sigam com o que não depende dele e chamem o PX responsável (issue
ou canal do produto), com a tela e o que faltou ou contradisse. O PX é o dono do produto: responde,
registra em `lacunas.md` e corrige na origem. **Regra de negócio nunca é decidida pelo dev.**

**Segue:** anotem em `lacunas.md` o que faltou e o que vocês fizeram, para corrigirmos a origem.

Na dúvida entre os dois, trava. A linha fecha quando a correção estiver na branch de UX.

## Ver o que mudou

Cada entrega é um MR na branch de UX `ux/ui`, com a descrição do que mudou, e uma tag. Para comparar:
`git diff <tag-anterior> <tag-atual> -- handoff-ux/`
