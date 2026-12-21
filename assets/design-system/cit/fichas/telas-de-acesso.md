# Telas de acesso

**Para que serve:** montar as telas por onde a pessoa entra e se mantém no produto: entrar, esqueci a senha, nova senha, segundo fator e o aviso de sessão expirando, com a força da senha e o layout da página.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha. O campo do código tem ficha própria ([`otp-input.md`](otp-input.md)).
**Fica em `beta` até o piloto do login no ITSM:** as telas de acesso só viram `stable` depois de validadas num produto real, com a autenticação de verdade (decidido em 21/12/2026).

**Por que uma ficha só.** Os sete são blocos do mesmo fluxo e dividem as mesmas regras: o layout, o título como `h1`, a fila de botões, o carregamento, o erro que não revela dados da conta, o `autocomplete` de cada campo e os textos trocáveis. Separados, cada ficha repetiria essas regras. O OTP Input fica fora porque é um campo, usado também fora do acesso (confirmar telefone ou e-mail), e segue a ficha do Input.

**São blocos de composição, sem regra de autenticação.** Cada bloco entrega os dados à aplicação (o envio, o pedido de reenvio, o pedido de continuar conectado) e mostra os estados enviando, erro e sucesso. Quem decide se a senha confere, se a conta existe, quanto dura a sessão e como o código é gerado é o produto.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A tela de entrada do produto, com usuário e senha | O produto entra só por SSO, sem formulário → um Button "Entrar com…" na mesma página do layout de acesso |
| A pessoa pediu para recuperar a senha ou chegou pelo link de nova senha | A pessoa troca a senha dentro do produto, já conectada → formulário comum com o Password Input e a força da senha |
| O produto pede o segundo fator | O código confirma um dado (telefone, e-mail) dentro de um formulário → **OTP Input** no Field |
| A sessão vai expirar por falta de atividade | A sessão já expirou ao abrir a página → **Exception State** `session-expired` |

**Parecidos:** Exception State (sessão expirada), Input e Field.

## Variantes

Os sete blocos. O identificador é o nome do bloco em qualquer stack.

| Bloco | Identificador | O que tem |
|---|---|---|
| Layout | `auth-layout` | Lateral livre e a coluna do formulário com a marca, o conteúdo e o rodapé. Tem também o topo de cada tela (título e texto de apoio) e a fila de botões |
| Entrar | `sign-in-form` | Usuário, senha (com mostrar), Lembrar de mim, Esqueci a senha, Entrar |
| Força da senha | `password-strength` | Barra de três níveis, o nível escrito e a lista de requisitos |
| Esqueci a senha | `forgot-password` | E-mail, Voltar para entrar, Enviar link, e a confirmação neutra com Reenviar e Usar outro e-mail |
| Nova senha | `new-password` | Nova senha com a força, confirmação, Cancelar, Salvar nova senha |
| Segundo fator | `two-factor` | Código (OTP Input), Reenviar código, Usar outro método, Confirmar |
| Sessão expirando | `session-timeout` | Dialog com a contagem, Sair e Continuar conectado; ao expirar, o Exception State |

Lado da lateral: `start` (padrão, a imagem à esquerda) ou `end`.

## Especificação

### Anatomia do layout

1. **Lateral livre**: marca, imagem ou um texto do produto. Opcional; o conteúdo é do produto.
2. **Coluna do formulário**:
   1. **Marca** do produto, em cima.
   2. **Conteúdo**, no meio da altura: o topo da tela (título e texto de apoio), o Alert de erro do envio quando há, os campos e a fila de botões.
   3. **Rodapé**, embaixo.

### Anatomia da força da senha

1. **Título** "Força da senha" e o **nível escrito**.
2. **Barra** de três segmentos.
3. **Lista de requisitos**, cada um com ícone de cumprido ou não.

### Regras mensuráveis

