"""FastAPI application. The UI and the API share this origin."""

from pathlib import Path

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from app.api import router
from app.engine.loader import load_rules

OPENAPI_DESCRIPTION = """
Compare today's Brazilian consumption taxes with the dual VAT introduced by
EC 132/2023 and regulated by Complementary Law 214/2025.

The calculator covers ICMS, PIS, COFINS and, where a ruleset sets a rate, IPI,
against CBS, IBS and the selective tax, for each year from 2026 to 2033.
Rates live in versioned YAML under `rules/`, with a citation and an as-of
date. From 2028 the CBS reference, and from 2029 the IBS reference, are
estimates and are labelled as such. The 2027 CBS rate is statutory:
10.4%, the 10.5% reference in Senate Resolution 61/2026 minus 0.1
percentage point. On 21 December 2026 the STF homologated an agreement
in ADIs 8053 and 8071 that moves the start of CBS, the new IBS rates and
the selective tax from 1 January 2027 to 1 March 2027. January and
February 2027 stay on the 2026 rules. The homologation has immediate
effect. After a destaque by Justice Flávio Dino on the night of
21 December 2026, the plenary referendum moved to the physical plenary,
with no date set. The annual figures are unchanged and describe the
regime from 1 March.

For Sergipe, Lei 10.084/2026 raises the general internal ICMS rate from
19% to 20.5% on 1 April 2027. Lei 10.083/2026 defines the goods and
services subject to the 1% poverty fund surcharge (Fecoep). The 2027
column shows the 20.5% rate for Sergipe. The 2026 column uses 19%.

This is one taxable supply, with no input credit. It is a comparison of the
tax debited on the operation, not a filing tool.
"""


def create_app() -> FastAPI:
    rules = load_rules()
    app = FastAPI(
        title="IVA transition",
        summary="Brazil's consumption taxes against the dual VAT, year by year.",
        description=OPENAPI_DESCRIPTION,
        version=rules.version,
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
    )
    app.state.rules = rules
    app.include_router(router)

    static_dir = Path.cwd() / "frontend"
    if static_dir.is_dir():
        app.mount("/", StaticFiles(directory=static_dir, html=True), name="ui")
    return app


app = create_app()
