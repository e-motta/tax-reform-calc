# IVA transition

A small calculator for Brazil's consumption-tax reform. It compares the taxes on one supply today — ICMS, PIS, COFINS, and IPI where a ruleset actually sets a rate — with CBS, IBS and the Imposto Seletivo, for every year from 2026 to 2033.

It is public at [iva.eduardomotta.dev](https://iva.eduardomotta.dev). The page and the API are the same origin. OpenAPI is at `/docs`.

Eduardo de Moraes, a tax lawyer who now works as a senior backend engineer, keeps the rates in versioned YAML and the arithmetic in a pure function. The point of the split is that a hiring manager can read the rule, and a later job can rerun it, without either one living inside a view.

## The page

English is the default. Portuguese is a toggle, and so is a dark theme. The heading is the comparison: ICMS, PIS and COFINS as muted chips, then IVA, which is CBS plus IBS. A quiet line under the heading shows when the rules were last updated, from the same date the API reports. The yellow note states that CBS, the new IBS rates and the selective tax start on 1 March 2027, that the CBS and IBS reference rates are estimates, names the pair the arithmetic uses, and says the TCU figure is not used.

Standard goods, São Paulo to São Paulo, Lucro Real, R$ 1,000 net.

![Desktop, English, 2033 against today](docs/images/desktop-en.png)

![Desktop, Portuguese](docs/images/desktop-pt.png)

![Mobile, English](docs/images/mobile-en.png)

![Mobile, Portuguese](docs/images/mobile-pt.png)

## What the reform does

[Constitutional Amendment 132/2023](https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm) replaces five consumption taxes with two value-added taxes and a selective tax:

| Today | From the reform |
| --- | --- |
| PIS and COFINS (federal) | CBS, federal |
| ICMS (state) and ISS (municipal) | IBS, shared by states and municipalities |
| IPI, except a residue for the Manaus Free Zone | mostly extinguished on 1 March 2027 |
| — | Imposto Seletivo, on listed goods and services, from 1 March 2027 |

The replacement is a transition, not a flip. Complementary Law [214/2025](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm) sets the test rates and the phase-out.

| Year | What the statute does |
| --- | --- |
| 2026 | CBS 0.9% and state IBS 0.1%. Offset against PIS/COFINS, or waived if the accessory obligations are met. No extra burden. PIS, COFINS, ICMS and ISS stay. |
| 2027 | From 1 March 2027, PIS, COFINS and IPI end. CBS is 10.4%: the 10.5% reference fixed by Senate Resolution 61/2026, minus 0.1 percentage point (LC 214/2025, art. 347). IBS is 0.05% state plus 0.05% municipal. The selective tax starts. ICMS and ISS stay at full rate. January and February 2027 stay on the 2026 rules. |
| 2028 | Same statutory shape as 2027. The Senate has not fixed the 2028 CBS reference, so the estimate is the latest official one: 10.5% from Resolution 61/2026, minus 0.1 percentage point, which is 10.4%, and it stays marked as an estimate. |
| 2029–2032 | ICMS and ISS fall to 90%, 80%, 70%, then 60% of the rate in force on 31 December 2028. IBS is phased in against the 18.70% estimate. CBS is at the 10.5% reference, held as an estimate. |
| 2033 | ICMS and ISS are gone. CBS is at the 10.5% reference and IBS at the 18.70% estimate. Both are still estimates. |

The Senate fixed the 2027 CBS reference at 10.5% in Resolution 61 of 10 December 2026, published in the DOU on 11 December 2026. Later years are still estimates. The page says so, in the yellow note, and it shows the date.

On 21 December 2026, [STF Minister Dias Toffoli homologated](https://noticias.stf.jus.br/postsnoticias/reforma-tributaria-stf-convoca-sessao-extraordinaria-para-analisar-acordo-que-adia-cobranca-de-novos-tributos/) the agreement in ADIs 8053 and 8071 between the Union, the CGIBS and the confederations CNI, CNA, CNC, CNT and CNS. Collection of CBS, the new IBS rates and the selective tax starts on 1 March 2027, not 1 January. The postponement is exceptional, one-off and cannot be extended, and it does not move the other milestones of the constitutional schedule. January and February 2027 remain a test and adaptation period under the 2026 rules: PIS/Pasep, Cofins, IPI and IOF-Seguros stay due in full through 28 February 2027, alongside ICMS and ISS. The decision has immediate, binding, general effect. On the night of 21 December 2026, Justice Flávio Dino requested a destaque in the extraordinary virtual plenary session, when the vote stood at 3–0 for homologation (Dias Toffoli, Luiz Fux and André Mendonça). The destaque interrupts the virtual session and sends the referendum to the physical plenary, where voting restarts from zero on a date to be scheduled by STF President Edson Fachin; no date has been set ([Valor Econômico](https://valor.globo.com/legislacao/noticia/2026/12/21/toffoli-e-fux-votam-para-validar-acordo-que-adia-implementacao-da-reforma-tributaria.ghtml)). Toffoli's decision postponing the start to 1 March 2027 remains in immediate effect. The homologation does not treat the postponed rules as unconstitutional and it does not decide the merits. The rates in this tool are unchanged. The 2027 column is the regime from 1 March; it does not describe January and February.

## What you can ask it

A category (not an NCM or NBS code yet), an origin state, a destination state, Lucro Real or Lucro Presumido, and a price. Simples Nacional is rejected on purpose: the unified schedule is a different table, and the 2026 test rates do not apply to it.

The price is what the supplier keeps before consumption taxes.

- ICMS, ISS, PIS and COFINS are inside the price. The invoice is grossed up so the supplier still keeps that amount. PIS and COFINS are charged on the invoice after ICMS and ISS are taken out (STF Topic 69, and Topic 118 for ISS).
- CBS and IBS do not tax themselves, and through 2032 they also ignore ICMS, ISS, PIS and COFINS ([LC 214/2025, art. 12, § 2º](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm)). On this price basis their base is the net price, so they are added on top.
- An interstate sale of goods to a final consumer bears the destination state's modal ICMS. The origin keeps the interstate rate from [Senate Resolution 22/1989](https://www.planalto.gov.br/ccivil_03/congresso/rsf/rsf22-89.htm) (7% or 12%). The destination keeps the difference, the DIFAL. The 4% rate for imported goods is not applied.

The number on the card is the effective rate: tax divided by what the customer pays. A nominal 29.20% charged on top of the price is not 29.20% of the price. Both figures are on the page.

This is the tax debited on one supply. It is not the net burden of a firm that credits tax on its inputs, under the old non-cumulative PIS/COFINS or under the new VAT.

## Where the numbers come from

`rules/2026-12-30/` is the ruleset. Each rate has a citation. The directory name is the version, and it matches `as_of` in `manifest.yaml`. The earlier rulesets, `rules/2026-12-22/`, `rules/2026-12-21/`, `rules/2026-12-11/` and `rules/2026-11-13/`, stay in the tree.

For 2027 the CBS reference is official. [Senate Resolution 61 of 10 December 2026](https://legis.senado.leg.br/norma/44612226/publicacao/44616287), published in the DOU on 11 December 2026 (Seção 1, nº 233, page 4), fixes it at **10.5%**. LC 214/2025, art. 347, then reduces the rate charged in 2027 and 2028 by 0.1 percentage point, so the 2027 standard CBS rate in this tool is **10.4%**. [Agência Senado](https://www12.senado.leg.br/noticias/materias/2026/12/09/senado-fixa-em-10-5-a-aliquota-de-referencia-da-cbs-novo-tributo-para-2027) states that standard rate directly. The resolution also sets a 39.7% redutor for purchases by the direct public administration, autarquias and public foundations. That redutor is not modelled: the customer here is a final consumer. The bill page is [PRS 76/2026](https://www25.senado.leg.br/web/atividade/materias/-/materia/176876); a text mirror is on [LegisWeb](https://www.legisweb.com.br/legislacao/?id=505934).

From 2028 the Senate has not fixed the year's CBS reference. The estimate is the latest official one, the **10.5%** fixed for 2027, because that is the best published reference. 2028 CBS is that 10.5% minus 0.1 percentage point, so **10.4%**, and it stays marked as an estimate. From 2029 the CBS estimate is the full **10.5%**.

The IBS reference is still **18.70%**. [Resolução CGIBS nº 14, de 29 de julho de 2026](https://www.cgibs.gov.br/upload/arquivos/202607/31144942-resoluc-ao-cgibs-n-14-de-29-de-julho-de-2026-proposta-percentual-ibs-cgibs-2027.pdf) adopts that premise in its annex (quadro 2, and 18.70% in the calculation memory), in line with projections from the Secretaria Extraordinária da Reforma Tributária. Nothing newer replaced it: RSF 61/2026 fixes only the CBS, the [Agência Senado account of 9 December 2026](https://www12.senado.leg.br/noticias/materias/2026/12/09/senado-fixa-em-10-5-a-aliquota-de-referencia-da-cbs-novo-tributo-para-2027) does not set an IBS reference, and the TCU figure has no paired IBS rate. The combined **29.20%** is the sum of 10.5% and 18.70%. It is an estimate, not a rate the Senate has fixed.

- The [TCU calculation of 28 October 2026](https://portal.tcu.gov.br/imprensa/noticias/tcu-calcula-aliquota-de-referencia-de-113-para-novo-tributo-sobre-consumo): a CBS reference of **11.3%**, sent to the Senate. The Senate fixed 2027 at 10.5%, below that figure, and later years use that 10.5% rather than 11.3%. There is no IBS rate beside the TCU number. It is shown in the note and **not used in the arithmetic**.

The 26.5% figure in the statute is a review cap ([LC 214/2025, art. 475, § 11](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm)), not the rate.

Selective-tax rates for 2027 come from [Provisional Measure 1.399 of 4 November 2026](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/mpv/mpv1399.htm). The tax starts on 1 March 2027. Later years keep that rate and are marked as a holding assumption. The statute still requires an escalation for drinks and tobacco from 2029 to 2033, and that escalation has no published number.

Modal ICMS rates are the general rate in each state's statute, with the poverty-fund surcharge only where it is part of that general rule (Rio de Janeiro and Sergipe). A product rate, a fuel rate, or a municipal ISS table is a later version.

For Sergipe, [Lei Estadual nº 10.084/2026](https://iose.se.gov.br/apifront/portal/edicoes/publicacoes_ver_conteudo/359072), sanctioned on 29 December 2026, raises the general internal ICMS rate from 19% to 20.5% on 1 April 2027. [Lei Estadual nº 10.083/2026](https://iose.se.gov.br/apifront/portal/edicoes/publicacoes_ver_conteudo/359070), also sanctioned on 29 December 2026, defines the goods and services subject to the 1% poverty fund surcharge (Fecoep): NCM chapters 6 through 97 and interstate freight services, with exclusions for fuels, natural gas, electricity, communications, collective transport, essential items, cesta básica, school materials, and goods subject to the 2-point surcharge. This surcharge list satisfies the requirement from [STF ADI 7972](https://noticias.stf.jus.br/postsnoticias/stf-invalida-regras-de-sergipe-sobre-adicional-de-icms-para-combate-a-pobreza/). Lei 10.083 enters into force on 29 December 2026; Lei 10.084 produces effects from 1 April 2027. The 2027 column shows the 20.5% rate for Sergipe because it applies for most of the year; 2026 uses 19%.

Adding a ruleset is a new directory. The loader takes the latest name, or `RULES_VERSION`.

## How the code is shaped

```mermaid
flowchart LR
  browser[Browser]
  caddy[Caddy on the finance VM]
  api[FastAPI]
  yaml[rules/YYYY-MM-DD]
  calc[calculate]
  browser --> caddy --> api
  api --> yaml
  api --> calc
  yaml --> calc
```

`calculate` in `app/engine/calculate.py` reads a request and a `RuleSet` and returns a result. It does not touch the clock, the disk, or the network. The HTTP layer in `app/api.py` only translates status codes. The tests call `calculate` directly.

A batch rerun, when it exists, should be an OCI Queue consumer. Not Kafka. The message shape is already `RecalculationCommand` in `app/engine/recalculate.py`: the same request, plus the rules version the job was priced with. The worker calls `apply`, which calls `calculate`. v1 does not publish or consume anything.

```mermaid
flowchart LR
  queue[OCI Queue]
  worker[Worker, not built]
  calc[calculate]
  queue -.-> worker -.-> calc
```

On the VM the finance Caddy keeps ports 80 and 443. This service is a second Compose project. Caddy reaches it by name on a shared Docker network. Details, including the Squarespace record and the fact that a finance deploy rewrites its own Caddyfile, are in [docs/deploy-oci.md](docs/deploy-oci.md).

```mermaid
flowchart TB
  subgraph vm [OCI VM]
    caddy[Caddy :443]
    finance[finance app]
    iva[iva-app :8000]
    caddy --> finance
    caddy --> iva
  end
  dns[Squarespace A record iva]
  ghcr[GHCR image]
  dns --> caddy
  ghcr --> iva
```

## Run it locally

Python 3.12, then:

```bash
uv sync --extra dev
uv run ruff check app scripts
uv run ruff format --check app scripts
uv run pytest
uv run fastapi dev app/main.py
```

The dev server is at `http://127.0.0.1:8000`. `/docs` is the OpenAPI UI.

Docker, from a checkout that already has `uv.lock`:

```bash
docker compose up --build
```

That publishes `127.0.0.1:8000` only. It does not start Caddy and it does not need a database.

## Tests

`app/tests` covers the gross-up identity (the customer price minus the tax is the net price, in every year), the interstate split, the 2026 offset, the 2027 rate cut, the 2029–2033 phase-out, the 60% and 30% reductions, the selective-tax rates, the Simples refusal, the YAML citations, and the batch command. A ruleset that drops a citation or breaks `2026` through `2033` fails at load.

## Roadmap

- **Batch recalculation on OCI Queue.** The command and the pure function are in place. A worker would pull messages, call `apply`, and store results. No broker is wired up now, and it should not be Kafka.
- **NCM and NBS.** Categories are illustrative. A real classification table replaces them without changing `calculate`'s contract.
- **Simples Nacional**, from Complementary Law 123/2006, including the rule that the 2026 test rates do not apply.
- **Credits.** A chain of supplies, so the figure can be the net VAT instead of the debit on one sale.
- **The Manaus IPI residue**, and selective-tax escalation once a number is published for 2029–2033.
- **Municipal ISS**, in place of the 5% scenario rate.