| Regra | Valor |
|---|---|
| Lateral e formulário | meio a meio a partir de 1024px; abaixo, a lateral some (decidido em 17/12/2026) |
| Coluna do formulário | até 400px, centralizada |
| Margem lateral da coluna | 16px no celular, 32px a partir de 768px; 32px em cima e embaixo |
| Altura da página | a tela inteira, no mínimo |
| Espera do reenvio do código | 30s (padrão) (decidido em 17/12/2026) |
| Antecedência do aviso de sessão | 120s (2 minutos) antes do fim (padrão) (decidido em 17/12/2026) |
| Check de sucesso do botão | 700ms; 400ms com movimento reduzido |
| Envio sozinho ao completar o código | ligado (padrão) (decidido em 17/12/2026) |
| Segundo anúncio do aviso de sessão | aos 30s do fim (decidido em 17/12/2026) |
| Requisitos padrão da senha | 8 caracteres, uma maiúscula, um número e um caractere especial (os do Password Input, ver [Validações BR](validacoes-br.md)) |

**Nível da força**, pela conta dos requisitos atendidos:

| Nível | Identificador | Quando | Segmentos acesos |
|---|---|---|---|
| Sem senha | `empty` | Campo vazio | 0, sem nível escrito |
| Fraca | `weak` | Menos da metade dos requisitos | 1 |
| Média | `medium` | Metade ou mais, sem todos | 2 |
| Forte | `strong` | Todos | 3 |

### Medidas

Medidas do código; bastam para a ficha, sem a tabela gerada pela `px-handoff` (decidido em 21/12/2026).

| Parte | Medida | Origem |
|---|---|---|
| Coluna do formulário | até 400px | `max-w-100` |
| Entre marca, conteúdo e rodapé | 32px | `gap-8` |
| Entre topo, Alert, campos e botões | 24px | `gap-6` |
| Título até o texto de apoio | 8px | `gap-2` |
| Botões | 48px de altura (`lg`), 8px entre eles | Button `lg`, `gap-2` |
| Segmento da barra de força | 4px de altura, 4px entre eles, redondo | `h-1`, `gap-1`, `rounded-full` |
| Requisitos | ícone de 16px, 4px entre as linhas | ícone de 16, `gap-1` |
| Entre a barra e a lista | 8px | `gap-2` |

### Cores

| Parte | Token |
|---|---|
| Página | `--background` |
| Lateral | `--muted` |
| Título | `--foreground` |
| Texto de apoio e rodapé | `--muted-foreground` |
| Segmento apagado | `--muted` |
| Segmento aceso | Fraca `--destructive`, Média `--warning`, Forte `--success` (a cor pura no indicador, decisão 6) |
| Nível escrito | `--foreground`, peso 500 |
| Requisito atendido | `--success-ink` |
| Requisito não atendido | `--muted-foreground` antes de enviar; `--destructive-ink` depois de tentar enviar (decidido em 17/12/2026) |

### Tipografia

- Título: `text-title-1` (24px, peso 600).
- Texto de apoio: `text-body` (14px), com linha mais aberta (`leading-relaxed`).
- Força da senha e requisitos: `text-body` (14px).
- Rodapé: `text-body-sm` (12px), centralizado.

## Layout

- **Duas regiões:** a lateral livre e o formulário, meio a meio a partir de 1024px (decidido em 17/12/2026). A lateral leva marca, imagem ou um texto do produto; o conteúdo é do produto. O lado `end` passa a lateral para o outro lado. Sem lateral, o formulário ocupa a página.
- **Lado:** a lateral fica à esquerda (`start`, padrão) (decidido em 17/12/2026).
- **Abaixo de 1024px**, a lateral some e o formulário ocupa a página. A marca do produto vai em cima do formulário (decidido em 17/12/2026).
- **Coluna do formulário:** até 400px, centralizada; a marca em cima, o formulário no meio da altura, o rodapé embaixo. Margem lateral de 16px no celular e 32px a partir de 768.
- **Título:** um `h1` por tela, o do formulário. A lateral não tem título.

## Conteúdo

Textos padrão (todos trocáveis, ADR-0014):

