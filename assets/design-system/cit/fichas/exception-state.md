# Exception State

**Para que serve:** ocupar o lugar do conteúdo quando ele não pode aparecer, dizendo o que houve e o que a pessoa pode fazer: página não encontrada, sem permissão, erro do sistema, sem conexão, manutenção e sessão expirada.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha
**Para virar `stable`:** basta o critério geral; não precisa validar antes com um produto real (decidido em 21/12/2026).

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A página inteira não pode aparecer: o endereço não existe, falta permissão para a tela, o servidor falhou ao carregar | Só uma parte da página não carregou ou não tem permissão → **Alert** na seção (Guia 8) |
| O produto todo está fora: sem rede ao abrir, em manutenção | A ação que a pessoa fez falhou (salvar, enviar) → **Toast** de erro, se foi o servidor ou a rede; **mensagem do campo**, se foi dado inválido (Guia 8, "Falha ao salvar") |
| A sessão acabou e a pessoa precisa entrar de novo | Os dados ainda estão chegando → **Skeleton** (Guia 8) |
| | A lista só está vazia (nenhum chamado, nenhum resultado) → **estado vazio** da lista, não é exceção |
| | O erro é de um campo → **mensagem do campo** (Guia 8) |

**Parecidos:** Guia 8 (feedback). O Alert fica numa parte da página e convive com o resto; o Exception State substitui o conteúdo inteiro.

## Variantes

Seis tipos. Cada um tem ícone, cor, textos e ações próprios.

| Tipo | Identificador | Onde aparece | Ícone e cor | Ações (secundária, depois a principal) | Código técnico |
|---|---|---|---|---|---|
| Não encontrado | `not-found` | Dentro da área de conteúdo | Lupa com x, neutro (`muted`) | Voltar · **Ir para o início** | Sim (404) |
| Sem permissão | `forbidden` | Dentro da área de conteúdo | Cadeado, atenção (`warning`) | Voltar ao início · **Pedir acesso** (opcional) | Sim (403) |
| Erro do sistema | `server-error` | Dentro da área de conteúdo | Triângulo, erro (`destructive`) | Voltar ao início · **Tentar novamente** | Sim (500), com o quadro do suporte |
| Sem conexão ao abrir | `offline` | Tela cheia | Wi-fi cortado, neutro (`muted`) | **Tentar agora** | Não |
| Manutenção | `maintenance` | Tela cheia | Chave, informação (`info`) | **Tentar novamente** | Não |
| Sessão expirada | `session-expired` | Tela cheia | Relógio, primária (`accent` com ícone `primary`) | **Entrar de novo** | Não |

**Onde aparece** (padrão pelo tipo, pode ser trocado):
- **Dentro da área de conteúdo** (`inline`): o cabeçalho global continua visível, e a pessoa pode ir para outro lugar por ele.
- **Tela cheia** (`fullscreen`): a página toda, só com a marca do produto no topo. Sem cabeçalho, porque nada mais funciona ali.

## Tamanhos

Um tamanho só. O conteúdo fica centralizado, com o texto em até 440px de largura.

## Especificação

**Anatomia**

De cima para baixo:

1. **Ícone no círculo:** ícone de 48px num círculo de 96px com o fundo suave da cor do tipo (opção A, decisão da UX de 2026-12-15). O ícone vai na cor pura do status e o fundo no `-bg` (decisão 6). O ícone pode ser trocado, e o círculo inteiro pode dar lugar à ilustração de um produto, quando vier.
2. **Título:** o título da tela (`h1`; `h2` quando a tela já tem um `h1`).
3. **Texto:** até três linhas.
4. **Aviso da tentativa** (só no erro do sistema).
5. **Ações.**
6. **Quadro do suporte** (só no erro do sistema): "Se continuar, escreva para (e-mail) e informe o protocolo." O e-mail é um link `mailto` com o protocolo no assunto e aparece escrito. A linha do código fica dentro do quadro. O e-mail vem da configuração de cada cliente; **sem e-mail, o quadro não aparece** e a linha do código fica embaixo das ações.
7. **Linha do código técnico:** secundária, embaixo das ações: "Código 500 · Protocolo 9C07-5A3F · 15/12, 16:42", com o botão Copiar, que copia os três juntos. **Nunca no título.** Aparece quando o produto informa o código ou o protocolo; telas sem código do servidor não mostram.
8. **Marca** (só na tela cheia), no topo à esquerda.

