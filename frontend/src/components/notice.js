import { $ } from "../utils/dom.js";
import { pct } from "../utils/format.js";
import { state } from "../state.js";

const STF_URL =
  "https://noticias.stf.jus.br/postsnoticias/reforma-tributaria-stf-convoca-sessao-extraordinaria-para-analisar-acordo-que-adia-cobranca-de-novos-tributos/";
const VALOR_URL =
  "https://valor.globo.com/legislacao/noticia/2026/12/21/toffoli-e-fux-votam-para-validar-acordo-que-adia-implementacao-da-reforma-tributaria.ghtml";
const RSF_URL = "https://legis.senado.leg.br/norma/44612226/publicacao/44616287";

function link(href, text) {
  const node = document.createElement("a");
  node.href = href;
  node.textContent = text;
  return node;
}

export function renderNotice() {
  const estimates = state.catalogue.estimates;
  const cbs = pct(estimates.cbs_reference, state.lang);
  const ibs = pct(estimates.ibs_reference, state.lang);
  const combined = pct(estimates.combined_reference, state.lang);
  const tcu = pct(estimates.tcu_cbs_reference, state.lang);
  const cap = pct(estimates.statutory_review_cap, state.lang);
  const notice = $("notice");
  notice.replaceChildren();
  const postponement = document.createElement("p");
  const rates = document.createElement("p");
  if (state.lang === "pt") {
    postponement.append(
      "Em 21 de dezembro de 2026, o ministro Dias Toffoli, do STF, homologou o acordo nas ADIs 8053 e 8071, entre a União, o CGIBS e as confederações CNI, CNA, CNC, CNT e CNS (",
    );
    postponement.append(link(STF_URL, "nota do STF"));
    postponement.append(
      "). A cobrança da CBS, a aplicação das novas alíquotas do IBS e o Imposto Seletivo começam em 1º de março de 2027, e não em 1º de janeiro. O adiamento é excepcional, único e improrrogável e não altera os demais marcos da transição. Janeiro e fevereiro de 2027 seguem como período de teste e adaptação sob o regime de 2026: PIS/Pasep, Cofins, IPI e IOF-Seguros continuam devidos por inteiro até 28 de fevereiro de 2027, junto com o ICMS e o ISS. A decisão tem eficácia imediata, efeitos vinculantes e alcance geral. Na noite de 21 de dezembro de 2026, o ministro Flávio Dino pediu destaque na sessão extraordinária do Plenário virtual, quando o placar estava 3 a 0 pela homologação (Dias Toffoli, Luiz Fux e André Mendonça). O destaque interrompe a sessão virtual e leva o referendo ao Plenário físico, com a votação reiniciada do zero, em data a ser marcada pelo presidente do STF, ministro Edson Fachin; ainda não há data (",
    );
    postponement.append(link(VALOR_URL, "Valor Econômico"));
    postponement.append(
      "). A decisão de Toffoli permanece em vigor de imediato: o início em 1º de março de 2027 continua valendo. A homologação não reconhece a inconstitucionalidade das normas nem julga o mérito. As alíquotas não mudaram. A coluna de 2027 mostra o regime a partir de 1º de março.",
    );
    rates.append("A CBS de 2027 já tem alíquota oficial. A ");
    rates.append(link(RSF_URL, "Resolução do Senado nº 61/2026"));
    rates.append(
      ` fixou a referência em ${cbs}, e a alíquota-padrão usada aqui em 2027 é 10,4% (essa referência menos 0,1 ponto percentual, LC 214/2025, art. 347). De 2028 em diante a CBS, e de 2029 em diante o IBS, ainda são estimativa, porque o Senado fixa cada ano em separado. A estimativa da CBS é a última referência oficial, de ${cbs}: em 2028, menos 0,1 ponto percentual; de 2029 em diante, a referência cheia. O IBS estimado permanece em ${ibs}. A soma, de ${combined}, é estimativa (`,
    );
    rates.append(link(estimates.source_url, "fonte"));
    rates.append("). Em 28 de outubro de 2026, o ");
    rates.append(link(estimates.tcu_source_url, "TCU"));
    rates.append(
      ` calculou a CBS em ${tcu}. O Senado fixou ${cbs} para 2027, abaixo desse número, e o cálculo do TCU não entra na conta. O teto de ${cap} previsto para a revisão das alíquotas também não corresponde à alíquota aplicada. O redutor de 39,7% das compras da administração pública não é aplicado: o cálculo assume um consumidor final.`,
    );
  } else {
    postponement.append(
      "On 21 December 2026, STF Minister Dias Toffoli homologated the agreement in ADIs 8053 and 8071, between the Union, the CGIBS and the confederations CNI, CNA, CNC, CNT and CNS (",
    );
    postponement.append(link(STF_URL, "STF release"));
    postponement.append(
      "). Collection of CBS, the new IBS rates and the selective tax starts on 1 March 2027, not 1 January. The postponement is exceptional, one-off and cannot be extended, and it does not move the other milestones of the transition. January and February 2027 remain a test and adaptation period under the 2026 rules: PIS/Pasep, Cofins, IPI and IOF-Seguros stay due in full through 28 February 2027, alongside ICMS and ISS. The decision has immediate, binding, general effect. On the night of 21 December 2026, Justice Flávio Dino requested a destaque in the extraordinary virtual plenary session, when the vote stood at 3–0 for homologation (Dias Toffoli, Luiz Fux and André Mendonça). The destaque interrupts the virtual session and sends the referendum to the physical plenary, where voting restarts from zero on a date to be scheduled by STF President Edson Fachin; no date has been set (",
    );
    postponement.append(link(VALOR_URL, "Valor Econômico"));
    postponement.append(
      "). Toffoli's decision remains in immediate effect: the 1 March 2027 start still applies. The homologation does not treat the postponed rules as unconstitutional and it does not decide the merits. The rates are unchanged. The 2027 column is the regime from 1 March.",
    );
    rates.append("The 2027 CBS rate is now official. ");
    rates.append(link(RSF_URL, "Senate Resolution 61/2026"));
    rates.append(
      ` fixed the reference at ${cbs}, and the standard rate used here in 2027 is 10.4% (that reference minus 0.1 percentage point, LC 214/2025, art. 347). From 2028 the CBS rate, and from 2029 the IBS rate, are still estimates, because the Senate fixes each year separately. The CBS estimate is the latest official reference, ${cbs}: in 2028, minus 0.1 percentage point; from 2029, the full reference. The IBS estimate stays at ${ibs}. The combined ${combined} is an estimate (`,
    );
    rates.append(link(estimates.source_url, "source"));
    rates.append("). On 28 October 2026, the ");
    rates.append(link(estimates.tcu_source_url, "TCU"));
    rates.append(
      ` calculated the CBS rate at ${tcu}. The Senate fixed ${cbs} for 2027, below that figure, so the TCU calculation is not included. The ${cap} cap provided for the rate review is not the rate applied here either. The 39.7% redutor on government purchases is not applied: the calculation assumes a final consumer.`,
    );
  }
  notice.append(postponement, rates);
}