| Tela | Título | Texto de apoio | Ações |
|---|---|---|---|
| Entrar | Entrar | Use o seu usuário e a sua senha. | Esqueci a senha (link) · **Entrar** |
| Esqueci a senha | Esqueci a senha | Informe o seu e-mail. Vamos enviar um link para você criar uma nova senha. | Voltar para entrar · **Enviar link** |
| Confirmação | Confira o seu e-mail | Se existir uma conta com {e-mail}, enviamos um link para criar uma nova senha. Confira também a caixa de spam. | Voltar para entrar · Usar outro e-mail · Reenviar |
| Nova senha | Criar nova senha | Escolha uma senha que você ainda não usou neste sistema. | Cancelar · **Salvar nova senha** |
| Segundo fator | Confirme que é você | Digite o código que enviamos para {destino}. | Reenviar código (link) · Usar outro método · **Confirmar** |
| Sessão expirando | Sua sessão vai expirar | Por segurança, você vai sair em {1:45} por falta de atividade. Quer continuar conectado? | Sair · **Continuar conectado** |

- **Rótulos:** Usuário, Senha, E-mail, Nova senha, Confirmar a nova senha, Código de verificação. Todo campo é obrigatório e leva o asterisco (ficha do Field).
- **O destino do código** vem do produto já mascarado ("(61) *****-1234"). O bloco não mascara.
- Sem travessão e sem caixa alta, como em todo o DS.

## Segurança na interface

- **Erro de credencial não diz qual campo errou:** "Usuário ou senha incorretos. Confira os dois e tente de novo." num Alert de erro no topo do formulário. Nenhum dos dois campos fica marcado com erro.
- **Depois do erro de credencial**, a senha é apagada e o foco vai para o campo da senha; o usuário continua no campo (decidido em 17/12/2026).
- **Aviso de Caps Lock:** o campo da senha avisa quando o Caps Lock está ligado (decidido em 17/12/2026), com o texto "Caps Lock ligado." (decidido em 21/12/2026).
- **Reenviar o link** da confirmação do "Esqueci a senha" avisa "Enviamos o link de novo." (decidido em 21/12/2026).
- **A confirmação do "Esqueci a senha" é neutra:** o mesmo texto com ou sem conta. O produto responde do mesmo jeito nos dois casos; só uma falha do serviço vira erro ("Não foi possível enviar agora").
- **O código do segundo fator errado** mostra "Código incorreto" embaixo do campo; o código é apagado e o foco vai para o primeiro dígito (decidido em 17/12/2026).
- **`autocomplete` certo em todo campo**, para o gerenciador de senhas e o celular: `username` no usuário, `current-password` na senha de entrar, `new-password` na nova senha e na confirmação, `one-time-code` no código, `email` no e-mail do "Esqueci a senha". A nova senha leva o usuário num campo escondido (`autocomplete="username"`) para o gerenciador salvar a senha na conta certa.

## Força da senha

