#!/usr/bin/env python3
"""Gera as páginas em markdown de um produto para o ARK.

O conteúdo descritivo vai em páginas markdown, uma por seção, para a busca e a IA do ARK
enxergarem; só a parte interativa (demo, calculadora) fica em HTML.

Entrada: um arquivo JSON com o produto (formato em references/formato-dos-dados.md). Pode ser
um objeto só ou uma lista de produtos; com lista, informe --produto <matrizId>.

Saída: <pasta>/<slug>.md, uma por página, com um cabeçalho na primeira linha
(<!-- ark: {...} -->) dizendo título, slug, página-mãe, visibilidade e perfis. Quem sobe é o
MCP do ARK; o cabeçalho não vai no corpo da página.

Uso:
  python3 -I gerar-paginas-md.py --dados produto.json --saida pasta --espaco slug-do-espaco \
      [--produto matrizId] [--banner url] [--perfis-preco id1,id2,id3]
"""
import argparse, json, os, re, sys

ap = argparse.ArgumentParser(description="Gera as páginas markdown de um produto para o ARK.")
ap.add_argument("--dados", required=True, help="arquivo JSON com o produto (ou lista de produtos)")
ap.add_argument("--saida", required=True, help="pasta onde os .md são escritos")
ap.add_argument("--espaco", required=True, help="slug do espaço do produto no ARK")
ap.add_argument("--produto", help="matrizId do produto, quando o JSON é uma lista")
ap.add_argument("--banner", default="", help="URL do banner devolvida pelo upload_media")
ap.add_argument("--perfis-preco", default="", help="ids dos perfis que veem preço, separados por vírgula")
ap.add_argument("--pm", help="PM responsável confirmado com o PX, como 'Nome <email>' (padrão: dados.po)")
ap.add_argument("--categoria", help="categoria confirmada com o PX (obrigatória se dados.categoria e detalhe.categoria divergirem)")
ap.add_argument("--px", help="PX responsável confirmado, como 'Nome <email>' (padrão: detalhe.ux)")
ap.add_argument("--status", help="status confirmado com o PX (padrão: dados.status ou detalhe.status)")
ap.add_argument("--versao", help="versão confirmada com o PX (obrigatória se dados.versao e detalhe.versao divergirem)")
a = ap.parse_args()

with open(a.dados, encoding="utf-8") as f:
    dados = json.load(f)
if isinstance(dados, list):
    if not a.produto:
        sys.exit("O JSON é uma lista: informe --produto <matrizId>.")
    p = next((x for x in dados if x.get("matrizId") == a.produto), None)
    if p is None:
        sys.exit(f"Produto '{a.produto}' não está no arquivo.")
else:
    p = dados

d = p.get("detalhe") or p
cfg = p.get("dados") or {}
nome = d.get("nome") or p.get("nome")
if not nome:
    sys.exit("O produto não tem nome (detalhe.nome).")
perfis = [x.strip() for x in a.perfis_preco.split(",") if x.strip()]


def unico(campo, informado):
    """Valor confirmado: o informado na linha de comando, ou o dos dados quando não há divergência."""
    v1, v2 = str(cfg.get(campo) or "").strip(), str(d.get(campo) or "").strip()
    if informado:
        return informado
    if v1 and v2 and v1 != v2:
        sys.exit(f"dados.{campo} ({v1}) e detalhe.{campo} ({v2}) divergem. Pergunte ao PX qual vale "
                 f"e passe --{campo} <valor>.")
    return v1 or v2


versao = unico("versao", a.versao)
categoria = unico("categoria", a.categoria)
status = a.status or str(cfg.get("status") or d.get("status") or "").strip()
po = cfg.get("po") or {}
pm = a.pm or (f"{po.get('nome', '')} <{po.get('email', '')}>" if po.get("nome") else str(d.get("po") or "").strip())
px = a.px or str(d.get("ux") or "").strip()
for rotulo, valor, flag in (("PM", pm, "--pm"), ("PX", px, "--px"), ("status", status, "--status")):
    if not valor or re.search(r"a definir", valor, re.I):
        sys.exit(f"{rotulo} está '{valor or 'vazio'}'. Pergunte ao PX e passe {flag} <valor>.")