**Medidas**

| Medida | Valor | Origem |
|---|---|---|
| Círculo | 96px, redondo | `size-24 rounded-full` |
| Ícone | 48px | `size-12` |
| Espaço entre as partes | 16px | `gap-4` |
| Espaço extra acima do título e das ações | 8px | `mt-2` |
| Largura máxima do título, do texto, das ações (celular) e do quadro | 440px | `max-w-110` |
| Botões | 40px de altura (44px abaixo de 768px), 8px entre eles | Button `default`, `max-md:h-11`, `gap-2` |
| Botão de tentar | 168px de largura mínima | `min-w-42` |
| Aviso da tentativa | padding 16px nas laterais e 8px em cima e embaixo, raio 8px | `px-4 py-2 rounded-md` |
| Quadro do suporte | 16px acima, padding de 16px, 8px entre as linhas, raio 12px (decisão 8), borda de 1px | `mt-4 p-4 gap-2 rounded-lg border` |
| Linha do código | 8px entre as partes; Copiar Fantasma de 32px de altura, 8px de padding lateral | `gap-2`, `h-8 px-2` |
| Margem da tela (dentro da área de conteúdo) | 16px nas laterais e 32px em cima e embaixo no celular; 32px a partir de 768px | `px-4 py-8 md:p-8` |
| Tela cheia: marca | 24px do topo, 16px da esquerda no celular e 32px a partir de 768px | `py-6 px-4 md:px-8` |
| Tela cheia: contrapeso embaixo | 72px | `h-18` |

**Cores por tipo e estado**

| Tipo | Fundo do círculo | Ícone |
|---|---|---|
| `not-found` e `offline` | `--muted` | `--muted-foreground` |
| `forbidden` | `--warning-bg` | `--warning` |
| `server-error` | `--destructive-bg` | `--destructive` |
| `maintenance` | `--info-bg` | `--info` |
| `session-expired` | `--accent` | `--primary` |

| Parte | Token |
|---|---|
| Título | `--foreground` |
| Texto e linha do código | `--muted-foreground` |
| Aviso da tentativa | texto `--warning-ink` sobre `--warning-bg` |
| Quadro do suporte | fundo `--card`, borda `--border`, texto `--foreground` |
| Quadro do suporte no fim das tentativas | fundo `--destructive-bg`, borda `--destructive-border` |
| Link do e-mail | `--primary-ink`, o texto da marca (o `--primary` da run2biz dava 4.15:1 sobre o `--destructive-bg` no claro; com o `--primary-ink`, 4.77:1) (decidido em 21/12/2026), sublinhado no hover; foco com contorno de 2px em `--ring`, afastado 2px |
| Botão de tentar bloqueado | `--disabled-bg`, `--disabled-border`, `--disabled-text` |
| Tela cheia | fundo `--background`, altura mínima da tela |

**Tipografia**

- Título: 24px, linha de 32px, peso 600 (`text-2xl font-semibold`, o mesmo que `text-title-1`), quebra equilibrada.
- Texto: 14px (`text-body`) com linha relaxada (`leading-relaxed`).
- Aviso da tentativa e quadro do suporte: `text-body` (14px); e-mail em peso 500.
- Linha do código e Copiar: 12px (`text-body-sm`).

**Tempos e limites**