- **Nunca só por cor.** O nível vem escrito ("Força da senha: Média") e cada requisito tem o ícone de cumprido (check) ou não (x), com "cumprido" e "não cumprido" para o leitor de tela.
- **Níveis:** os quatro de hoje: sem senha, Fraca, Média e Forte, numa barra de três segmentos (`--destructive`, `--warning`, `--success`, a cor pura no indicador, decisão 6). Sem senha, a barra fica vazia e sem nível (decidido em 17/12/2026).
- **A conta:** pelos requisitos: todos atendidos, Forte; metade ou mais, Média; menos, Fraca. Além dos requisitos, a conta confere a senha com uma lista de senhas comuns: senha que está na lista fica no nível Fraca, com a mensagem "Senha muito comum" (decidido em 17/12/2026). A lista padrão é curta, de propósito, com as senhas mais usadas e as que passam nos requisitos ("Senha@123"); o produto passa a dele, e o servidor continua sendo quem recusa (decidido em 21/12/2026). O produto pode passar outro nível quando a conta dele é outra.
- **Senha comum bloqueia salvar a nova senha:** ao tentar salvar, a senha da lista não é aceita, o campo mostra o erro "Senha muito comum. Escolha outra." e o foco volta para ele (decidido em 21/12/2026).
- **Requisitos:** os do Password Input (8 caracteres, maiúscula, número, especial), trocáveis pelo produto. Requisito atendido em `--success-ink`. Não atendido fica cinza (`--muted-foreground`) enquanto a pessoa digita e só fica vermelho (`--destructive-ink`) depois de ela tentar enviar (decidido em 17/12/2026).
- Fica sempre à vista, embaixo do campo da nova senha e do erro dele.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Parado | Campos e botões disponíveis | A tela aparece |
| Enviando | O botão principal com o carregando nível 2 do Button ("Entrando…", "Enviando…", "Salvando…", "Conferindo…", "Renovando…"), sem aceitar outro clique; o foco fica no botão | O envio foi entregue à aplicação e ainda não terminou, ou a tela marcou como carregando |
| Campo com erro | Mensagem embaixo do campo, no lugar da ajuda | Campo vazio ao enviar ("Informe o usuário"), e-mail inválido ao sair do campo, requisitos ou confirmação |
| Erro do envio | Alert de erro no topo do formulário, com título e o que fazer; os dados continuam nos campos | O envio falhou, ou a tela passou um erro |
| Sucesso | O check do Button por 700ms (400ms com movimento reduzido), e depois o bloco avisa a tela | O envio deu certo |
| Confirmação | O formulário dá lugar ao texto neutro, com o foco no título | "Esqueci a senha" enviado |
| Reenvio em espera | "Reenviar código em 24 s", bloqueado, com a contagem | Logo depois de enviar ou reenviar o código (espera padrão de 30s) |
| Sessão expirando | Dialog com a contagem | Faltam 120s (padrão) para o fim da sessão |
| Sessão expirada | Exception State `session-expired` em tela cheia, por cima da página | O fim da sessão chegou |

## Comportamento

- **Validação** segue a decisão 14 e a ficha do Field: campo vazio aparece ao enviar; e-mail e confirmação, ao sair do campo e ao enviar; o erro some assim que o valor fica válido. Ao enviar com erro, o foco vai para o primeiro campo com erro.
- **Enter** envia o formulário. O botão principal é o de envio do formulário (`type="submit"`).
- **Esqueci a senha, Voltar, Cancelar, Usar outro método:** um destino (link) ou uma ação. Sem nenhum dos dois, o botão não aparece.
- **Confirmação do "Esqueci a senha":** "Voltar para entrar" é a ação principal, à direita; "Reenviar" é secundário e manda o link de novo para o mesmo e-mail; "Usar outro e-mail" é um link que volta ao formulário (decidido em 17/12/2026). As três não cabem numa linha da coluna do formulário: a fila quebra dentro da coluna, na mesma ordem, com "Voltar para entrar" por último, à direita; abaixo de 768px, empilhadas, com a principal em cima (corrigido em 21/12/2026).
- **Reenviar código:** bloqueado durante a espera, mas continua no Tab. Ao reenviar, o código digitado é apagado e a espera recomeça. Falha no reenvio aparece embaixo do botão.
- **Segundo fator:** envia sozinho quando a última casa é preenchida, e também pelo Confirmar (decidido em 17/12/2026).
- **Sessão expirando:** o aviso abre sozinho; "Continuar conectado" pede a renovação à aplicação, e o produto informa o novo fim da sessão, que fecha o aviso. Fechar o aviso (X, Esc ou clique fora, como todo Dialog) só esconde o aviso e não renova a sessão: só "Continuar conectado" renova. A contagem segue e, em zero, vem a tela de sessão expirada (decidido em 17/12/2026). O foco abre em "Continuar conectado" (decidido em 17/12/2026). "Entrar de novo" vai para a tela de entrar (um destino ou uma ação).

## Responsivo

