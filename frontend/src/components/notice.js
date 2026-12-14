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
      ` fixou a referência em 10,5%, e a alíquota-padrão usada aqui é 10,4% (referência menos 0,1 ponto percentual, LC 214/2025, art. 347). De 2028 em diante, a referência da CBS, e de 2029 em diante a do IBS, ainda é estimativa: esta simulação usa CBS de ${cbs} e IBS de ${ibs}, totalizando ${combined} (`,
    );
    notice.append(link);
    notice.append("). Em 28 de outubro de 2026, o ");
    notice.append(tcuLink);
    notice.append(
      ` calculou a CBS em ${tcu}. O Senado fixou 10,5% para 2027, abaixo desse número, e os 11,3% não entram no cálculo. O teto de ${cap} previsto para a revisão das alíquotas também não corresponde à alíquota aplicada. O redutor de 39,7% das compras da administração pública não é aplicado: o cálculo assume um consumidor final.`,
    );
  } else {
    notice.append(
      `The 2027 CBS rate is now official. `,
    );
    notice.append(rsf);
    notice.append(
      ` fixed the reference at 10.5%, and the standard rate used here is 10.4% (the reference minus 0.1 percentage point, LC 214/2025, art. 347). From 2028 the CBS reference, and from 2029 the IBS reference, are still estimates: this simulation uses a CBS rate of ${cbs} and an IBS rate of ${ibs}, totaling ${combined} (`,
    );
    notice.append(link);
    notice.append("). On 28 October 2026, the ");
    notice.append(tcuLink);
    notice.append(
      ` calculated the CBS rate at ${tcu}. The Senate fixed 10.5% for 2027, below that figure, so 11.3% is not included in the calculation. The ${cap} cap provided for the rate review is not the rate applied here either. The 39.7% redutor on government purchases is not applied: the calculation assumes a final consumer.`,
    );
  }
}