| O quê | Valor |
|---|---|
| Tentativas no erro do sistema | até 3 |
| Espera entre tentativas | 5s, depois 15s (a última se repete) |
| Primeira tentativa | sem espera |
| Sem conexão | tenta sozinha com a mesma espera, sem limite; volta quando a rede volta |
| Manutenção | não tenta sozinha; sem limite, com a mesma espera entre falhas |
| "Copiado" | 2s |

## Conteúdo

Textos padrão (todos podem ser trocados, um a um, ou o título e o texto de uma vez):

| Tipo | Título | Texto |
|---|---|---|
| `not-found` | Não encontramos esta página | O endereço pode ter mudado, ou o item foi excluído. Confira o link ou volte para o início. |
| `forbidden` | Você não tem acesso a esta área | Seu perfil não inclui {área}. Peça acesso a quem administra o seu grupo. (a área vem do produto) |
| `server-error` | Algo deu errado do nosso lado | Não foi possível carregar esta página. Tente de novo em alguns instantes. |
| `offline` | Sem conexão com a internet | Confira sua rede. Assim que ela voltar, a página carrega sozinha. |
| `maintenance` | O {produto} está em manutenção | Em duas linhas: "Previsão de volta: {horário}." e embaixo "Você não precisa fazer nada, é só voltar depois." |
| `session-expired` | Sua sessão expirou | Por segurança, você saiu depois de um tempo sem atividade. Entre de novo para continuar. |

- **O título diz o que houve**, em linguagem clara, sem código e sem "Erro!".
- **O texto diz o que fazer.** Frases curtas, português claro, sem travessão e sem caixa alta.
- **Troque o texto pelo do produto** quando o destino é mais claro: "volte para a fila" no ITSM, no lugar de "volte para o início".
- **A previsão da manutenção** vem do produto: uma data vira o horário (e o dia, se não for hoje); um texto aparece como veio. Sem previsão, fica só a segunda linha.

## Posição

- **Ações:** secundária antes, principal por último, à direita, centralizadas sob o texto (regra do DS). Uma só principal.
- **"Pedir acesso"** (sem permissão) só aparece quando o produto informa o destino (um endereço ou uma ação).
- **"Voltar ao início"** e **"Ir para o início"** vão para o início do produto (padrão "/"). **"Voltar"** volta no histórico do navegador, ou faz o que o produto definir. **"Entrar de novo"** vai para a entrada do produto (padrão: recarregar a página).

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Parado | Ações disponíveis | A tela aparece |
| Tentando | O botão mostra "Tentando…" com o carregando do Button e não aceita outro clique; "Voltar ao início" segue ativo | A pessoa clicou em tentar, ou a tentativa sozinha começou (sem conexão) |
| Esperando | Aviso "Ainda não funcionou. Tentativa 2 de 3." (fundo de atenção claro) e o botão bloqueado com a contagem "Tentar de novo em 5s" | Uma tentativa do erro do sistema falhou |
| Fim das tentativas | Título "O problema continua", texto "Tentamos 3 vezes e a página não carregou. O problema está do nosso lado, e o suporte precisa saber.", quadro do suporte em destaque (fundo e contorno de erro claros, texto "Avise o suporte: escreva para..."), "Tentar novamente" vira Secundário (continua disponível) e "Voltar ao início" vira o Primário | A última tentativa falhou |
| Tentando sozinha | Linha "Tentando de novo em 8s…" embaixo do texto, e "Tentar agora" sempre ativo | Sem conexão |

## Várias tentativas

Regra da UX (2026-12-16):