- **Abaixo de 1024px:** a lateral some (decidido em 17/12/2026).
- **Abaixo de 768px:** os botões ocupam a largura toda, empilhados, com o principal em cima (ficha do Button); a partir de 768, em fila à direita, com o principal por último. Empilhados, o Tab segue a tela: passa primeiro pelo principal, em cima, e depois pelos de baixo (decidido em 21/12/2026).
- **Botão Entrar na largura toda**, também no computador (decidido em 17/12/2026).
- **Botões de 48px** (`lg`) nas telas de entrada, como manda a ficha do Button para a ação principal de tela de entrada. No aviso de sessão, o tamanho padrão do Dialog.
- Toda ação tem área de toque de 44 × 44px no celular (decisão 18): os links "Esqueci a senha" e "Reenviar código" são Buttons Link e já a têm; o mostrar senha vem do Input.
- Campos em 16px no celular, para o navegador não dar zoom.

## Acessibilidade

- **Um `h1` por tela**, o título do formulário. Na confirmação e na troca de passo, o foco vai para o título.
- **Enviando:** o nome do botão continua o rótulo, com `aria-busy`; a região do Button anuncia só o início e o fim (Guia 8).
- **Erro do envio** num Alert de erro (`role="alert"`): é anunciado ao aparecer, sem levar o foco.
- **Força da senha:** o campo aponta para a lista pelo `aria-describedby`. Só a mudança de nível é anunciada, nunca cada tecla.
- **Contagens nunca anunciadas a cada segundo.** No reenvio, a contagem fica fora do nome do botão ("Reenviar código"); a região viva anuncia só "Enviamos um código novo." e "Você já pode pedir outro código.". No aviso de sessão, o tempo está no texto do Dialog, que o leitor de tela lê quando ele abre; um segundo anúncio vem quando faltam 30 segundos (decidido em 17/12/2026): "Sua sessão vai expirar em 0:30." (decidido em 21/12/2026).
- **Sessão expirada:** o foco vai para o título do Exception State, que é anunciado.
- Cor nunca é o único sinal.

## O que é fixo e o que o produto preenche

Este é um bloco ([`blocos.md`](../blocos.md)). O contrato completo está em [`contratos/telas-de-acesso.schema.json`](../contratos/telas-de-acesso.schema.json).

**Fixo:** o layout (as duas regiões, a coluna do formulário e os cortes), o título como `h1`, a fila de botões, os rótulos e o `autocomplete` dos campos, os estados enviando, erro e sucesso, e o erro que não revela dados da conta.

**O produto preenche:**

| Espaço | O que leva | Obrigatório | Formato | Sem o dado |
|---|---|---|---|---|
| `tela` | Qual tela | Sim | um dos identificadores de Variantes | |
| `lateral` | Marca, imagem ou texto, e o lado | Não | conteúdo livre; lado `start` ou `end` | O formulário ocupa a página |
| `marca` | A marca acima do formulário | Não | o produto ou a Central IT | |
| `textos` | Os textos da tela | Não | um a um, pelo nome em "Conteúdo" | Os textos de "Conteúdo" |
| `destino-do-codigo` | Para onde o código foi (segundo fator) | Sim, no segundo fator | já mascarado | |
| `acoes` | O que acontece ao enviar, reenviar, usar outro método, continuar conectado e sair | Enviar, sim | ação do produto | "Usar outro método" não aparece |
| `sessao` | Quando o aviso de sessão expirando aparece | Não | segundos antes de expirar | 120s |

As regras de autenticação são do produto.

**Quando falta um dado:** sem lateral, o formulário ocupa a página.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Usuário ou senha incorretos" no topo | "Senha incorreta" embaixo do campo da senha |
| "Se existir uma conta com…" na confirmação | "Não encontramos esse e-mail" |
| `autocomplete="current-password"` no entrar e `new-password` na nova senha | Campo de senha sem `autocomplete`, ou com `off` |
| Nível escrito e ícone em cada requisito | Barra colorida sozinha |
| Contagem visível e anúncio só no fim da espera | Região viva que lê "29, 28, 27…" |
| Deixar colar a senha e o código | Bloquear o colar |

## Implementação React (@cit)

**Arquivos** em `registry/cit/ui/`: `auth-layout.tsx`, `sign-in-form.tsx`, `password-strength.tsx`, `forgot-password.tsx`, `new-password.tsx`, `two-factor.tsx` e `session-timeout.tsx`. O código usa o `OtpInput` de `otp-input.tsx`.