for rotulo, informado, valor in (("PM", a.pm, pm), ("PX", a.px, px), ("status", a.status, status)):
    if not informado:
        print(f"[ark-md] {rotulo} usado: '{valor}'. Confirme com o PX.")
if not re.search(r"lan[cç]ad|dispon[ií]vel|venda|ativo|produ[cç][aã]o|melhoria", status, re.I):
    print(f"[ark-md] atenção: status '{status}' não parece de venda e vai na Visão geral, que é pública.")
print("[ark-md] PM e PX (nome e e-mail) vão na Visão geral, que é pública: confirme que podem aparecer sem login.")
espaco = a.espaco
os.makedirs(a.saida, exist_ok=True)
escritas = []
TRAVESSAO = re.compile("[—–]")


def lista(itens):
    return "\n".join(f"- {i}" for i in itens or [])


def pagina(slug, titulo, corpo, mae="produto", visibilidade="public", descricao=""):
    meta = {"slug": slug, "title": titulo, "parentSlug": mae, "visibility": visibilidade,
            "viewProfileIds": perfis if visibilidade == "restricted" else [], "description": descricao}
    with open(os.path.join(a.saida, f"{slug}.md"), "w", encoding="utf-8") as f:
        f.write(f"<!-- ark: {json.dumps(meta, ensure_ascii=False)} -->\n" + corpo.strip() + "\n")
    escritas.append(f"{slug}.md")


topo = f"![{nome}]({a.banner})\n\n" if a.banner else ""
pagina("produto", "Conheça o produto", f"""
{topo}# {nome}

> {d.get("tagline", "")}

{d.get("oQueE", "")}

## Para quem é

{d.get("publicoAlvo", "")}

## Por que o {nome}

{lista(d.get("diferencial"))}

## Nesta seção

<!-- Só páginas públicas: as restritas aparecem na lateral para quem tem acesso. -->

- [Visão geral](/{espaco}/visao-geral): o que é, como funciona e o problema que resolve
- [Impacto e cases](/{espaco}/impacto-e-cases): resultados medidos em clientes
- [Funcionalidades e escopo](/{espaco}/funcionalidades-e-escopo): o que o produto faz, em detalhe
- [Integrações](/{espaco}/integracoes): com o que ele conversa
""", mae=None, descricao=d.get("tagline", ""))

pagina("visao-geral", "Visão geral", f"""
## O que é

{d.get("oQueE", "")}

## Como funciona

{d.get("comoFunciona", "")}

<!-- A IA do {nome}: escrever à mão (regra em SKILL.md, seção 3). -->

## O problema que resolve

{d.get("oQueFaz", "")}

## Benefícios

{lista(d.get("beneficios"))}

## Ficha

| | |
|---|---|
| Categoria | {categoria} |
| Segmento | {d.get("segmento", "")} |
| Mercado-alvo | {d.get("mercadoAlvo", "")} |
| Público-alvo | {d.get("publicoAlvo", "")} |
| Versão | {versao} (anterior: {d.get("versaoAnterior", "")}) |
| Status | {status} |
| PM responsável | {pm} |
| PX responsável | {px} |
| Usa IA | {"Sim" if d.get("temIA") else "Não"} |
""", descricao=f"O que é o {nome}, como funciona e o problema que resolve.")

cases = []
for c in d.get("cases") or []:
    met = "\n".join(f"| {m['label']} | **{m['valor']}** |" for m in c.get("metricas") or [])
    cases.append(f"""### {c.get("cliente", "")}

*{c.get("segmento", "")}*

**Desafio.** {c.get("problema", "")}

**O que foi feito.** {c.get("resultado", "")}

| Indicador | Resultado |
|---|---|
{met}""")
pagina("impacto-e-cases", "Impacto e cases", f"""
## Impacto

{lista(d.get("impactoValor"))}

## Cases

{(chr(10)*2).join(cases) if cases else "Ainda sem cases publicados."}
""", descricao=f"Resultados do {nome} em clientes.")