- **Erro do sistema:** até 3 tentativas. Depois de cada falha, uma espera, cada uma maior: 5s e depois 15s (a última se repete). Na espera, o botão fica bloqueado com a contagem. A primeira tentativa, logo que a tela aparece, não espera.
- **A contagem das tentativas** é das que a pessoa faz na tela; a falha que abriu a tela não conta. "Tentativa 2 de 3" aparece depois da primeira falha e diz qual é a próxima.
- **O protocolo mostrado é sempre o da última tentativa.** O produto atualiza o protocolo, o código e o horário a cada falha.
- **Sem conexão:** tenta sozinha, com a mesma espera crescente, e começa a contar quando a tela aparece. Volta sozinha quando a rede volta (evento `online` do navegador) e mantém "Tentar agora". Sem limite de tentativas.
- **Manutenção:** não tenta sozinha antes da previsão. "Tentar novamente" segue a mesma espera crescente entre falhas, sem limite e sem o aviso da tentativa.
- **Sucesso:** a tentativa do produto deu certo. O produto tira a tela e mostra o conteúdo. Falha é a tentativa dar erro. Sem tentativa definida pelo produto, tentar recarrega a página.
- Os números (3, 5s, 15s) podem ser trocados; o padrão do DS é este.

## Comportamento

- **Foco:** ao aparecer, o foco vai para o título (ligado por padrão), que é o que o leitor de tela anuncia primeiro. O título não entra no Tab.
- **Teclado:** Tab passa pelas ações, pelo link do e-mail e pelo Copiar, nesta ordem. Enquanto tenta e enquanto espera, o botão de tentar continua no Tab (bloqueado, `aria-disabled`), e o foco não se perde.
- **Copiar:** copia "Código · Protocolo · horário" numa linha. O botão mostra "Copiado" por 2s.
- **Movimento:** só o que já existe, o carregando do Button e a contagem. Nenhuma animação em repetição, nenhum tremor. Com movimento reduzido, o anel do Button para de girar.

## Responsivo

- **Abaixo de 768 (celular):** as ações empilham na largura do texto, com a **principal em cima** (regra do rodapé do Dialog e do Responsive Dialog), com 44px de altura para o dedo. A partir de 768, ficam em fila, com a principal por último, à direita. Empilhadas, o Tab segue a tela: passa primeiro pela principal, em cima, e depois pelas de baixo (decidido em 21/12/2026).
- O texto e o quadro do suporte ocupam a largura toda, até 440px. O e-mail quebra só quando não cabe na linha.
- Margem lateral de 16px no celular e de 32px a partir de 768.

## Acessibilidade

- **O título vira o foco e o anúncio ao aparecer.** A tela é uma região com o nome do título (`aria-labelledby`).
- **Uma região `aria-live="polite"`** anuncia: "Tentando…", o início da espera ("Ainda não funcionou. Tentativa 2 de 3. Você pode tentar de novo em 5 segundos."), o fim da espera ("Você já pode tentar de novo."), o fim das tentativas e o "Copiado". **A contagem de cada segundo nunca é anunciada:** ela fica fora do nome acessível do botão, que continua "Tentar de novo".
- O aviso visível "Ainda não funcionou" não é região viva, para não anunciar duas vezes.
- O nome acessível do Copiar é "Copiar código, protocolo e horário": começa pelo texto visível.
- O ícone do topo é decorativo (`aria-hidden`): o título já diz o que houve. Cor nunca é o único sinal.
- Contraste: título em `foreground`, texto em `muted-foreground`, aviso em `warning-ink` sobre `warning-bg`, quadro do fim em `destructive-bg`; todos com AA nos dois temas.

## O que é fixo e o que o produto preenche

Este é um bloco ([`blocos.md`](../blocos.md)). O contrato completo está em [`contratos/exception-state.schema.json`](../contratos/exception-state.schema.json).

**Fixo:** os seis tipos, com o ícone, a cor e as ações de cada um; onde cada tipo aparece por padrão; a ordem das ações (secundária antes, a principal por último); as regras de várias tentativas; e as medidas e o visual.

**O produto preenche:**

