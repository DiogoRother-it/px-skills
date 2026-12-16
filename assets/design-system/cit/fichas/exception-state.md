# Exception State

**Para que serve:** ocupar o lugar do conteúdo quando ele não pode aparecer, dizendo o que houve e o que a pessoa pode fazer: página não encontrada, sem permissão, erro do sistema, sem conexão, manutenção e sessão expirada.
**Status:** `beta` · **Código:** `registry/cit/ui/exception-state.tsx` (tentativas em `registry/cit/hooks/use-retry.ts`, `useRetry`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A página inteira não pode aparecer: o endereço não existe, falta permissão para a tela, o servidor falhou ao carregar | Só uma parte da página não carregou ou não tem permissão → **Alert** na seção (Guia 8) |
| O produto todo está fora: sem rede ao abrir, em manutenção | A ação que a pessoa fez falhou (salvar, enviar) → **Toast** ou mensagem no lugar (Guia 8) |
| A sessão acabou e a pessoa precisa entrar de novo | Os dados ainda estão chegando → **Skeleton** (Guia 8) |
| | A lista só está vazia (nenhum chamado, nenhum resultado) → **estado vazio** da lista, não é exceção |
| | O erro é de um campo → **mensagem do campo** (Guia 8) |

**Parecidos:** Guia 8 (feedback). O Alert fica numa parte da página e convive com o resto; o Exception State substitui o conteúdo inteiro.

## Variantes

Seis tipos, no `kind`. Cada um tem ícone, cor, textos e ações próprios.

| Tipo | Nome no código | Onde aparece | Ícone e cor | Ações (secundária, depois a principal) | Código técnico |
|---|---|---|---|---|---|
| Não encontrado | `not-found` | Dentro da área de conteúdo | Lupa com x, neutro (`muted`) | Voltar · **Ir para o início** | Sim (404) |
| Sem permissão | `forbidden` | Dentro da área de conteúdo | Cadeado, atenção (`warning`) | Voltar ao início · **Pedir acesso** (opcional) | Sim (403) |
| Erro do sistema | `server-error` | Dentro da área de conteúdo | Triângulo, erro (`destructive`) | Voltar ao início · **Tentar novamente** | Sim (500), com o quadro do suporte |
| Sem conexão ao abrir | `offline` | Tela cheia | Wi-fi cortado, neutro (`muted`) | **Tentar agora** | Não |
| Manutenção | `maintenance` | Tela cheia | Chave, informação (`info`) | **Tentar novamente** | Não |
| Sessão expirada | `session-expired` | Tela cheia | Relógio, primária (`accent` com ícone `primary`) | **Entrar de novo** | Não |

**Onde aparece** (`layout`, padrão pelo tipo):
- **Dentro da área de conteúdo** (`inline`): o cabeçalho global continua visível, e a pessoa pode ir para outro lugar por ele.
- **Tela cheia** (`fullscreen`): a página toda, só com a marca do produto no topo (`brand`). Sem cabeçalho, porque nada mais funciona ali.

## Tamanhos

Um tamanho só. O conteúdo fica centralizado, com o texto em até 440px de largura.

## Anatomia

De cima para baixo: ícone no círculo, título, texto, aviso da tentativa (só no erro do sistema), ações, quadro do suporte ou linha do código.

- **Topo:** ícone lucide de 48px num círculo de 96px com o fundo suave da cor do tipo (opção A, decisão da UX de 2026-12-15). O ícone vai na cor pura do status e o fundo no `-bg` (decisão 6). `icon` troca o ícone; `media` troca o círculo inteiro, para a ilustração de um produto, quando vier.
- **Título:** 24px, peso 600, em `foreground`. É o `h1` da tela (`headingLevel` troca para `h2`).
- **Texto:** 14px, em `muted-foreground`, até três linhas.
- **Código técnico:** secundário, embaixo das ações, em 12px: "Código 500 · Protocolo 9C07-5A3F · 15/12, 16:42", com o botão Copiar, que copia os três juntos. **Nunca no título.** Aparece quando o produto passa o `code` ou o `protocol`; telas sem código do servidor não mostram.
- **Quadro do suporte** (só no erro do sistema): "Se continuar, escreva para <e-mail> e informe o protocolo." O e-mail é um link `mailto` com o protocolo no assunto e aparece escrito. A linha do código fica dentro do quadro. O e-mail vem por prop (`supportEmail`, configuração de cada cliente); **sem e-mail, o quadro não aparece** e a linha do código fica embaixo das ações.

## Conteúdo

Textos padrão (todos trocáveis por `labels`; `title` e `description` trocam o título e o texto de uma vez):

| Tipo | Título | Texto |
|---|---|---|
| `not-found` | Não encontramos esta página | O endereço pode ter mudado, ou o item foi excluído. Confira o link ou volte para o início. |
| `forbidden` | Você não tem acesso a esta área | Seu perfil não inclui {área}. Peça acesso a quem administra o seu grupo. (a área vem de `resource`) |
| `server-error` | Algo deu errado do nosso lado | Não foi possível carregar esta página. Tente de novo em alguns instantes. |
| `offline` | Sem conexão com a internet | Confira sua rede. Assim que ela voltar, a página carrega sozinha. |
| `maintenance` | O {produto} está em manutenção | Em duas linhas: "Previsão de volta: {horário}." e embaixo "Você não precisa fazer nada, é só voltar depois." |
| `session-expired` | Sua sessão expirou | Por segurança, você saiu depois de um tempo sem atividade. Entre de novo para continuar. |

- **O título diz o que houve**, em linguagem clara, sem código e sem "Erro!".
- **O texto diz o que fazer.** Frases curtas, português claro, sem travessão e sem caixa alta.
- **Troque o texto pelo do produto** quando o destino é mais claro: "volte para a fila" no ITSM, no lugar de "volte para o início".
- **A previsão da manutenção** vem em `expectedBackAt`: uma data vira o horário (e o dia, se não for hoje); um texto aparece como veio. Sem previsão, fica só a segunda linha.

## Posição

- **Ações:** secundária antes, principal por último, à direita, centralizadas sob o texto (regra do DS). Uma só principal.
- **"Pedir acesso"** (sem permissão) só aparece quando o produto passa o destino (`requestAccessHref` ou `onRequestAccess`).
- **"Voltar ao início"** e **"Ir para o início"** vão para `homeHref` (padrão "/") ou chamam `onHome`. **"Voltar"** volta no histórico do navegador, ou chama `onBack`. **"Entrar de novo"** vai para `signInHref` ou chama `onSignIn` (padrão: recarregar a página).

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Parado | Ações disponíveis | A tela aparece |
| Tentando | O botão mostra "Tentando…" com o carregando do Button e não aceita outro clique; "Voltar ao início" segue ativo | A pessoa clicou em tentar, ou a tentativa sozinha começou (sem conexão) |
| Esperando | Aviso "Ainda não funcionou. Tentativa 2 de 3." (fundo de atenção claro) e o botão bloqueado com a contagem "Tentar de novo em 5s" | Uma tentativa do erro do sistema falhou |
| Fim das tentativas | Título "O problema continua", texto "Tentamos 3 vezes e a página não carregou. O problema está do nosso lado, e o suporte precisa saber.", quadro do suporte em destaque (fundo e contorno de erro claros, texto "Avise o suporte: escreva para..."), "Tentar novamente" vira Secundário (continua disponível) e "Voltar ao início" vira o Primário | A última tentativa falhou |
| Tentando sozinha | Linha "Tentando de novo em 8s…" embaixo do texto, e "Tentar agora" sempre ativo | Sem conexão |

## Várias tentativas

Regra da UX (2026-12-16), no hook `useRetry` e ligada pelo componente:

- **Erro do sistema:** até 3 tentativas (`maxAttempts`). Depois de cada falha, uma espera, cada uma maior: 5s e depois 15s (`retryDelays`, em ms; a última se repete). Na espera, o botão fica bloqueado com a contagem. A primeira tentativa, logo que a tela aparece, não espera.
- **A contagem das tentativas** é das que a pessoa faz na tela; a falha que abriu a tela não conta. "Tentativa 2 de 3" aparece depois da primeira falha e diz qual é a próxima.
- **O protocolo mostrado é sempre o da última tentativa.** O produto atualiza `protocol`, `code` e `occurredAt` a cada falha.
- **Sem conexão:** tenta sozinha, com a mesma espera crescente, e começa a contar quando a tela aparece. Volta sozinha quando a rede volta (evento `online` do navegador) e mantém "Tentar agora". Sem limite de tentativas.
- **Manutenção:** não tenta sozinha antes da previsão. "Tentar novamente" segue a mesma espera crescente entre falhas, sem limite e sem o aviso da tentativa.
- **Sucesso:** `onRetry` resolveu. O produto tira a tela e mostra o conteúdo. Falha é `onRetry` lançar ou rejeitar. Sem `onRetry`, tentar recarrega a página.
- Os números (3, 5s, 15s) mudam por prop; o padrão do DS é este.

## Comportamento

- **Foco:** ao aparecer, o foco vai para o título (`autoFocus`, padrão ligado), que é o que o leitor de tela anuncia primeiro. O título não entra no Tab.
- **Teclado:** Tab passa pelas ações, pelo link do e-mail e pelo Copiar, nesta ordem. Enquanto tenta e enquanto espera, o botão de tentar continua no Tab (bloqueado), e o foco não se perde.
- **Copiar:** copia "Código · Protocolo · horário" numa linha. O botão mostra "Copiado" por 2s.
- **Movimento:** só o que já existe, o carregando do Button e a contagem. Nenhuma animação em repetição, nenhum tremor. Com movimento reduzido, o anel do Button para de girar.

## Responsivo

- **Abaixo de 768 (celular):** as ações empilham na largura do texto, com a **principal em cima** (regra do rodapé do Dialog e do Responsive Dialog), com 44px de altura para o dedo. A partir de 768, ficam em fila, com a principal por último, à direita.
- O texto e o quadro do suporte ocupam a largura toda, até 440px. O e-mail quebra só quando não cabe na linha.
- Margem lateral de 16px no celular e de 32px a partir de 768.

## Acessibilidade

- **O título vira o foco e o anúncio ao aparecer.** A tela é uma região com o nome do título (`aria-labelledby`).
- **Uma região `aria-live="polite"`** anuncia: "Tentando…", o início da espera ("Ainda não funcionou. Tentativa 2 de 3. Você pode tentar de novo em 5 segundos."), o fim da espera ("Você já pode tentar de novo."), o fim das tentativas e o "Copiado". **A contagem de cada segundo nunca é anunciada:** ela fica fora do nome acessível do botão, que continua "Tentar de novo".
- O aviso visível "Ainda não funcionou" não é região viva, para não anunciar duas vezes.
- O nome acessível do Copiar é "Copiar código, protocolo e horário": começa pelo texto visível.
- O ícone do topo é decorativo (`aria-hidden`): o título já diz o que houve. Cor nunca é o único sinal.
- Contraste: título em `foreground`, texto em `muted-foreground`, aviso em `warning-ink` sobre `warning-bg`, quadro do fim em `destructive-bg`; todos com AA nos dois temas.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Algo deu errado do nosso lado" no título e o código embaixo das ações | "Erro 500" no título |
| Exception State dentro da área de conteúdo, com o cabeçalho visível, para não encontrado, sem permissão e erro | Tela cheia que esconde o cabeçalho num 404 |
| Espera com contagem entre as tentativas | "Tentar novamente" que dispara de novo a cada clique, sem limite |
| Suporte em destaque e "Voltar ao início" como principal depois da 3ª falha | O mesmo botão principal de tentar para sempre |
| "Pedir acesso" só quando o produto tem para onde mandar | "Pedir acesso" que não leva a lugar nenhum |
| Alert na seção quando só um bloco falhou | Exception State tomando a página por causa de um card |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit (prancha 06).

Do código, hoje: círculo de 96px (`size-24`, `rounded-full`), ícone de 48px; 16px entre as partes, mais 8px acima do título e das ações; título `text-2xl` (24px, linha de 32px) peso 600; texto `text-sm` (14px) com `leading-relaxed`, até 440px (`max-w-110`); ações com 8px entre os botões, 40px de altura (44px no celular), o botão de tentar com 168px no mínimo (`min-w-42`); aviso da tentativa com 16px por 8px de espaço interno, raio `rounded-md`; quadro do suporte com 16px de espaço interno, raio `rounded-lg` (12px, decisão 8), borda de 1px, fundo `card` (no fim das tentativas, `destructive-bg` e `destructive-border`); linha do código em `text-xs` (12px), Copiar Fantasma de 32px. Tela cheia: marca a 24px do topo e 32px da esquerda (16px no celular), e um contrapeso de 72px embaixo.

## O que muda no código

- **Status `beta`:** validar com um produto real (ITSM) as seis telas e o fluxo de tentativas antes de tornar `stable`. *Espera decisão: validação do `beta`.*
- **Ilustração por produto:** o slot `media` existe, mas nenhum produto tem ilustração ainda.