| Peça | No código | Props principais |
|---|---|---|
| Layout | `AuthLayout` | `aside` (a lateral), `asidePosition` (`"start"` ou `"end"`), `brand`, `footer` |
| Topo de cada tela | `AuthHeader` | `title` (o `h1`, nível por `headingLevel`), `description` |
| Fila de botões | `AuthActions` | secundário antes, principal por último |
| Entrar | `SignInForm` | `onSubmit`, `onSuccess`, `loading`, `error`, `forgotPasswordHref` ou `onForgotPassword`, `labels` (com `capsLock`, o aviso do Caps Lock) |
| Força da senha | `PasswordStrength` | `value`, `requirements`, `strength`, `submitted` (a pessoa já tentou enviar), `commonPasswords` (padrão `DEFAULT_COMMON_PASSWORDS`), `labels` (com `common`); a conta é `getPasswordStrength(valor, requisitos, senhasComuns)` |
| Esqueci a senha | `ForgotPasswordForm` | `onSubmit`, `onBack` ou `backHref`, `onUseAnotherEmail` (com `sent` controlado), `labels` (inclui `sentTitle`, `sentDescription`, `resend`, `resent` e `useAnotherEmail` da confirmação) |
| Nova senha | `NewPasswordForm` | `onSubmit`, `onCancel` ou `cancelHref`, `username` (o campo escondido), `requirements`, `commonPasswords` (padrão `DEFAULT_COMMON_PASSWORDS`), `labels` (com `commonPassword`, "Senha muito comum. Escolha outra.", o erro que bloqueia salvar, decidido em 21/12/2026) |
| Segundo fator | `TwoFactorForm` | `onSubmit`, `onResend`, `resendCooldown` (padrão 30), `submitOnComplete` (padrão `true`), `destination`, `onAnotherMethod` ou `anotherMethodHref`, `length` e `mode` (do `OtpInput`), `labels` |
| Sessão expirando | `SessionTimeout` | `expiresAt`, `warningSeconds` (padrão 120), `onContinue`, `onSignOut`, `onExpire`, `signInHref` ou `onSignIn`, `labels` (com `finalWarning`, o anúncio dos 30 segundos) e `expiredLabels` |

- **Envio:** cada bloco chama `onSubmit` com os dados. Se `onSubmit` devolve uma promessa, o bloco mostra o carregando enquanto ela não termina, o check quando resolve (e chama `onSuccess`) e o Alert de erro quando rejeita.
- **Destinos:** os botões secundários aceitam um destino (`…Href`) ou uma função (`on…`); sem nenhum, o botão não aparece.
- **Textos:** todos por `labels`, com o padrão pt-BR de cada bloco.
- **Layout:** o `AuthLayout` fica meio a meio a partir de `lg` (1024px); abaixo, a lateral some.
- **Erro de credencial:** o `SignInForm` apaga a senha e foca o campo dela, no envio que falha e quando o `error` de fora aparece. O Entrar ocupa a largura toda (`w-full`).
- **Caps Lock:** o campo da senha lê o `getModifierState("CapsLock")` no teclado e no clique e mostra `labels.capsLock` embaixo do campo, numa região `role="status"`; some ao sair do campo.
- **Requisitos:** o `PasswordInput` também recebe `submitted`; sem ele, o requisito não atendido fica em `--muted-foreground`. O `NewPasswordForm` passa `submitted` ao `PasswordStrength` depois da primeira tentativa de enviar.
- **Segundo fator:** o código errado (do envio ou do `error` de fora) é apagado e o foco volta ao campo, no primeiro dígito.

```tsx
<AuthLayout aside={<Lateral />} brand={<Marca />}>
  <SignInForm onSubmit={entrar} forgotPasswordHref="/esqueci-a-senha" onSuccess={irParaInicio} />
</AuthLayout>
```

## O que muda no código

- **Status `beta` até o piloto do login no ITSM** (decidido em 21/12/2026): validar com um produto real o fluxo inteiro, com a autenticação de verdade, antes de tornar `stable`.