pagina("funcionalidades-e-escopo", "Funcionalidades e escopo", f"""
## Funcionalidades

{lista(d.get("funcionalidades"))}

## Requisitos funcionais

{lista(d.get("requisitosFuncionais"))}

## Requisitos não funcionais

{lista(d.get("requisitosNaoFuncionais"))}
""", descricao=f"O que o {nome} faz, em detalhe.")

DIRECAO = {"bidirecional": "Ida e volta", "entrada": "Entrada", "saida": "Saída"}
linhas = "\n".join(
    f"| {i['nome']} | {i.get('categoria', '')} | {i.get('descricao', '')} | {DIRECAO.get(i.get('direcao'), i.get('direcao', ''))} | {'Ativa' if i.get('status') == 'ativa' else i.get('status', '')} |"
    for i in d.get("integracoes") or [])
pagina("integracoes", "Integrações", f"""
| Integração | Categoria | O que faz | Direção | Situação |
|---|---|---|---|---|
{linhas}
""", descricao=f"Sistemas e modelos com que o {nome} se integra.")

planos = []
for pl in cfg.get("planos") or []:
    planos.append(f"""### {pl['nome']}{" (mais indicado)" if pl.get("destaque") else ""}

**{pl.get("preco", "")}** · {pl.get("complemento", "")}

Para: {pl.get("publicoAlvo", "")}

{lista((pl.get("funcionalidades") or []) + (pl.get("limitacoes") or []))}""")


def celula(v):
    if v is True:
        return "Sim"
    if v is False:
        return "Não"
    return str(v).replace("|", "\\|")


compare = []
nomes_planos = [pl["nome"] for pl in cfg.get("planos") or []]
for cat in cfg.get("compare") or []:
    cab = "| Recurso | " + " | ".join(celula(n) for n in nomes_planos) + " |"
    sep = "|---|" + "---|" * len(nomes_planos)
    rows = []
    for r in cat.get("rows") or []:
        vals = list(r.get("valores") or [])
        vals += [""] * (len(nomes_planos) - len(vals))
        rows.append(f"| {celula(r.get('nome', ''))} | " +" | ".join(celula(v) for v in vals[:len(nomes_planos)]) + " |")
    compare.append(f"### {cat.get('nome', '')}\n\n{cab}\n{sep}\n" + "\n".join(rows))
secao_compare = ("## Compare recursos\n\n" + (chr(10) * 2).join(compare)) if compare else ""
aviso_compare = ("A seção \"Compare recursos\", no fim, mostra plano a plano o que cada recurso inclui." if compare
                 else "A comparação de recursos plano a plano entra numa seção \"Compare recursos\" quando esses dados estiverem disponíveis.")
nota = f"> {cfg['nota']}" if cfg.get("nota") else ""

if planos:
    pagina("planos-e-precos", "Planos e matriz de ofertas", f"""
> [!note]
> Página restrita aos perfis que veem preço.

Esta é a matriz de ofertas do {nome}: os planos, o preço de venda de cada um e o que cada plano inclui. {aviso_compare}

Modelo de cobrança: **{cfg.get("modeloCobranca", "")}** · Contratação: **{cfg.get("modalidadeContratacao", "")}**

{(chr(10)*2).join(planos)}

{secao_compare}

{nota}
""", visibilidade="restricted", descricao=f"Planos, preços e matriz de ofertas do {nome}.")

print(f"[ark-md] {a.saida}: " + ", ".join(escritas))
if planos and not perfis:
    print("[ark-md] atenção: planos-e-precos.md saiu restrita sem perfis. Passe --perfis-preco.")
for arq in escritas:
    with open(os.path.join(a.saida, arq), encoding="utf-8") as f:
        n = len(TRAVESSAO.findall(f.read()))
    if n:
        print(f"[ark-md] {arq}: {n} travessão(ões) vindos dos dados. Troque antes de subir.")