| Espaço | O que leva | Obrigatório | Formato | Sem o dado |
|---|---|---|---|---|
| `tipo` | Qual dos seis tipos | Sim | um dos identificadores de Variantes | |
| `onde` | Dentro do conteúdo ou tela cheia | Não | `inline` ou `fullscreen` | O padrão do tipo |
| `textos` | O título e o texto | Não | um a um, ou os dois de uma vez | Os textos de "Conteúdo" |
| `area` | A área que falta (sem permissão) | Não | texto | O texto padrão sem a área |
| `produto` | O nome do produto (manutenção) | Não | texto | |
| `previsao` | A previsão de volta (manutenção) | Não | data e hora, ou texto | Só a segunda linha |
| `suporte` | Protocolo, código, horário e e-mail do suporte (erro do sistema) | Não | atualizados a cada falha | O quadro do suporte sem o dado |
| `acoes` | O destino de Voltar, Início, Pedir acesso, Entrar de novo e da tentativa | Não | endereço ou ação do produto | Voltar usa o histórico; Início vai para "/"; Pedir acesso não aparece; Entrar de novo e tentar recarregam a página |
| `tentativas` | Outros números de tentativa e espera | Não | máximo e esperas em segundos | 3 tentativas, 5s e 15s |

**Quando falta um dado:** sem destino, "Pedir acesso" não aparece. Sem previsão, a manutenção mostra só a segunda linha. Sem tentativa definida, tentar recarrega a página.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Algo deu errado do nosso lado" no título e o código embaixo das ações | "Erro 500" no título |
| Exception State dentro da área de conteúdo, com o cabeçalho visível, para não encontrado, sem permissão e erro | Tela cheia que esconde o cabeçalho num 404 |
| Espera com contagem entre as tentativas | "Tentar novamente" que dispara de novo a cada clique, sem limite |
| Suporte em destaque e "Voltar ao início" como principal depois da 3ª falha | O mesmo botão principal de tentar para sempre |
| "Pedir acesso" só quando o produto tem para onde mandar | "Pedir acesso" que não leva a lugar nenhum |
| Alert na seção quando só um bloco falhou | Exception State tomando a página por causa de um card |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/exception-state.tsx`. Exporta `ExceptionState`. As tentativas ficam no hook `useRetry`, em `registry/cit/hooks/use-retry.ts`. Prancha da vitrine: 06.

| Prop | Parte da regra |
|---|---|
| `kind` | o tipo |
| `layout` | `inline` ou `fullscreen` (padrão pelo tipo) |
| `brand` | a marca do produto na tela cheia |
| `icon`, `media` | troca o ícone; troca o círculo inteiro pela ilustração, que é do produto (o @cit não traz nenhuma) |
| `title`, `description`, `labels` | troca o título e o texto de uma vez, ou cada texto |
| `headingLevel` | 1 (padrão) ou 2 |
| `autoFocus` | foco no título ao aparecer (padrão ligado) |
| `code`, `protocol`, `occurredAt` | a linha do código técnico |
| `supportEmail` | liga o quadro do suporte |
| `resource`, `productName`, `expectedBackAt` | a área do `forbidden`, o produto e a previsão do `maintenance` |
| `homeHref` (padrão "/"), `onHome` | "Voltar ao início" e "Ir para o início" |
| `onBack` | "Voltar" (sem ela, o histórico do navegador) |
| `requestAccessHref`, `onRequestAccess` | ligam o "Pedir acesso" |
| `signInHref`, `onSignIn` | "Entrar de novo" (padrão: recarregar) |
| `onRetry` | a tentativa; resolver é sucesso, lançar ou rejeitar é falha |
| `maxAttempts` (padrão 3), `retryDelays` (padrão `[5000, 15000]`, em ms) | os números das tentativas |
| `locale` | o idioma das datas |

```tsx
<ExceptionState
  kind="server-error"
  code={500}
  protocol="9C07-5A3F"
  occurredAt={new Date()}
  supportEmail="suporte@cliente.com.br"
  onRetry={recarregar}
/>
```

## O que muda no código

Nada pendente.
