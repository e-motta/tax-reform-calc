"""The YAML is the source of the rates. These tests keep a citation on every figure."""

from decimal import Decimal
from pathlib import Path

from app.engine.loader import load_rules

STF_URL = (
    "https://noticias.stf.jus.br/postsnoticias/"
    "reforma-tributaria-stf-convoca-sessao-extraordinaria-para-analisar-acordo-"
    "que-adia-cobranca-de-novos-tributos/"
)
VALOR_URL = (
    "https://valor.globo.com/legislacao/noticia/2026/12/21/"
    "toffoli-e-fux-votam-para-validar-acordo-que-adia-implementacao-da-"
    "reforma-tributaria.ghtml"
)


def test_shipped_rules_carry_a_source_and_an_as_of_date():
    rules = load_rules()
    assert rules.version == "2026-12-29"
    assert str(rules.manifest.as_of) == "2026-12-29"
    assert rules.manifest.estimates.source.strip()
    assert rules.manifest.estimates.tcu_source_url.startswith("https://")
    assert rules.manifest.estimates.statutory_review_cap == Decimal("0.265")

    for state in rules.states.states:
        assert state.source.strip(), state.uf
        if state.generalized_surcharge is not None:
            assert state.generalized_surcharge.source.strip()

    for category in rules.categories.categories:
        assert category.reduction_source.strip()
        if category.selective is not None:
            assert category.selective.source.strip()
        if category.iss_scenario_rate is not None:
            assert category.iss_source

    for year in rules.transition.years:
        assert year.source.strip()
        assert year.source_pt.strip()
    assert rules.interstate.source.strip()
    assert rules.regimes.icms_exclusion_source.strip()
    assert rules.regimes.iss_exclusion_source.strip()


def test_2027_start_is_postponed_in_the_notes_and_the_rates_stay():
    rules = load_rules()
    year = next(item for item in rules.transition.years if item.year == 2027)
    assert year.cbs.mode == "statutory"
    assert year.cbs.rate == Decimal("0.104")
    assert year.ibs.state == Decimal("0.0005")
    assert year.ibs.municipal == Decimal("0.0005")
    assert year.pis_cofins is False
    assert year.ipi is False
    assert year.selective is True
    assert year.icms_iss_factor == Decimal("1")
    assert "1 March 2027" in year.source
    assert "28 February 2027" in year.source
    assert "ADIs 8053 and 8071" in year.source
    assert "physical plenary" in year.source
    assert "Flávio Dino" in year.source
    assert "no date has been set" in year.source
    assert "virtual plenary referendum from 21 December" not in year.source
    assert "1º de março de 2027" in year.source_pt
    assert "28 de fevereiro de 2027" in year.source_pt
    assert "ADIs 8053 e 8071" in year.source_pt
    assert "improrrogável" in year.source_pt
    assert "Plenário físico" in year.source_pt
    assert "Flávio Dino" in year.source_pt
    assert "ainda não" in year.source_pt
    assert "Plenário virtual extraordinário, das 18h" not in year.source_pt
    manifest = Path("rules/2026-12-29/manifest.yaml").read_text(encoding="utf-8")
    assert STF_URL in manifest
    assert VALOR_URL in manifest
    assert "physical plenary" in manifest
    assert "virtual plenary referendum from 21 December" not in manifest


def test_later_years_use_the_2027_cbs_reference_and_keep_the_ibs_estimate():
    estimates = load_rules().manifest.estimates
    assert estimates.cbs_reference == Decimal("0.105")
    assert estimates.ibs_reference == Decimal("0.1870")
    assert estimates.combined_reference == Decimal("0.2920")
    assert estimates.tcu_cbs_reference == Decimal("0.113")
    assert estimates.cbs_reference != estimates.tcu_cbs_reference


STF_ADI_7972_URL = (
    "https://noticias.stf.jus.br/postsnoticias/"
    "stf-invalida-regras-de-sergipe-sobre-adicional-de-icms-para-combate-a-pobreza/"
)
ALESE_PL_246_URL = (
    "https://al.se.leg.br/"
    "aprovado-projeto-que-atualiza-aliquota-geral-do-icms-em-sergipe/"
)
ALESE_PL_248_URL = (
    "https://al.se.leg.br/"
    "deputados-aprovam-pl-que-define-produtos-e-servicos-com-adicional-de-icms-"
    "para-o-combate-a-pobreza/"
)


def test_sergipe_carries_a_2027_notice_about_the_surcharge_uncertainty():
    rules = load_rules()
    sergipe = rules.state("SE")
    assert sergipe is not None
    assert sergipe.internal_rate == Decimal("0.19")
    assert sergipe.generalized_surcharge is not None
    assert sergipe.generalized_surcharge.rate == Decimal("0.01")
    assert sergipe.notice_2027 is not None
    notice = sergipe.notice_2027
    assert "ADI 7972" in notice.en
    assert "1 January 2027" in notice.en
    assert "1 April 2027" in notice.en
    assert "PL 246/2026" in notice.en
    assert "PL 248/2026" in notice.en
    assert "19%" in notice.en
    assert "20.5%" in notice.en
    assert "keeps the rates unchanged" in notice.en
    assert "ADI 7972" in notice.pt
    assert "1º de janeiro de 2027" in notice.pt
    assert "1º de abril de 2027" in notice.pt
    assert "PL 246/2026" in notice.pt
    assert "PL 248/2026" in notice.pt
    assert "19%" in notice.pt
    assert "20,5%" in notice.pt
    assert "mantém as alíquotas inalteradas" in notice.pt
    assert STF_ADI_7972_URL in notice.source_urls
    assert ALESE_PL_246_URL in notice.source_urls
    assert ALESE_PL_248_URL in notice.source_urls
    manifest = Path("rules/2026-12-29/manifest.yaml").read_text(encoding="utf-8")
    assert STF_ADI_7972_URL in manifest
    assert ALESE_PL_246_URL in manifest
    assert ALESE_PL_248_URL in manifest
