import { $ } from "../utils/dom.js";
import { pct } from "../utils/format.js";
import { state } from "../state.js";

export function renderNotice() {
  const estimates = state.catalogue.estimates;
  const cbs = pct(estimates.cbs_reference, state.lang);
  const ibs = pct(estimates.ibs_reference, state.lang);
  const combined = pct(estimates.combined_reference, state.lang);
  const tcu = pct(estimates.tcu_cbs_reference, state.lang);
  const cap = pct(estimates.statutory_review_cap, state.lang);
  const link = document.createElement("a");
  link.href = estimates.source_url;
  link.textContent = state.lang === "pt" ? "fonte" : "source";
  const tcuLink = document.createElement("a");
  tcuLink.href = estimates.tcu_source_url;
  tcuLink.textContent = "TCU";
  const notice = $("notice");
  notice.replaceChildren();
  const rsf = document.createElement("a");
  rsf.href = "https://pesquisa.in.gov.br/imprensa/servlet/INPDFViewer?data=11/12/2026&jornal=515&pagina=4";
  rsf.textContent = state.lang === "pt" ? "Resolução do Senado nº 61/2026" : "Senate Resolution 61/2026";
  if (state.lang === "pt") {
    notice.append(
      `A CBS de 2027 já tem alíquota oficial. A `,
    );
    notice.append(rsf);
    notice.append(
      ` fixou a referência em ${cbs}, e a alíquota-padrão usada aqui em 2027 é 10,4% (essa referência menos 0,1 ponto percentual, LC 214/2025, art. 347). De 2028 em diante a CBS, e de 2029 em diante o IBS, ainda são estimativa, porque o Senado fixa cada ano em separado. A estimativa da CBS é a última referência oficial, de ${cbs}: em 2028, menos 0,1 ponto percentual; de 2029 em diante, a referência cheia. O IBS estimado permanece em ${ibs}. A soma, de ${combined}, é estimativa (`,
    );
    notice.append(link);
    notice.append("). Em 28 de outubro de 2026, o ");
    notice.append(tcuLink);
    notice.append(
      ` calculou a CBS em ${tcu}. O Senado fixou ${cbs} para 2027, abaixo desse número, e o cálculo do TCU não entra na conta. O teto de ${cap} previsto para a revisão das alíquotas também não corresponde à alíquota aplicada. O redutor de 39,7% das compras da administração pública não é aplicado: o cálculo assume um consumidor final.`,
    );
  } else {
    notice.append(
      `The 2027 CBS rate is now official. `,
    );
    notice.append(rsf);
    notice.append(
      ` fixed the reference at ${cbs}, and the standard rate used here in 2027 is 10.4% (that reference minus 0.1 percentage point, LC 214/2025, art. 347). From 2028 the CBS rate, and from 2029 the IBS rate, are still estimates, because the Senate fixes each year separately. The CBS estimate is the latest official reference, ${cbs}: in 2028, minus 0.1 percentage point; from 2029, the full reference. The IBS estimate stays at ${ibs}. The combined ${combined} is an estimate (`,
    );
    notice.append(link);
    notice.append("). On 28 October 2026, the ");
    notice.append(tcuLink);
    notice.append(
      ` calculated the CBS rate at ${tcu}. The Senate fixed ${cbs} for 2027, below that figure, so the TCU calculation is not included. The ${cap} cap provided for the rate review is not the rate applied here either. The 39.7% redutor on government purchases is not applied: the calculation assumes a final consumer.`,
    );
  }
}
