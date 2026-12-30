// =========================================================================
// TRUCKPAG — BACKEND V110 (REVISÃO COMPLETA: ISENÇÃO + EXCEÇÃO VPO + CONTESTAÇÃO
//            + COBRANÇA FORA DA TAG + E-MAILS INTERMEDIÁRIOS HUMANIZADOS
//            + ASSINATURA DINÂMICA DO OPERADOR + TEXTO INTEGRAL NO HISTÓRICO)
// =========================================================================

var API_KEY = ""; // Opcional: senha compartilhada
var BACKOFFICE_REPLY_TO = "leandro.silveira@truckpag.com.br";
var BACKOFFICE_BCC_AUDIT = "";

// Identidade Visual TruckPag (http://marca.truckpag.com.br/)
// Opcional: cole URL pública .png da logo caso queira imagem externa; vazio usa wordmark HTML nativo.
var BRAND_LOGO_URL = "";
var BRAND_LOGO_INLINE_B64 = "";
var BRAND_LOGO_CID = "truckpag_logo_cid";

// Exige resposta manual ("De acordo" / "Aprovado") do gestor no fio do e-mail antes de processar a baixa do Financeiro.
var EXIGIR_APROVACAO_GESTOR = true;

// Enquanto TEST_MODE = true, NÃO coloca o Fábio em cópia nos seus testes e aceita respostas de teste
// vindas do próprio BACKOFFICE_REPLY_TO (para simular Fábio, Financeiro e MoveMais/Conect).
// Ao virar para produção, mude TEST_MODE = false e atualize PARTNER_EMAILS com os e-mails reais.
var TEST_MODE = true;
var MANAGER_APPROVER_EMAIL = "fabio.oliveira@truckpag.com.br";
var MANAGER_COPY_EMAIL = "fabio.oliveira@truckpag.com.br";
var MANAGER_COPY_TYPE = "CC"; // Para demais solicitações: "BCC" = cópia oculta | "CC" = cópia visível

var PARTNER_EMAILS = {
  "MoveMais":   "leandro.silveira@truckpag.com.br",
  "ConnectCar": "leandro.silveira@truckpag.com.br",
  "Conect":     "leandro.silveira@truckpag.com.br",
  "Financeiro": "leandro.silveira@truckpag.com.br",
  "T.I":        "leandro.silveira@truckpag.com.br",
  "Cadastro":   "leandro.silveira@truckpag.com.br",
  "Control":    "leandro.silveira@truckpag.com.br"
};

// Cores por papel para o marcador lateral do título do e-mail (assinatura permanece limpa sem fundo colorido):
// Operador BackOffice = Verde | Gerente/Gestor = Roxo | Parceiro Interno = Azul | Parceiro Externo = Laranja
var SIGNATURES = {
  "Leandro":    { nome: "Leandro Silveira", cor: "#10B981", fone: "", imgUrl: "" },
  "Mirian":     { nome: "Mirian",           cor: "#10B981", fone: "", imgUrl: "" },
  "Isabelli":   { nome: "Isabelli",         cor: "#10B981", fone: "", imgUrl: "" },
  "Fabio":      { nome: "Fábio Oliveira",   cor: "#A855F7", fone: "", imgUrl: "" },
  "Talisson":   { nome: "Talisson",         cor: "#A855F7", fone: "", imgUrl: "" },
  "Financeiro": { nome: "Financeiro",       cor: "#3B82F6", fone: "", imgUrl: "" },
  "Automacao":  { nome: "TruckPag",         cor: "#00D659", fone: "", imgUrl: "" }
};

var HEADERS = [
  "id", "mes", "operator", "product", "client", "contact",
  "solicitacao", "terceiro", "bitrixLink", "dafRede", "dafMunicipio",
  "status", "startDate", "endDate", "durationDays", "returnDate",
  "isAutoReturn", "description", "updatedAt",
  "ipProtocol", "clientEmail", "waitingClient", "lastNoteAt", "resolutionMessage",
  "emailSentAt", "emailSentBy", "partnerNotifiedAt", "exemptionAlertSentAt",
  "manutencaoTipo", "exemptionType", "titleIssued", "qty", "value",
  "invoiceTitle", "titleDueDate", "clientId", "titleEmissionDate",
  "financeSentAt", "exemptConfirmed", "clientThreadId", "financeThreadId", "autoEmailSubject",
  "unitValue", "approvalStatus", "approvalSentAt", "approvedAt", "approvedBy", "approvedMsgId",
  "vpoCnpj", "vpoPlates", "vpoAttachmentName", "vpoStatus", "partnerThreadId",
  "autoClosedAt", "autoClosedReason", "vpoAttachmentUrl",
  "contestTransactionId",
  "contestAxleCharged",
  "contestSubtype",
  "foraTagJson"
];

var AUTO_REF_LABEL = "Protocolo TruckPag:";

function getOrCreateSheet(name, headers) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    if (headers && headers.length > 0) sheet.appendRow(headers);
  }
  return sheet;
}

function ensureHeaders(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    return;
  }
  var currentCols = sheet.getLastColumn();
  var firstRow = sheet.getRange(1, 1, 1, Math.max(currentCols, 1)).getDisplayValues()[0];
  for (var i = 0; i < HEADERS.length; i++) {
    if (i >= currentCols || String(firstRow[i] || "").trim() === "") {
      sheet.getRange(1, i + 1).setValue(HEADERS[i]);
    }
  }
}

function cleanOpNameGs(raw) {
  var s = String(raw || "").replace(/back\s*office/gi, "").replace(/[•\-–—|\/]+$/g, "").trim();
  return s || "Leandro";
}

function getOperatorVisualGs(operador) {
  var clean = cleanOpNameGs(operador);
  if (SIGNATURES[clean]) return SIGNATURES[clean];
  var keys = Object.keys(SIGNATURES);
  for (var i = 0; i < keys.length; i++) {
    if (keys[i].toLowerCase() === clean.toLowerCase()) return SIGNATURES[keys[i]];
  }
  return { nome: clean, cor: "#10B981", fone: "", imgUrl: "" };
}

function isExternalPartnerGs(partnerName) {
  var p = String(partnerName || "").trim().toLowerCase();
  return (p === "movemais" || p === "move mais" || p === "connectcar" || p === "conectcar" || p === "conect");
}

function resolvePartnerEmailGs(partnerName) {
  var p = String(partnerName || "").trim();
  if (PARTNER_EMAILS[p]) return PARTNER_EMAILS[p];
  if (/^conect/i.test(p)) return PARTNER_EMAILS["Conect"] || PARTNER_EMAILS["ConnectCar"] || "";
  if (/^move/i.test(p)) return PARTNER_EMAILS["MoveMais"] || "";
  return "";
}

function ticketToRow(t) {
  return [
    String(t.id || ""),
    String(t.mes || "12-2026"),
    cleanOpNameGs(t.operator || ""),
    String(t.product || ""),
    String(t.client || ""),
    String(t.contact || ""),
    String(t.solicitacao || ""),
    String(t.terceiro || ""),
    String(t.bitrixLink || ""),
    String(t.dafRede || ""),
    String(t.dafMunicipio || ""),
    String(t.status || "Em andamento"),
    String(t.startDate || ""),
    String(t.endDate || ""),
    (t.durationDays !== null && t.durationDays !== undefined && t.durationDays !== "") ? Number(t.durationDays) : "",
    String(t.returnDate || ""),
    (t.isAutoReturn === true || t.isAutoReturn === "true") ? "true" : "false",
    String(t.description || ""),
    String(t.updatedAt || new Date().toISOString()),
    String(t.ipProtocol || ""),
    String(t.clientEmail || ""),
    (t.waitingClient === true || t.waitingClient === "true") ? "true" : "false",
    String(t.lastNoteAt || ""),
    String(t.resolutionMessage || ""),
    String(t.emailSentAt || ""),
    cleanOpNameGs(t.emailSentBy || t.operator || ""),
    String(t.partnerNotifiedAt || ""),
    String(t.exemptionAlertSentAt || ""),
    String(t.manutencaoTipo || ""),
    String(t.exemptionType || ""),
    String(t.titleIssued || ""),
    String(t.qty || ""),
    String(t.value || ""),
    String(t.invoiceTitle || ""),
    String(t.titleDueDate || ""),
    String(t.clientId || ""),
    String(t.titleEmissionDate || ""),
    String(t.financeSentAt || ""),
    (t.exemptConfirmed === true || t.exemptConfirmed === "true") ? "true" : "false",
    String(t.clientThreadId || ""),
    String(t.financeThreadId || ""),
    String(t.autoEmailSubject || ""),
    String(t.unitValue || ""),
    String(t.approvalStatus || ""),
    String(t.approvalSentAt || ""),
    String(t.approvedAt || ""),
    String(t.approvedBy || ""),
    String(t.approvedMsgId || ""),
    String(t.vpoCnpj || ""),
    String(t.vpoPlates || ""),
    String(t.vpoAttachmentName || ""),
    String(t.vpoStatus || ""),
    String(t.partnerThreadId || ""),
    String(t.autoClosedAt || ""),
    String(t.autoClosedReason || ""),
    String(t.vpoAttachmentUrl || ""),
    String(t.contestTransactionId || ""),
    String(t.contestAxleCharged || ""),
    String(t.contestSubtype || ""),
    String(t.foraTagJson || "")
  ];
}

function rowToTicketObj(headers, rowVals) {
  var obj = {};
  for (var j = 0; j < headers.length; j++) {
    obj[headers[j]] = j < rowVals.length ? rowVals[j] : "";
  }
  return obj;
}

function escapeHtmlGs(str) {
  return String(str === null || str === undefined ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function splitValidEmails(raw) {
  if (!raw) return [];
  var parts = String(raw).split(/[,;]+/);
  var valid = [];
  for (var i = 0; i < parts.length; i++) {
    var em = parts[i].trim();
    if (em && em.indexOf("@") !== -1) {
      var lower = em.toLowerCase();
      var exists = false;
      for (var j = 0; j < valid.length; j++) {
        if (valid[j].toLowerCase() === lower) { exists = true; break; }
      }
      if (!exists) valid.push(em);
    }
  }
  return valid;
}

function normalizeEmailList(raw) {
  return splitValidEmails(raw).join(",");
}

function resolveManagerCopy(payloadCc) {
  if (TEST_MODE) return "";
  return normalizeEmailList(MANAGER_COPY_EMAIL || payloadCc || "");
}

function formatNowBRGs(optDate) {
  return Utilities.formatDate(optDate || new Date(), "America/Sao_Paulo", "dd/MM/yyyy HH:mm:ss");
}

function parseDateBRGs(str) {
  var s = String(str || "").trim();
  var m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?/);
  if (!m) return null;
  return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), Number(m[4] || 0), Number(m[5] || 0), Number(m[6] || 0));
}

function prependObservationGs(existingDesc, authorName, noteText, optDateBR) {
  var timeStr = optDateBR || formatNowBRGs();
  var cur = String(existingDesc || "").trim();
  var cleanNote = String(noteText || "").trim();
  if (!cleanNote) return cur;
  if (cur.indexOf(cleanNote) !== -1 && cur.indexOf(authorName) !== -1) return cur;
  var stamp = "[" + timeStr + " - " + authorName + "]: " + cleanNote;
  return cur ? (stamp + "\n\n" + cur) : stamp;
}

// =========================================================================
// TEMPLATES DE E-MAIL:
// 1) INSTITUCIONAL COMPLETO (APENAS ABERTURA E FINALIZAÇÃO)
// 2) RESPOSTA SIMPLES / HUMANIZADA (INTERAÇÕES INTERMEDIÁRIAS NA THREAD)
// =========================================================================
function buildBrandHeaderLogoHtml() {
  if (typeof BRAND_LOGO_INLINE_B64 !== "undefined" && BRAND_LOGO_INLINE_B64) {
    return '<img src="cid:' + BRAND_LOGO_CID + '" alt="TruckPag" style="height:28px;width:auto;display:block;border:0;" />';
  }
  if (BRAND_LOGO_URL) {
    return '<img src="' + escapeHtmlGs(BRAND_LOGO_URL) + '" alt="TruckPag" style="height:28px;width:auto;display:block;border:0;" />';
  }
  return (
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">' +
      '<tr>' +
        '<td style="background:#00D659;width:24px;height:24px;border-radius:5px;text-align:center;vertical-align:middle;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:900;color:#08140C;">T</td>' +
        '<td style="padding-left:9px;font-family:\'Plus Jakarta Sans\',Arial,Helvetica,sans-serif;font-size:20px;font-weight:800;letter-spacing:-0.6px;color:#FFFFFF;line-height:1;">' +
          'truck<span style="color:#00D659;">pag</span>' +
        '</td>' +
      '</tr>' +
    '</table>'
  );
}

function buildSignatureHtml(operador, isPlainHumanized) {
  var sig = getOperatorVisualGs(operador);
  if (sig.imgUrl && !isPlainHumanized) {
    return '<div style="border-top:1px solid #E5E7EB;padding-top:16px;margin-top:20px;"><img src="' + sig.imgUrl + '" alt="' + escapeHtmlGs(sig.nome) + '" style="max-width:420px;height:auto;display:block;"></div>';
  }
  if (isPlainHumanized) {
    return (
      '<div style="margin-top:18px;color:#374151;font-size:13.5px;line-height:1.55;">' +
        'Atenciosamente,<br>' +
        '<strong style="color:#111827;font-weight:700;">' + escapeHtmlGs(sig.nome) + '</strong>' +
        (sig.fone ? '<br><span style="color:#6B7280;font-size:12px;">' + escapeHtmlGs(sig.fone) + '</span>' : '') +
        '<br><span style="color:#4B5563;">TruckPag</span>' +
      '</div>'
    );
  }
  return (
    '<div style="border-top:1px solid #E5E7EB;padding-top:16px;margin-top:20px;color:#4B5563;font-size:13px;line-height:1.55;">' +
      'Atenciosamente,<br>' +
      '<strong style="color:#111827;font-size:13.5px;font-weight:700;">' + escapeHtmlGs(sig.nome) + '</strong>' +
      (sig.fone ? '<br><span style="color:#6B7280;font-size:12px;">' + escapeHtmlGs(sig.fone) + '</span>' : '') +
      '<br><span style="color:#374151;font-weight:600;font-size:12.5px;">TruckPag</span>' +
    '</div>'
  );
}

// Resposta simples e humanizada para interações intermediárias (cliente e parceiro):
// Sem cabeçalho preto/verde, sem título H2, sem tabela repetida — apenas saudação, mensagem e finalização.
function buildHumanizedReplyHtml(saudacaoHtml, corpoTexto, operador, invisibleSearchRef) {
  var hiddenRefHtml = invisibleSearchRef
    ? '<div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;color:transparent;font-size:1px;line-height:1px;mso-hide:all;">' +
        escapeHtmlGs(invisibleSearchRef) +
      '</div>'
    : '';
  return (
    '<div style="font-family:Arial,Helvetica,sans-serif;color:#1F2937;font-size:14px;line-height:1.6;">' +
      '<p style="margin:0 0 12px;">' + saudacaoHtml + '</p>' +
      '<p style="margin:0 0 14px;white-space:pre-wrap;">' + escapeHtmlGs(corpoTexto) + '</p>' +
      buildSignatureHtml(operador, true) +
      hiddenRefHtml +
    '</div>'
  );
}

function buildTruckPagEmailHtml(titulo, saudacaoHtml, corpoTexto, detalhesObj, operador, rodapeTexto, internalRefId, protocolBadge, invisibleSearchRef, rodapeIsRichHtml) {
  var sig = getOperatorVisualGs(operador);
  var markerColor = sig.cor || "#00D659";

  var linhasTabela = "";
  var keys = Object.keys(detalhesObj || {});
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    var val = detalhesObj[k];
    if (!val) continue;
    linhasTabela +=
      '<tr>' +
        '<td style="padding:10px 14px;border-bottom:1px solid #E5E7EB;color:#64748B;font-size:12px;font-weight:600;width:38%;vertical-align:top;">' + escapeHtmlGs(k) + '</td>' +
        '<td style="padding:10px 14px;border-bottom:1px solid #E5E7EB;color:#0F172A;font-size:12.5px;font-weight:700;word-break:break-word;">' + escapeHtmlGs(val) + '</td>' +
      '</tr>';
  }

  var rightHeaderBadge = '<span style="color:#9CA3AF;font-size:11.5px;font-weight:600;letter-spacing:0.2px;">Central de Atendimento</span>';

  var refValue = protocolBadge || internalRefId || "";
  var refFooterHtml = refValue
    ? '<div style="margin-top:14px;padding-top:10px;border-top:1px dashed #E5E7EB;font-size:10.5px;color:#9CA3AF;">' +
        AUTO_REF_LABEL + ' ' + escapeHtmlGs(refValue) +
      '</div>'
    : '';
  var hiddenRefHtml = invisibleSearchRef
    ? '<div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;color:transparent;font-size:1px;line-height:1px;mso-hide:all;">' +
        escapeHtmlGs(invisibleSearchRef) +
      '</div>'
    : '';

  var rodapeRendered = "";
  if (rodapeTexto) {
    rodapeRendered = '<p style="margin:0 0 8px;color:#475569;font-size:12.5px;line-height:1.55;">' +
      (rodapeIsRichHtml ? rodapeTexto : escapeHtmlGs(rodapeTexto)) +
    '</p>';
  }

  return (
    '<div style="font-family:\'Plus Jakarta Sans\',Arial,Helvetica,sans-serif;background:#F3F4F6;padding:28px 14px;margin:0;">' +
      '<div style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:8px;overflow:hidden;border:1px solid #E2E8F0;">' +
        '<div style="background:#141414;padding:18px 26px;border-bottom:3px solid #00D659;">' +
          '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">' +
            '<tr>' +
              '<td align="left" valign="middle">' + buildBrandHeaderLogoHtml() + '</td>' +
              '<td align="right" valign="middle">' + rightHeaderBadge + '</td>' +
            '</tr>' +
          '</table>' +
        '</div>' +
        '<div style="padding:26px 26px 24px;">' +
          '<h2 style="margin:0 0 16px;color:#0F172A;font-size:17px;font-weight:800;letter-spacing:-0.2px;border-left:4px solid ' + markerColor + ';padding-left:12px;line-height:1.3;">' +
            escapeHtmlGs(titulo) +
          '</h2>' +
          '<p style="margin:0 0 12px;color:#1E293B;font-size:13.5px;line-height:1.55;">' + saudacaoHtml + '</p>' +
          '<p style="margin:0 0 18px;color:#334155;font-size:13.5px;line-height:1.6;white-space:pre-wrap;">' + escapeHtmlGs(corpoTexto) + '</p>' +
          (linhasTabela
            ? '<table role="presentation" style="width:100%;border-collapse:collapse;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:6px;margin-bottom:18px;overflow:hidden;">' + linhasTabela + '</table>'
            : '') +
          rodapeRendered +
          buildSignatureHtml(operador, false) +
          refFooterHtml +
          hiddenRefHtml +
        '</div>' +
        '<div style="background:#F8FAFC;border-top:1px solid #E2E8F0;padding:12px 26px;text-align:center;color:#64748B;font-size:11px;">' +
          'TruckPag Meios de Pagamento • BackOffice' +
        '</div>' +
      '</div>' +
    '</div>'
  );
}

// =========================================================================
// UTILITÁRIOS DE ENVIO & THREADS GMAIL (COM SUPORTE A ANEXO BLOB)
// =========================================================================
function tagAndCaptureThreadId(subject, operador, preferredThread, internalRefId) {
  var threadId = "";
  try {
    var opName = cleanOpNameGs(operador);
    var labelName = "Atendimento/" + opName;
    var label = opName ? (GmailApp.getUserLabelByName(labelName) || GmailApp.createLabel(labelName)) : null;

    if (preferredThread) {
      if (label) preferredThread.addLabel(label);
      return preferredThread.getId();
    }

    Utilities.sleep(700);
    var threads = null;
    if (internalRefId) {
      threads = GmailApp.search('"' + String(internalRefId).replace(/"/g, "") + '"', 0, 2);
    }
    if (!threads || threads.length === 0) {
      var cleanSubj = String(subject || "").replace(/"/g, "").trim();
      if (cleanSubj) {
        threads = GmailApp.search('in:sent subject:"' + cleanSubj + '"', 0, 3);
        if (!threads || threads.length === 0) threads = GmailApp.search('subject:"' + cleanSubj + '"', 0, 3);
      }
    }
    if (threads && threads.length > 0) {
      if (label) threads[0].addLabel(label);
      threadId = threads[0].getId();
    }
  } catch (e) {}
  return threadId;
}

function buildMailOptions(htmlBody, managerCopyEmail, operador, forceVisibleCcEmail, attachmentsArr) {
  var sig = getOperatorVisualGs(operador);
  var opts = { name: "TruckPag • " + sig.nome, htmlBody: htmlBody };
  if (BACKOFFICE_REPLY_TO) opts.replyTo = BACKOFFICE_REPLY_TO;

  var ccList = [];
  var bccList = [];
  if (BACKOFFICE_BCC_AUDIT) bccList.push(BACKOFFICE_BCC_AUDIT);

  var forcedCc = normalizeEmailList(forceVisibleCcEmail);
  if (forcedCc) ccList.push(forcedCc);

  var mgr = normalizeEmailList(managerCopyEmail);
  if (mgr) {
    if (String(MANAGER_COPY_TYPE).toUpperCase() === "CC") ccList.push(mgr);
    else if (!forcedCc || forcedCc.toLowerCase().indexOf(mgr.toLowerCase()) === -1) bccList.push(mgr);
  }

  if (ccList.length > 0) opts.cc = normalizeEmailList(ccList.join(","));
  if (bccList.length > 0) opts.bcc = normalizeEmailList(bccList.join(","));
  if (attachmentsArr && attachmentsArr.length > 0) opts.attachments = attachmentsArr;
  return opts;
}

function sendNewHtmlMail(to, subject, htmlBody, plainFallback, operador, managerCopyEmail, forceVisibleCcEmail, internalRefId, attachmentsArr) {
  var recipients = normalizeEmailList(to);
  if (!recipients) return { sent: false, threadId: "", subject: subject };
  var opts = buildMailOptions(htmlBody, managerCopyEmail, operador, forceVisibleCcEmail, attachmentsArr);
  GmailApp.sendEmail(recipients, subject, plainFallback || subject, opts);
  var tid = tagAndCaptureThreadId(subject, operador, null, internalRefId);
  return { sent: true, threadId: tid, subject: subject };
}

function findRootFinanceThread(t) {
  try {
    if (t.financeThreadId) {
      var byId = GmailApp.getThreadById(String(t.financeThreadId).trim());
      if (byId) return byId;
    }
    if (t.id) {
      var byRef = GmailApp.search('"' + String(t.id).replace(/"/g, "") + '"', 0, 3);
      if (byRef && byRef.length > 0) return byRef[0];
    }
    var qParts = ['subject:"Solicitação de Isenção"'];
    if (t.ipProtocol) qParts.push('"' + String(t.ipProtocol).replace(/"/g, "") + '"');
    else if (t.invoiceTitle) qParts.push('"' + String(t.invoiceTitle).replace(/"/g, "") + '"');
    var found = GmailApp.search(qParts.join(" "), 0, 3);
    if (found && found.length > 0) return found[0];
  } catch (e) {}
  return null;
}

function findRootVpoPartnerThread(t) {
  try {
    if (t.partnerThreadId) {
      var byId = GmailApp.getThreadById(String(t.partnerThreadId).trim());
      if (byId) return byId;
    }
    if (t.id) {
      var byRef = GmailApp.search('"' + String(t.id).replace(/"/g, "") + '"', 0, 3);
      if (byRef && byRef.length > 0) return byRef[0];
    }
    var qParts = ['subject:"Solicitação de Exceção VPO"'];
    if (t.vpoCnpj) qParts.push('"' + String(t.vpoCnpj).replace(/"/g, "") + '"');
    else if (t.client) qParts.push('"' + String(t.client).replace(/"/g, "") + '"');
    var found = GmailApp.search(qParts.join(" "), 0, 3);
    if (found && found.length > 0) return found[0];
  } catch (e) {}
  return null;
}

function findExistingClientThread(t, fallbackSubject) {
  try {
    if (t.clientThreadId) {
      var byId = GmailApp.getThreadById(String(t.clientThreadId).trim());
      if (byId) return byId;
    }
    var searchSubj = String(t.autoEmailSubject || fallbackSubject || "").replace(/"/g, "").trim();
    if (searchSubj) {
      var found = GmailApp.search('subject:"' + searchSubj + '"', 0, 3);
      if (found && found.length > 0) return found[0];
    }
    if (t.ipProtocol) {
      var byProto = GmailApp.search('"Protocolo ' + String(t.ipProtocol).replace(/"/g, "") + '" -subject:"Solicitação de Isenção (" -subject:"Solicitação de Exceção VPO" -subject:"Solicitação de Contestação" -subject:"Solicitação de Atribuição" -subject:"Acionamento TruckPag"', 0, 3);
      if (byProto && byProto.length > 0) return byProto[0];
    }
  } catch (e) {}
  return null;
}

function replyOrSendToClientThread(t, fallbackSubject, htmlBody, plainFallback, operador, managerCopyEmail, optAttachmentsArr) {
  var recipients = normalizeEmailList(t.clientEmail);
  if (!recipients) return { sent: false, threadId: "" };

  var opts = buildMailOptions(htmlBody, managerCopyEmail, operador, "", optAttachmentsArr || null);
  var existingThread = findExistingClientThread(t, fallbackSubject);

  if (existingThread) {
    try {
      var msgs = existingThread.getMessages();
      var lastMsg = msgs[msgs.length - 1];
      var recipientList = recipients.split(",");
      var primaryTo = recipientList[0];
      if (recipientList.length > 1) {
        var extraCc = recipientList.slice(1).join(",");
        opts.cc = opts.cc ? (opts.cc + "," + extraCc) : extraCc;
      }
      lastMsg.reply(plainFallback || "", Object.assign({}, opts, { to: primaryTo }));
      var tid = tagAndCaptureThreadId("", operador, existingThread, "");
      return { sent: true, threadId: tid || existingThread.getId(), repliedInThread: true };
    } catch (errReply) {
      try {
        existingThread.replyAll(plainFallback || "", opts);
        var tidAll = tagAndCaptureThreadId("", operador, existingThread, "");
        return { sent: true, threadId: tidAll || existingThread.getId(), repliedInThread: true };
      } catch (err2) {}
    }
  }

  return sendNewHtmlMail(recipients, fallbackSubject, htmlBody, plainFallback, operador, managerCopyEmail, "", "", optAttachmentsArr || null);
}

function buildCleanSubject(prefixo, t) {
  var protoTxt = t.ipProtocol ? (" • Protocolo " + t.ipProtocol) : "";
  return prefixo + " • " + (t.solicitacao || "Solicitação") + " • " + (t.client || "Cliente") + protoTxt;
}

function getExemptionTariffInfo(t) {
  var u = String(t.exemptionType || "").toUpperCase();
  var prodU = String(t.product || "").toUpperCase();
  var prodLower = prodU.indexOf("ABAST") !== -1 ? "abastecimento" : "pedágio";
  if (u === "ADESAO") return { lower: "adesão", title: "Tarifa adesão", prodLower: prodLower };
  if (u === "SEGUNDA_VIA") return { lower: "segunda via", title: "Tarifa segunda via", prodLower: prodLower };
  return { lower: "mensalidade", title: "Tarifa mensalidade", prodLower: prodLower };
}

function buildExemptionFinanceSubject(t) {
  var info = getExemptionTariffInfo(t);
  var cliente = t.client || "Cliente";
  return "Solicitação de Isenção (" + info.title + ") • " + cliente + (t.ipProtocol ? (" • Protocolo " + t.ipProtocol) : "");
}

// =========================================================================
// TRADUTOR / FORMATADOR DE PARECER DA OPERADORA PARA VOZ TRUCKPAG
// =========================================================================
function traduzirRetornoOperadoraParaTruckPag_(rawPartnerText, partnerName) {
  var raw = String(rawPartnerText || "").trim();
  if (!raw) return "";

  var lines = raw.split(/\r?\n/);
  var kept = [];
  for (var i = 0; i < lines.length; i++) {
    var ln = lines[i].trim();
    if (!ln) {
      if (kept.length > 0 && kept[kept.length - 1] !== "") kept.push("");
      continue;
    }
    // Remove cabeçalhos/protocolos internos da operadora e saudações/despedidas genéricas
    if (/^(prezad[oa]s?|ol[aá]|bom\s+dia|boa\s+tarde|boa\s+noite)[,!.\s]*$/i.test(ln)) continue;
    if (/^(prezad[oa]s?,\s*(bom\s+dia|boa\s+tarde|boa\s+noite))[!.\s]*$/i.test(ln)) continue;
    if (/^este\s+chamado\s+est[aá]\s+sendo\s+tratado\s+sob\s+protocolo/i.test(ln)) continue;
    if (/^protocolo\s*(movemais|connectcar|conect)?\s*[:#-]?\s*\d+/i.test(ln)) continue;
    if (/^(atenciosamente|att\.?|cordialmente)[,.\s]*$/i.test(ln)) break;
    if (/^caso\s+venha\s+a\s+ter\s+novas\s+d[uú]vidas/i.test(ln)) continue;
    if (/^equipe\s+(movemais|connectcar|conect)/i.test(ln)) break;

    // Remove saudação colada no início da linha
    ln = ln.replace(/^(prezad[oa]s?(?:\s+cliente)?[,!]?\s*(?:bom\s+dia|boa\s+tarde|boa\s+noite)?[!,.]?\s*)/i, "");
    ln = ln.replace(/este\s+chamado\s+est[aá]\s+sendo\s+tratado\s+sob\s+protocolo\s*:\s*\S+\s*/gi, "");
    if (!ln.trim()) continue;

    // Polimento ortográfico e adaptação de voz para TruckPag
    ln = ln.replace(/\benvio\s+em\s+an[aá]lise\s+o\s+extrato\s+para\s+confer[eê]ncia\b/gi, "Encaminhamos o extrato para conferência");
    ln = ln.replace(/\benvio\s+em\s+anexo\s+o\s+extrato\s+para\s+confer[eê]ncia\b/gi, "Encaminhamos em anexo o extrato para conferência");
    ln = ln.replace(/\bap[oó]s\s+analise\b/gi, "após análise");
    ln = ln.replace(/\bpara\s+conferencia\b/gi, "para conferência");
    ln = ln.replace(/\bdevido\s+a\s+cobran[cç]a\b/gi, "devido à cobrança");
    ln = ln.replace(/\bem\s+seu\s+extrato\b/gi, "no seu extrato");
    ln = ln.replace(/\bna\s+plataforma\s+(da\s+)?(movemais|connectcar|conect)\b/gi, "no sistema da operadora");
    ln = ln.replace(/\b(movemais|connectcar|conect)\b/gi, "operadora");
    ln = ln.replace(/\b(informamos|confirmamos|solicitamos|encaminhamos|realizamos|efetuamos)\s+que\b/gi, function(m) { return m; });
    kept.push(ln.trim());
  }

  while (kept.length > 0 && kept[kept.length - 1] === "") kept.pop();
  return kept.join("\n").trim();
}

// =========================================================================
// FLUXO 1: ISENÇÃO (MANUAL NO E-MAIL + LEITURA AUTOMÁTICA)
// =========================================================================
function enviarAberturaIsencaoCliente(t, managerCopy, optActingOperator) {
  if (!t.clientEmail) return { sent: false, threadId: "", subject: "" };
  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var cliente = t.client || "Cliente";
  var proto = t.ipProtocol || "-";
  var info = getExemptionTariffInfo(t);
  var progDate = String(t.titleEmissionDate || t.returnDate || "").trim();
  if (!progDate || progDate === "A definir") progDate = "a definir";
  var assunto = "TruckPag • Solicitação de Isenção Registrada • " + cliente + (t.ipProtocol ? (" • Protocolo " + proto) : "");
  var corpo = "Este chamado refere-se à sua solicitação de isenção e está sendo tratado sob protocolo: " + proto + ".\n\n" +
              "A aplicação da isenção foi programada para " + progDate + ". Não é necessário abrir novo contato solicitando retorno antes dessa data; assim que o processamento for concluído, confirmaremos por este mesmo canal.";
  var detalhes = {
    "Solicitação": "Isenção",
    "Tarifa": info.title,
    "Valor total a isentar": t.value || "-",
    "Previsão / Programação": progDate
  };
  var html = buildTruckPagEmailHtml("Solicitação de Isenção Registrada", "Olá, <strong>" + escapeHtmlGs(cliente) + "</strong>!", corpo, detalhes, operador, "", "", "");
  if (proto && proto !== "-") {
    html = html.replace(
      "sob protocolo: " + escapeHtmlGs(proto),
      "sob protocolo: <strong>" + escapeHtmlGs(proto) + "</strong>"
    );
  }
  return sendNewHtmlMail(t.clientEmail, assunto, html, corpo, operador, managerCopy, "", "", null);
}

function v94BuildGmailThreadUrl_(record, acao) {
  var tid = "";
  if (acao === "isencao_realizada") {
    tid = record && (record.financeThreadId || record.clientThreadId || record.partnerThreadId);
  } else {
    tid = record && (record.financeThreadId || record.partnerThreadId || record.clientThreadId);
  }
  if (!tid) return "";
  return "https://mail.google.com/mail/u/0/#inbox/" + encodeURIComponent(String(tid).trim());
}

function v85BuildExemptionEmailButtonsHtml(ticketId, recordOpt) {
  var approveLogUrl = v93BuildActionUrl_(ticketId, "aprovar");
  return (
    '<div style="margin:18px 0 14px;padding:14px 16px;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:6px;">' +
      '<div style="font-size:11px;font-weight:700;color:#334155;text-transform:uppercase;letter-spacing:0.4px;margin-bottom:8px;">Aprovação da Gestão</div>' +
      '<a href="' + escapeHtmlGs(approveLogUrl) + '" style="display:inline-block;padding:10px 16px;background:#14C759;color:#06110A;font-weight:800;font-size:12.5px;text-decoration:none;border-radius:5px;">Aprovado, de acordo</a>' +
    '</div>'
  );
}

function enviarSolicitacaoIsencaoFinanceiro(t, managerCopy, optActingOperator) {
  var finEmail = PARTNER_EMAILS["Financeiro"] || "";
  if (!finEmail) return { sent: false, threadId: "", subject: "" };

  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var cliente = t.client || "Cliente";
  var info = getExemptionTariffInfo(t);
  var clienteLabel = t.clientId ? (cliente + " (ID " + t.clientId + ")") : cliente;
  var assunto = buildExemptionFinanceSubject(t);
  var visibleManagerCc = (!TEST_MODE && EXIGIR_APROVACAO_GESTOR) ? MANAGER_APPROVER_EMAIL : "";

  // Removido Protocolo da tabela (mantém apenas o Protocolo TruckPag no rodapé inferior)
  var detalhes = {
    "Cliente": clienteLabel,
    "Produto": t.product || "PEDÁGIO",
    "Tipo de Tarifa": info.title,
    "Número do Título": t.invoiceTitle || "-",
    "Vencimento": t.titleDueDate || "",
    "Valor Unitário": t.unitValue || "",
    "Quantidade": t.qty ? (t.qty + "x") : "",
    "Valor total a isentar": t.value || "-"
  };

  var saudacao = EXIGIR_APROVACAO_GESTOR
    ? "Olá, <strong>equipe financeira</strong> e <strong>Fábio</strong>!"
    : "Olá, <strong>equipe financeira</strong>!";

  var corpo = "Solicitamos a isenção da " + info.title.toLowerCase() + " de " + info.prodLower + " para o título abaixo, devido a um erro operacional que gerou a cobrança:";
  var rodape = EXIGIR_APROVACAO_GESTOR
    ? "Ficamos no aguardo da aprovação da gestão respondendo a este e-mail e, na sequência, da confirmação de aplicação da isenção pelo Financeiro nesta mesma conversa."
    : "Ficamos no aguardo da confirmação da aplicação da isenção respondendo a este e-mail.";

  var plain = "Olá!\n\n" + corpo + "\n\n" +
              "- Cliente: " + clienteLabel + "\n" +
              "- Título: " + (t.invoiceTitle || "-") + "\n" +
              "- Valor total a isentar: " + (t.value || "-") + "\n\n" +
              rodape + "\n\nAtenciosamente,\n" + operador + "\nTruckPag\n" +
              AUTO_REF_LABEL + " " + (t.ipProtocol || t.id);

  var hiddenRef = "RefInterna:" + (t.id || "") + (t.ipProtocol ? (" Protocolo:" + t.ipProtocol) : "");
  var html = buildTruckPagEmailHtml("Solicitação de Isenção • " + info.title, saudacao, corpo, detalhes, operador, rodape, t.id, t.ipProtocol || t.id, hiddenRef) + v85BuildExemptionEmailButtonsHtml(t.id, t);
  return sendNewHtmlMail(finEmail, assunto, html, plain, operador, managerCopy, visibleManagerCc, t.id, null);
}

function enviarConclusaoIsencaoCliente(t, managerCopy, optActingOperator) {
  if (!t.clientEmail) return { sent: false, threadId: "" };
  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var cliente = t.client || "Cliente";
  var proto = t.ipProtocol || "-";
  var baseSubj = t.autoEmailSubject || ("TruckPag • Solicitação de Isenção Registrada • " + cliente + (t.ipProtocol ? (" • Protocolo " + proto) : ""));
  var corpo = "Este chamado está sendo tratado sob protocolo: " + proto + "\n\n" +
              "Em retorno à sua solicitação, informamos que os valores abaixo foram isentos da sua fatura atual.";
  var rodape = "Dúvidas, permanecemos à disposição.";
  var detalhes = {
    "Nome do cliente": cliente,
    "Número do título": t.invoiceTitle || "-",
    "Desconto aplicado": t.value || "-"
  };
  var plain = "Olá, " + cliente + "!\n\n" + corpo + "\n\n" +
              "Nome do cliente: " + cliente + "\n" +
              "Número do título: " + (t.invoiceTitle || "-") + "\n" +
              "Desconto aplicado: " + (t.value || "-") + "\n\n" +
              rodape + "\n\nAtenciosamente,\n" + operador + "\nTruckPag";

  var html = buildTruckPagEmailHtml("Isenção Aplicada ✓", "Olá, <strong>" + escapeHtmlGs(cliente) + "</strong>!", corpo, detalhes, operador, rodape, "", t.ipProtocol || "");
  return replyOrSendToClientThread(t, baseSubj, html, plain, operador, managerCopy);
}

// =========================================================================
// FLUXO 2: EXCEÇÃO VPO (CLIENTE COM PLACAS + MOVEMAIS COM SIM/NÃO EM ANEXO
//          + LEITURA INTELIGENTE: EM PROCESSO vs. SUCESSO vs. PENDÊNCIA)
// =========================================================================
function enviarAberturaVpoCliente(t, managerCopy, optActingOperator) {
  if (!t.clientEmail) return { sent: false, threadId: "", subject: "" };
  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var cliente = t.client || "Cliente";
  var proto = t.ipProtocol || "-";
  var platesStr = String(t.vpoPlates || "").trim() || (t.vpoAttachmentName ? "Conforme planilha encaminhada" : "-");
  var assunto = "TruckPag • Solicitação Registrada • " + cliente + (t.ipProtocol ? (" • Protocolo " + proto) : "");
  var corpo = "Este chamado está sendo tratado sob protocolo: " + proto + "\n\n" +
              "Recebemos a sua solicitação de Exceção de VPO para a(s) placa(s) abaixo e já estamos em tratativa junto à operadora responsável. Assim que tivermos atualização ou conclusão, retornaremos por este canal.";
  var detalhes = {
    "Solicitação": "Exceção de VPO",
    "Protocolo": proto,
    "CNPJ ANTT": t.vpoCnpj || "",
    "Placas no processo": platesStr
  };
  var plain = corpo + "\n\nPlacas no processo: " + platesStr;
  var html = buildTruckPagEmailHtml("Solicitação Registrada", "Olá, <strong>" + escapeHtmlGs(cliente) + "</strong>!", corpo, detalhes, operador, "", "", t.ipProtocol || "");
  return sendNewHtmlMail(t.clientEmail, assunto, html, plain, operador, managerCopy, "", "", null);
}

function saveVpoAttachmentToDriveGs(vpoAttachment, ticketId, clientName) {
  try {
    if (!vpoAttachment || !vpoAttachment.base64) return "";
    var decoded = Utilities.base64Decode(String(vpoAttachment.base64));
    var attName = String(vpoAttachment.name || "placas_excecao_vpo.csv").trim();
    var mime = String(vpoAttachment.mimeType || "application/octet-stream").trim();
    var blob = Utilities.newBlob(decoded, mime, (ticketId ? ticketId + "_" : "") + attName);

    var folderName = "TruckPag_VPO_Anexos";
    var folders = DriveApp.getFoldersByName(folderName);
    var folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(folderName);

    var file = folder.createFile(blob);
    file.setDescription("VPO " + (ticketId || "") + " - " + (clientName || ""));
    try { file.setSharing(DriveApp.Access.DOMAIN_WITH_LINK, DriveApp.Permission.VIEW); } catch (eSh) {}
    return file.getUrl() || "";
  } catch (eDr) {
    Logger.log("Falha ao salvar anexo VPO no Drive: " + eDr);
    return "";
  }
}

function enviarSolicitacaoVpoMoveMais(t, vpoAttachment, extraDetailsText, managerCopy, optActingOperator) {
  var mmEmail = PARTNER_EMAILS["MoveMais"] || "";
  if (!mmEmail) return { sent: false, threadId: "", subject: "" };

  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var cliente = String(t.client || "Cliente").trim();
  var cnpj = String(t.vpoCnpj || "").trim();
  var plates = String(t.vpoPlates || "").trim();

  var attachmentsArr = [];
  var attName = String(t.vpoAttachmentName || "").trim();
  if (vpoAttachment && vpoAttachment.base64 && !t.vpoAttachmentUrl) {
    t.vpoAttachmentUrl = saveVpoAttachmentToDriveGs(vpoAttachment, t.id, cliente);
  }
  if (vpoAttachment && vpoAttachment.base64) {
    try {
      var decoded = Utilities.base64Decode(String(vpoAttachment.base64));
      attName = String(vpoAttachment.name || attName || "placas_excecao_vpo.csv").trim();
      var mime = String(vpoAttachment.mimeType || "application/octet-stream").trim();
      var blob = Utilities.newBlob(decoded, mime, attName);
      attachmentsArr.push(blob);
    } catch (eAtt) {
      Logger.log("Falha ao decodificar anexo VPO: " + eAtt);
    }
  }

  var hasAttachment = attachmentsArr.length > 0 || !!attName;
  var hasPlates = !!plates;

  // Assunto limpo para a MoveMais (SEM protocolo IP visível)
  var assunto = "Solicitação de Exceção VPO • " + cliente + (cnpj ? (" (CNPJ: " + cnpj + ")") : "");

  var trechoPlacas = (hasAttachment && hasPlates)
    ? "as placas em anexo (também listadas abaixo)"
    : (hasAttachment ? "as placas em anexo" : "as placas informadas abaixo");

  var corpo = "Gostaria de solicitar a criação de uma exceção para " + trechoPlacas +
              ", a fim de que passem a receber o VPO em nome do nosso cliente transportador " +
              cliente + " (CNPJ: " + (cnpj || "-") + ").";

  // Planilha / Arquivo exibe apenas "Sim" ou "Não"
  var detalhes = {
    "Cliente Transportador": cliente,
    "CNPJ ANTT": cnpj || "-",
    "Solicitação": "Exceção de VPO",
    "Placas": hasPlates ? plates : (hasAttachment ? "Conforme arquivo em anexo" : "-"),
    "Planilha / Arquivo": hasAttachment ? "Sim" : "Não"
  };

  var rodape = "Ficamos no aguardo da confirmação de cadastro respondendo a este e-mail.";
  var hiddenRef = "RefInterna:" + (t.id || "") + (t.ipProtocol ? (" Protocolo:" + t.ipProtocol) : "");
  var plain = "Olá, equipe MoveMais!\n\n" + corpo + "\n\n" +
              "- Cliente Transportador: " + cliente + "\n" +
              "- CNPJ ANTT: " + (cnpj || "-") + "\n" +
              "- Placas: " + (hasPlates ? plates : "Em anexo") + "\n" +
              "- Planilha / Arquivo: " + (hasAttachment ? "Sim" : "Não") + "\n\n" +
              rodape + "\n\nAtenciosamente,\n" + operador + "\nTruckPag";

  var html = buildTruckPagEmailHtml("Solicitação de Exceção de VPO", "Olá, equipe <strong>MoveMais</strong>!", corpo, detalhes, operador, rodape, "", "", hiddenRef);
  return sendNewHtmlMail(mmEmail, assunto, html, plain, operador, managerCopy, "", t.ipProtocol || t.id, attachmentsArr);
}

function enviarConclusaoVpoCliente(t, managerCopy, optActingOperator) {
  if (!t.clientEmail) return { sent: false, threadId: "" };
  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var cliente = t.client || "Cliente";
  var proto = t.ipProtocol || "-";
  var baseSubj = t.autoEmailSubject || ("TruckPag • Solicitação Registrada • " + cliente + (t.ipProtocol ? (" • Protocolo " + proto) : ""));
  var corpo = "Este chamado está sendo tratado sob protocolo: " + proto + "\n\n" +
              "Em retorno à sua solicitação, informamos que a exceção de VPO foi cadastrada e concluída com sucesso para os dados abaixo.";
  var rodape = "Dúvidas, permanecemos à disposição.";
  var detalhes = {
    "Cliente Transportador": cliente,
    "CNPJ ANTT": t.vpoCnpj || "-",
    "Placas liberadas": t.vpoPlates || "Conforme relação encaminhada"
  };
  var plain = "Olá, " + cliente + "!\n\n" + corpo + "\n\n" +
              "Cliente: " + cliente + "\n" +
              "CNPJ ANTT: " + (t.vpoCnpj || "-") + "\n" +
              "Placas: " + (t.vpoPlates || "Conforme relação encaminhada") + "\n\n" +
              rodape + "\n\nAtenciosamente,\n" + operador + "\nTruckPag";

  var html = buildTruckPagEmailHtml("Exceção de VPO Concluída ✓", "Olá, <strong>" + escapeHtmlGs(cliente) + "</strong>!", corpo, detalhes, operador, rodape, "", t.ipProtocol || "");
  return replyOrSendToClientThread(t, baseSubj, html, plain, operador, managerCopy);
}

// =========================================================================
// FLUXO 3: CONTESTAÇÃO (EIXO INDEVIDO, COBRANÇA EM DUPLICIDADE E AUTUAÇÃO)
// =========================================================================
function buildContestPassagesTableHtml_(cRows, cSubtype, fallbackTicket) {
  var rows = Array.isArray(cRows) && cRows.length > 0 ? cRows : [];
  var upperSub = String(cSubtype || "DIVERGENCIA_EIXOS").toUpperCase();
  var isDuplicidade = (upperSub === "DUPLICIDADE");
  var showCorrectAxle = (upperSub === "DIVERGENCIA_EIXOS");

  if (!rows.length && fallbackTicket) {
    rows = [{
      txId: fallbackTicket.contestTransactionId || "-",
      plate: fallbackTicket.vpoPlates || fallbackTicket.client || "-",
      dateTime: fallbackTicket.contestDateTime || fallbackTicket.startDate || "-",
      plaza: fallbackTicket.contestPlaza || "-",
      axleCharged: fallbackTicket.contestAxleCharged || "-",
      axleCorrect: fallbackTicket.contestAxleCorrect || "-",
      value: fallbackTicket.value || "-"
    }];
  }
  var thStyle = 'padding:8px 10px;background:#0F172A;color:#FFFFFF;font-size:11px;font-weight:700;text-align:left;border:1px solid #CBD5E1;';
  var tdStyle = 'padding:8px 10px;color:#0F172A;font-size:11.5px;border:1px solid #E2E8F0;background:#FFFFFF;';

  if (isDuplicidade) {
    var headDup = '<tr>' +
      '<th style="' + thStyle + '">Placa</th>' +
      '<th style="' + thStyle + '">Local / Concessionária / Praça</th>' +
      '<th style="' + thStyle + '">Data / Hora</th>' +
      '<th style="' + thStyle + '">Valor(es)</th>' +
    '</tr>';
    var bodyDup = "";
    for (var d = 0; d < rows.length; d++) {
      var rd = rows[d] || {};
      bodyDup += '<tr>' +
        '<td style="' + tdStyle + 'font-weight:700;">' + escapeHtmlGs(rd.plate || "-") + '</td>' +
        '<td style="' + tdStyle + '">' + escapeHtmlGs(rd.plaza || "-") + '</td>' +
        '<td style="' + tdStyle + '">' + escapeHtmlGs(rd.dateTime || "-") + '</td>' +
        '<td style="' + tdStyle + 'font-weight:700;">' + escapeHtmlGs(rd.value || rd.values || "-") + '</td>' +
      '</tr>';
    }
    return '<table role="presentation" style="width:100%;border-collapse:collapse;margin:12px 0 18px;">' + headDup + bodyDup + '</table>';
  }

  var head = '<tr>' +
    '<th style="' + thStyle + '">ID Transaction</th>' +
    '<th style="' + thStyle + '">Placa</th>' +
    '<th style="' + thStyle + '">Data / Hora</th>' +
    '<th style="' + thStyle + '">Praça / Concessionária / Local</th>' +
    '<th style="' + thStyle + '">Eixo Cobrado</th>' +
    (showCorrectAxle ? '<th style="' + thStyle + '">Eixo Correto</th>' : '') +
  '</tr>';

  var body = "";
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i] || {};
    body += '<tr>' +
      '<td style="' + tdStyle + 'font-family:monospace;">' + escapeHtmlGs(r.txId || "-") + '</td>' +
      '<td style="' + tdStyle + 'font-weight:700;">' + escapeHtmlGs(r.plate || "-") + '</td>' +
      '<td style="' + tdStyle + '">' + escapeHtmlGs(r.dateTime || "-") + '</td>' +
      '<td style="' + tdStyle + '">' + escapeHtmlGs(r.plaza || "-") + '</td>' +
      '<td style="' + tdStyle + 'text-align:center;">' + escapeHtmlGs(r.axleCharged || "-") + '</td>' +
      (showCorrectAxle ? '<td style="' + tdStyle + 'text-align:center;font-weight:800;color:#059669;">' + escapeHtmlGs(r.axleCorrect || "-") + '</td>' : '') +
    '</tr>';
  }
  return '<table role="presentation" style="width:100%;border-collapse:collapse;margin:12px 0 18px;">' + head + body + '</table>';
}

function enviarAberturaContestacaoCliente(t, payload, managerCopy, optActingOperator) {
  if (!t.clientEmail) return { sent: false, threadId: "", subject: "" };
  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var cliente = t.client || "Cliente";
  var proto = t.ipProtocol || "-";
  var cSubtype = String(t.contestSubtype || "DIVERGENCIA_EIXOS").toUpperCase();
  var cRows = (payload && Array.isArray(payload.contestRows)) ? payload.contestRows : (Array.isArray(t.contestRows) ? t.contestRows : []);

  var assunto = "TruckPag • Solicitação Registrada • " + cliente + (t.ipProtocol ? (" • Protocolo " + proto) : "");
  var corpo = "Este chamado está sendo tratado sob protocolo: " + proto + "\n\n" +
              "Recebemos a sua solicitação de Contestação e já estamos em tratativa junto à operadora responsável. Assim que tivermos atualização ou conclusão, retornaremos por este canal.";

  var tableHtml = buildContestPassagesTableHtml_(cRows, cSubtype, t);
  var baseHtml = buildTruckPagEmailHtml("Solicitação Registrada", "Olá, <strong>" + escapeHtmlGs(cliente) + "</strong>!", corpo, {}, operador, "", "", proto);
  var sigMarker = '<div style="border-top:1px solid #E5E7EB;padding-top:16px;margin-top:20px;';
  if (baseHtml.indexOf(sigMarker) !== -1) {
    baseHtml = baseHtml.replace(sigMarker, tableHtml + sigMarker);
  }

  var plainLines = [
    "Solicitação Registrada",
    "Olá, " + cliente + "!",
    "",
    "Este chamado está sendo tratado sob protocolo: " + proto,
    "",
    "Recebemos a sua solicitação de Contestação e já estamos em tratativa junto à operadora responsável. Assim que tivermos atualização ou conclusão, retornaremos por este canal.",
    ""
  ];
  for (var i = 0; i < cRows.length; i++) {
    var r = cRows[i] || {};
    if (cSubtype === "DUPLICIDADE") {
      plainLines.push((r.plate || "-") + " | " + (r.plaza || "-") + " | " + (r.dateTime || "-") + " | Valor(es): " + (r.value || "-"));
    } else {
      plainLines.push((r.txId || "-") + " | " + (r.plate || "-") + " | " + (r.dateTime || "-") + " | " + (r.plaza || "-") + " | Cobrado: " + (r.axleCharged || "-") + " | Correto: " + (r.axleCorrect || "-"));
    }
  }
  return sendNewHtmlMail(t.clientEmail, assunto, baseHtml, plainLines.join("\n"), operador, managerCopy, "", proto, null);
}

function enviarSolicitacaoContestacaoOperadora(t, payload, managerCopy, optActingOperator) {
  var partnerName = t.terceiro || "MoveMais";
  var partnerEmail = resolvePartnerEmailGs(partnerName) || PARTNER_EMAILS["MoveMais"] || "";
  if (!partnerEmail) return { sent: false, threadId: "", subject: "" };

  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var cliente = String(t.client || "Cliente").trim();
  var cSubtype = String(t.contestSubtype || "DIVERGENCIA_EIXOS").toUpperCase();
  var cRows = (payload && Array.isArray(payload.contestRows)) ? payload.contestRows : (Array.isArray(t.contestRows) ? t.contestRows : []);

  var contestAttachments = [];
  var attList = (payload && Array.isArray(payload.contestAttachments)) ? payload.contestAttachments : [];
  if (!attList.length && payload && payload.contestAttachment) attList = [payload.contestAttachment];

  for (var a = 0; a < attList.length; a++) {
    var attObj = attList[a];
    if (attObj && attObj.base64) {
      try {
        var fName = String(attObj.name || ("comprovante_" + (a + 1) + ".pdf")).trim();
        var fMime = String(attObj.mimeType || "application/octet-stream").trim();
        contestAttachments.push(Utilities.newBlob(Utilities.base64Decode(String(attObj.base64)), fMime, fName));
      } catch (eAttC) {
        Logger.log("Falha ao anexar arquivo de contestação: " + eAttC);
      }
    }
  }
  if (!contestAttachments.length && t.contestPdfBase64) {
    try {
      contestAttachments.push(Utilities.newBlob(Utilities.base64Decode(String(t.contestPdfBase64)), "application/pdf", String(t.contestPdfName || "contestacao.pdf").trim()));
    } catch (ePdf) {}
  }

  var subtypeTitle = cSubtype === "DUPLICIDADE"
    ? "Cobrança em Duplicidade"
    : (cSubtype === "AUTUACAO" ? "Notificação de Autuação" : "Divergência de Eixos");

  var cSubject = "Solicitação de Contestação (" + subtypeTitle + ") • " + cliente;

  var introText = "";
  if (cSubtype === "DUPLICIDADE") {
    introText =
      "Em nosso relatório com as passagens enviadas diretamente pela " + partnerName + ", identificamos registro(s) de passagem em duplicidade na mesma data e horário, conforme detalhamento abaixo.\n\n" +
      "Ao consultar diretamente na plataforma da " + partnerName + ", não localizamos essa passagem/cobrança adicional para conferência. Poderiam verificar e nos encaminhar o parecer, por gentileza?\n\n" +
      "Seguem em anexo os dados da passagem em duplicidade e o relatório da placa para análise.";
  } else if (cSubtype === "AUTUACAO") {
    introText = "Encaminhamos notificação de autuação para análise e tratativa da(s) passagem(ns) abaixo:";
  } else {
    introText = "Solicitamos a abertura de processo de contestação por divergência de eixo cobrado para a(s) passagem(ns) abaixo:";
  }

  var hasFiles = contestAttachments.length > 0;
  var detalhes = {
    "Modalidade": subtypeTitle,
    "Quantidade de registros": String(cRows.length > 0 ? cRows.length : 1),
    "Arquivo em anexo": hasFiles ? "Sim" : "Não"
  };

  var tableHtml = buildContestPassagesTableHtml_(cRows, cSubtype, t);
  var hiddenRef = "RefInterna:" + (t.id || "") + (t.ipProtocol ? (" Protocolo:" + t.ipProtocol) : "");

  var baseHtml = buildTruckPagEmailHtml(
    "Solicitação de Contestação • " + subtypeTitle,
    "Olá, equipe <strong>" + escapeHtmlGs(partnerName) + "</strong>!",
    introText,
    detalhes,
    operador,
    "Ficamos no aguardo do parecer respondendo a este e-mail.",
    "",
    "",
    hiddenRef
  );
  var sigMarker = '<div style="border-top:1px solid #E5E7EB;padding-top:16px;margin-top:20px;';
  if (baseHtml.indexOf(sigMarker) !== -1) {
    baseHtml = baseHtml.replace(sigMarker, tableHtml + sigMarker);
  }

  var plainLines = [
    "Olá, equipe " + partnerName + "!",
    "",
    introText,
    "",
    "Modalidade: " + subtypeTitle,
    "Arquivo em anexo: " + (hasFiles ? "Sim" : "Não"),
    ""
  ];
  for (var cr = 0; cr < cRows.length; cr++) {
    var rObj = cRows[cr] || {};
    if (cSubtype === "DUPLICIDADE") {
      plainLines.push((rObj.plate || "-") + " | " + (rObj.plaza || "-") + " | " + (rObj.dateTime || "-") + " | Valor(es): " + (rObj.value || "-"));
    } else {
      plainLines.push((rObj.txId || "-") + " | " + (rObj.plate || "-") + " | " + (rObj.dateTime || "-") + " | " + (rObj.plaza || "-") + " | " + (rObj.axleCharged || "-") + (cSubtype === "DIVERGENCIA_EIXOS" ? (" | " + (rObj.axleCorrect || "-")) : ""));
    }
  }
  plainLines.push("", "Ficamos no aguardo do parecer respondendo a este e-mail.");

  return sendNewHtmlMail(partnerEmail, cSubject, baseHtml, plainLines.join("\n"), operador, managerCopy, "", t.ipProtocol || t.id, contestAttachments);
}

function enviarConclusaoContestacaoTruckPagCliente(t, partnerReplyCleanText, managerCopy, optAttachmentsArr, optActingOperator) {
  if (!t.clientEmail) return { sent: false, threadId: "" };
  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var cliente = t.client || "Cliente";
  var proto = t.ipProtocol || "-";
  var baseSubj = t.autoEmailSubject || ("TruckPag • Solicitação Registrada • " + cliente + (t.ipProtocol ? (" • Protocolo " + proto) : ""));
  var cSubtype = String(t.contestSubtype || "").toUpperCase();
  var rawNorm = String(partnerReplyCleanText || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  var isSplitOrDupExplanation = (cSubtype === "DUPLICIDADE") ||
    /\b(vale\s*pedagio|contrato\s*principal|parcialmente\s*no\s*saldo|apresentado\s*como\s*2\s*vezes|duas\s*vezes|extrato\s*para\s*conferencia)\b/.test(rawNorm);

  var translated = traduzirRetornoOperadoraParaTruckPag_(partnerReplyCleanText, t.terceiro || "MoveMais");
  var tituloFinal = isSplitOrDupExplanation
    ? "Retorno de Análise • Passagem Verificada ✓"
    : "Contestação Realizada junto à Concessionária ✓";

  var corpo = "Este chamado está sendo tratado sob protocolo: " + proto + ".\n\n" +
              (translated || "Informamos que realizamos a contestação da passagem junto à concessionária responsável. Em caso de procedência, o acompanhamento e a conferência do estorno ficam disponíveis diretamente no seu extrato.");

  var detalhesFinal = {
    "Placa(s)": t.vpoPlates || "",
    "Eixo cobrado": t.contestAxleCharged || "",
    "Data de abertura": t.startDate || "",
    "ID Transaction": t.contestTransactionId || ""
  };

  var rodape = "Caso permaneça qualquer dúvida, estamos à disposição!";
  var plain = "Olá, " + cliente + "!\n\n" + corpo + "\n\n" + rodape + "\n\nAtenciosamente,\n" + operador + "\nTruckPag";

  var html = buildTruckPagEmailHtml(tituloFinal, "Olá, <strong>" + escapeHtmlGs(cliente) + "</strong>!", corpo, detalhesFinal, operador, rodape, "", "");
  if (proto && proto !== "-") {
    html = html.replace("sob protocolo: " + escapeHtmlGs(proto), "sob protocolo: <strong>" + escapeHtmlGs(proto) + "</strong>");
  }
  return replyOrSendToClientThread(t, baseSubj, html, plain, operador, managerCopy, optAttachmentsArr || null);
}

// =========================================================================
// FLUXO 4: COBRANÇA FORA DA TAG (MOVEMAIS & CONECT APENAS)
// =========================================================================
function parseForaTagItemsGs_(t, payload) {
  if (payload && Array.isArray(payload.foraTagItems) && payload.foraTagItems.length > 0) {
    return payload.foraTagItems;
  }
  if (t && t.foraTagJson) {
    try {
      var parsed = JSON.parse(String(t.foraTagJson));
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch (eJ) {}
  }
  var plates = String((t && t.vpoPlates) || "").split(/[,;]+/).map(function(s) { return s.trim(); }).filter(Boolean);
  var link = String((t && t.bitrixLink) || "").trim();
  if (plates.length > 0) {
    return plates.map(function(p) { return { plate: p, link: link || "-" }; });
  }
  return [];
}

function buildForaTagTableHtml_(items) {
  var rows = Array.isArray(items) ? items : [];
  if (!rows.length) return "";
  var thStyle = 'padding:8px 12px;background:#0F172A;color:#FFFFFF;font-size:11px;font-weight:700;text-align:left;border:1px solid #CBD5E1;';
  var tdStyle = 'padding:8px 12px;color:#0F172A;font-size:12px;border:1px solid #E2E8F0;background:#FFFFFF;word-break:break-all;';
  var html = '<table role="presentation" style="width:100%;border-collapse:collapse;margin:12px 0 18px;">' +
    '<tr>' +
      '<th style="' + thStyle + 'width:28%;">Placa</th>' +
      '<th style="' + thStyle + '">Plataforma / Concessionária</th>' +
    '</tr>';
  for (var i = 0; i < rows.length; i++) {
    var it = rows[i] || {};
    var lk = String(it.link || "-").trim();
    var linkCell = /^https?:\/\//i.test(lk)
      ? '<a href="' + escapeHtmlGs(lk) + '" target="_blank" style="color:#0284C7;text-decoration:underline;font-weight:600;">' + escapeHtmlGs(lk) + '</a>'
      : escapeHtmlGs(lk || "-");
    html += '<tr>' +
      '<td style="' + tdStyle + 'font-weight:800;font-family:monospace;">' + escapeHtmlGs(it.plate || "-") + '</td>' +
      '<td style="' + tdStyle + '">' + linkCell + '</td>' +
    '</tr>';
  }
  html += '</table>';
  return html;
}

function enviarAberturaForaTagCliente(t, payload, managerCopy, optActingOperator) {
  if (!t.clientEmail) return { sent: false, threadId: "", subject: "" };
  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var cliente = t.client || "Cliente";
  var proto = t.ipProtocol || "-";
  var items = parseForaTagItemsGs_(t, payload);

  var assunto = "TruckPag • Solicitação Registrada • " + cliente + (t.ipProtocol ? (" • Protocolo " + proto) : "");
  var corpo = "Este chamado está sendo tratado sob protocolo: " + proto + "\n\n" +
              "Recebemos a sua solicitação referente a passagens pendentes fora da TAG e já encaminhamos à operadora responsável para verificação e atribuição à TAG ativa.\n\n" +
              "Importante: antes de realizar qualquer pagamento avulso na concessionária, aguarde nosso posicionamento e acompanhe seu extrato para evitar pagamento em duplicidade. Lembramos que passagens com mais de 30 dias da ocorrência não podem mais ser atribuídas à TAG pela operadora.";

  var tableHtml = buildForaTagTableHtml_(items);
  var baseHtml = buildTruckPagEmailHtml("Solicitação Registrada • Cobrança fora da TAG", "Olá, <strong>" + escapeHtmlGs(cliente) + "</strong>!", corpo, {
    "Solicitação": "Cobrança fora da TAG",
    "Protocolo": proto
  }, operador, "", "", proto);

  var sigMarker = '<div style="border-top:1px solid #E5E7EB;padding-top:16px;margin-top:20px;';
  if (tableHtml && baseHtml.indexOf(sigMarker) !== -1) {
    baseHtml = baseHtml.replace(sigMarker, tableHtml + sigMarker);
  }

  var plainLines = [
    "Olá, " + cliente + "!",
    "",
    corpo,
    ""
  ];
  for (var i = 0; i < items.length; i++) {
    plainLines.push("- Placa: " + (items[i].plate || "-") + " | Plataforma: " + (items[i].link || "-"));
  }
  return sendNewHtmlMail(t.clientEmail, assunto, baseHtml, plainLines.join("\n"), operador, managerCopy, "", proto, null);
}

function enviarSolicitacaoForaTagOperadora(t, payload, managerCopy, optActingOperator) {
  var partnerName = t.terceiro || "MoveMais";
  var partnerEmail = resolvePartnerEmailGs(partnerName) || PARTNER_EMAILS["MoveMais"] || "";
  if (!partnerEmail) return { sent: false, threadId: "", subject: "" };

  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var cliente = String(t.client || "Cliente").trim();
  var items = parseForaTagItemsGs_(t, payload);
  var platesOnly = items.map(function(x) { return x.plate; }).filter(Boolean).join(", ");

  var subject = "Solicitação de Atribuição (Cobrança fora da TAG) • " + cliente + (platesOnly ? (" • " + platesOnly) : "");

  var corpo =
    "Identificamos que a(s) placa(s) abaixo — com TAG ativa — possui(em) passagens pendentes na plataforma da respectiva concessionária.\n\n" +
    "Solicitamos a verificação e a atribuição das passagens pendentes à TAG do veículo. Considerando a janela operacional de até 7 dias para atribuição automática e o limite máximo de 30 dias para transferência à TAG, pedimos por gentileza um parecer concreto e detalhado informando:\n" +
    "• Quais passagens foram atribuídas à TAG;\n" +
    "• Quais passagens não constam mais na plataforma da concessionária e já foram registradas no extrato;\n" +
    "• Quais passagens eventualmente não puderam ser atribuídas em razão do prazo superior a 30 dias.";

  var detalhes = {
    "Cliente": cliente,
    "Solicitação": "Cobrança fora da TAG (Atribuição de passagens)",
    "Quantidade de placas": String(items.length || 1)
  };

  var tableHtml = buildForaTagTableHtml_(items);
  var hiddenRef = "RefInterna:" + (t.id || "") + (t.ipProtocol ? (" Protocolo:" + t.ipProtocol) : "");
  var baseHtml = buildTruckPagEmailHtml(
    "Solicitação de Atribuição • Cobrança fora da TAG",
    "Olá, equipe <strong>" + escapeHtmlGs(partnerName) + "</strong>!",
    corpo,
    detalhes,
    operador,
    "Ficamos no aguardo do parecer completo respondendo a este e-mail.",
    "",
    "",
    hiddenRef
  );

  var sigMarker = '<div style="border-top:1px solid #E5E7EB;padding-top:16px;margin-top:20px;';
  if (tableHtml && baseHtml.indexOf(sigMarker) !== -1) {
    baseHtml = baseHtml.replace(sigMarker, tableHtml + sigMarker);
  }

  var plainLines = [
    "Olá, equipe " + partnerName + "!",
    "",
    corpo,
    ""
  ];
  for (var i = 0; i < items.length; i++) {
    plainLines.push("- Placa: " + (items[i].plate || "-") + " | Plataforma da concessionária: " + (items[i].link || "-"));
  }
  plainLines.push("", "Ficamos no aguardo do parecer completo respondendo a este e-mail.");

  return sendNewHtmlMail(partnerEmail, subject, baseHtml, plainLines.join("\n"), operador, managerCopy, "", t.ipProtocol || t.id, null);
}

function enviarConclusaoForaTagCliente(t, partnerReplyCleanText, managerCopy, optAttachmentsArr, optActingOperator) {
  if (!t.clientEmail) return { sent: false, threadId: "" };
  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var cliente = t.client || "Cliente";
  var proto = t.ipProtocol || "-";
  var baseSubj = t.autoEmailSubject || ("TruckPag • Solicitação Registrada • " + cliente + (t.ipProtocol ? (" • Protocolo " + proto) : ""));

  var translated = traduzirRetornoOperadoraParaTruckPag_(partnerReplyCleanText, t.terceiro || "MoveMais");
  var corpo = "Este chamado está sendo tratado sob o protocolo de atendimento " + proto + ".\n\n" +
              "Em retorno à sua solicitação de verificação de passagens fora da TAG" + (t.vpoPlates ? (" (Placa(s): " + t.vpoPlates + ")") : "") + ", segue o parecer concluído junto à operadora:\n\n" +
              (translated || "As passagens elegíveis dentro do prazo regulamentar foram processadas junto à operadora. Orientamos conferir o lançamento atualizado em seu extrato TruckPag.");

  var rodape = "Orientamos acompanhar o seu extrato na plataforma TruckPag. Permanecemos à disposição!";
  var plain = "Olá, " + cliente + "!\n\n" + corpo + "\n\n" + rodape + "\n\nAtenciosamente,\n" + operador + "\nTruckPag";
  var html = buildTruckPagEmailHtml("Retorno Concluído • Cobrança fora da TAG ✓", "Olá, <strong>" + escapeHtmlGs(cliente) + "</strong>!", corpo, {
    "Solicitação": "Cobrança fora da TAG",
    "Protocolo": proto,
    "Placa(s)": t.vpoPlates || ""
  }, operador, rodape, "", proto);
  return replyOrSendToClientThread(t, baseSubj, html, plain, operador, managerCopy, optAttachmentsArr || null);
}

// =========================================================================
// RESPOSTAS INTERMEDIÁRIAS HUMANIZADAS (PARCEIRO E CLIENTE)
// =========================================================================
function dispararRespostaAoParceiroNaThread(t, mensagemParceiro, managerCopy, optActingOperator) {
  var partnerName = t.terceiro || "MoveMais";
  var partnerEmail = resolvePartnerEmailGs(partnerName);
  if (!partnerEmail) return { sent: false, threadId: "" };

  // Usa sempre o operador ativo que executou a resposta
  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var corpo = String(mensagemParceiro || "").trim();
  if (!corpo) return { sent: false, threadId: "" };

  var isExternal = isExternalPartnerGs(partnerName);
  var hiddenRef = isExternal
    ? ("RefInterna:" + (t.id || "") + (t.ipProtocol ? (" Protocolo:" + t.ipProtocol) : ""))
    : ("RefInterna:" + (t.id || ""));

  var ccList = [];
  if (BACKOFFICE_REPLY_TO) ccList.push(BACKOFFICE_REPLY_TO);
  if (!TEST_MODE && MANAGER_COPY_EMAIL) ccList.push(MANAGER_COPY_EMAIL);
  var forceCc = normalizeEmailList(ccList.join(","));

  // E-mail intermediário humanizado: apenas saudação, mensagem e assinatura (sem cabeçalho/título/tabela)
  var html = buildHumanizedReplyHtml(
    "Olá, equipe <strong>" + escapeHtmlGs(partnerName) + "</strong>!",
    corpo,
    operador,
    hiddenRef
  );
  var plain = "Olá, equipe " + partnerName + "!\n\n" + corpo + "\n\nAtenciosamente,\n" + getOperatorVisualGs(operador).nome + "\nTruckPag";

  var existingThread = null;
  if (String(t.solicitacao || "").toLowerCase() === "isenção") {
    existingThread = findRootFinanceThread(t);
  } else {
    try {
      if (t.partnerThreadId) existingThread = GmailApp.getThreadById(String(t.partnerThreadId).trim());
      if (!existingThread && t.ipProtocol) {
        var fp = GmailApp.search('"Protocolo:' + String(t.ipProtocol).replace(/"/g, "") + '"', 0, 2);
        if (fp && fp.length > 0) existingThread = fp[0];
      }
      if (!existingThread && t.id) {
        var fi = GmailApp.search('"' + String(t.id).replace(/"/g, "") + '"', 0, 2);
        if (fi && fi.length > 0) existingThread = fi[0];
      }
    } catch (eTh) {}
  }

  var opts = buildMailOptions(html, managerCopy, operador, forceCc, null);
  if (existingThread) {
    try {
      var msgs = existingThread.getMessages();
      var lastMsg = msgs[msgs.length - 1];
      lastMsg.reply(plain, Object.assign({}, opts, { to: partnerEmail }));
      var tid = tagAndCaptureThreadId("", operador, existingThread, "");
      return { sent: true, threadId: tid || existingThread.getId() };
    } catch (eRep) {
      try {
        existingThread.replyAll(plain, opts);
        return { sent: true, threadId: existingThread.getId() };
      } catch (eRep2) {}
    }
  }

  var fallbackSubj = "Solicitação de " + (t.solicitacao || "Atendimento") + " • " + (t.client || "Cliente");
  return sendNewHtmlMail(partnerEmail, fallbackSubj, html, plain, operador, managerCopy, forceCc, t.ipProtocol || t.id, null);
}

function dispararRetornoClienteNaThread(t, mensagemRetorno, managerCopy, optActingOperator) {
  if (!t.clientEmail) return { sent: false, threadId: "" };
  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var baseSubj = t.autoEmailSubject || buildCleanSubject("TruckPag", t);
  var corpo = String(mensagemRetorno || "").trim() || "Recebemos uma atualização referente à sua solicitação e seguimos acompanhando.";

  // E-mail intermediário humanizado ao cliente: sem cabeçalho preto, sem título e sem tabela repetida
  var html = buildHumanizedReplyHtml(
    "Olá, <strong>" + escapeHtmlGs(t.client || "cliente") + "</strong>!",
    corpo,
    operador,
    ""
  );
  var plain = "Olá, " + (t.client || "cliente") + "!\n\n" + corpo + "\n\nAtenciosamente,\n" + getOperatorVisualGs(operador).nome + "\nTruckPag";
  return replyOrSendToClientThread(t, baseSubj, html, plain, operador, managerCopy);
}

// =========================================================================
// MOTOR UNIFICADO DE LEITURA DE E-MAILS (SEM TRUNCAMENTO + QUEBRAS PRESERVADAS)
// =========================================================================
function extractCleanHumanReplyText(msg) {
  var rawPlain = String(msg.getPlainBody() || "");
  // Remove artefatos automáticos de link de telefone/mailto gerados pelo Gmail como <(236)%20863-7063>
  rawPlain = rawPlain
    .replace(/\s*<(?:\(\d+\)|tel:|mailto:)[^>]*>/gi, "")
    .replace(/\s*<https?:\/\/[^>]+>/gi, function(m) {
      return m.indexOf("google.com") !== -1 ? "" : m;
    });

  var lines = rawPlain.split(/\r?\n/);
  var freshLines = [];
  for (var l = 0; l < lines.length; l++) {
    var ln = lines[l].replace(/\s+$/, "");
    var trimmed = ln.trim();
    var nextLn = (l + 1 < lines.length) ? lines[l + 1].trim() : "";

    if (/^on\s.+wrote:$/i.test(trimmed) || /^em\s.+escreveu:$/i.test(trimmed)) break;
    if (/^(em|on)\s.+\d{4}/i.test(trimmed) && /escreveu:|wrote:$/i.test(nextLn)) break;
    if (/^(de|from|enviado|sent):\s/i.test(trimmed)) break;
    if (trimmed.indexOf("-----Original Message-----") !== -1 || trimmed.indexOf("-----Mensagem original-----") !== -1) break;
    if (trimmed.indexOf("________________________________") === 0) break;
    if (trimmed.indexOf(">") === 0) continue;
    if (trimmed === "--") break;

    if (!trimmed) {
      if (freshLines.length > 0 && freshLines[freshLines.length - 1] !== "") {
        freshLines.push("");
      }
    } else {
      freshLines.push(trimmed);
    }
  }
  while (freshLines.length > 0 && freshLines[freshLines.length - 1] === "") {
    freshLines.pop();
  }
  return freshLines.join("\n").replace(/~+/g, "ç").trim();
}

function isMessageFromPlatform_(msg) {
  var fromRaw = String(msg.getFrom() || "");
  if (fromRaw.indexOf("TruckPag •") !== -1 || fromRaw.indexOf("(via TruckPag)") !== -1) return true;
  return false;
}

function isUnquotedSystemTemplate(cleanTopText) {
  var low = String(cleanTopText || "").toLowerCase();
  if (!low) return true;
  if (low.indexOf(AUTO_REF_LABEL.toLowerCase()) !== -1) return true;
  if (low.indexOf("solicitamos a isenção da ") !== -1 || low.indexOf("solicitamos a isencao da ") !== -1) return true;
  if (low.indexOf("gostaria de solicitar a criação de uma exceção") !== -1 || low.indexOf("gostaria de solicitar a criacao de uma excecao") !== -1) return true;
  if (low.indexOf("solicitamos a abertura de processo de contestação") !== -1) return true;
  if (low.indexOf("identificamos registro(s) de passagem em duplicidade") !== -1) return true;
  if (low.indexOf("possui(em) passagens pendentes na plataforma") !== -1) return true;
  if (low.indexOf("informamos que o seu chamado de contestação") !== -1) return true;
  if (low.indexOf("truckpag meios de pagamento") !== -1) return true;
  return false;
}

function extractMessageAttachmentsBlobs_(msg) {
  var blobs = [];
  try {
    var atts = msg.getAttachments();
    if (atts && atts.length > 0) {
      for (var i = 0; i < atts.length; i++) {
        blobs.push(atts[i].copyBlob());
      }
    }
  } catch (eAtt) {}
  return blobs;
}

function processarLeituraRespostasIsencao() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(8000)) return { processed: 0, locked: true };

  var processedCount = 0;
  try {
    var sheet = getOrCreateSheet("Demandas", HEADERS);
    ensureHeaders(sheet);
    var data = sheet.getDataRange().getDisplayValues();
    if (!data || data.length <= 1) return { processed: 0 };

    var headers = data[0];
    var statusCol = headers.indexOf("status");
    var solCol = headers.indexOf("solicitacao");
    var finSentCol = headers.indexOf("financeSentAt");
    var partSentCol = headers.indexOf("partnerNotifiedAt");

    var targetApprover = String(MANAGER_APPROVER_EMAIL || "").trim().toLowerCase();
    var finTargetEmail = String(PARTNER_EMAILS["Financeiro"] || "").trim().toLowerCase();
    var mmTargetEmail  = String(PARTNER_EMAILS["MoveMais"] || "").trim().toLowerCase();
    var ccTargetEmail  = String(PARTNER_EMAILS["ConnectCar"] || PARTNER_EMAILS["Conect"] || "").trim().toLowerCase();
    var testAllowedSender = String(BACKOFFICE_REPLY_TO || "").trim().toLowerCase();
    var activeUserEmail = "";
    try { activeUserEmail = String(Session.getActiveUser().getEmail() || "").trim().toLowerCase(); } catch (eU) {}

    var checkedCards = 0;
    for (var i = 1; i < data.length; i++) {
      if (checkedCards >= 20) break;
      var rowStatus = String(data[i][statusCol] || "").trim().toLowerCase();
      if (rowStatus !== "em andamento") continue;

      var rowSol = String(data[i][solCol] || "").trim().toLowerCase();
      var isIsencao  = (rowSol === "isenção");
      var isVpo      = (rowSol === "exceção vpo");
      var isContest  = (rowSol.indexOf("contest") !== -1);
      var isForaTag  = (rowSol.indexOf("fora da tag") !== -1);

      var tCard = rowToTicketObj(headers, data[i]);
      var cardModified = false;

      // -----------------------------------------------------------------------
      // 0) LEITURA BIDIRECIONAL DE RESPOSTAS DO CLIENTE NA THREAD (TEXTO INTEGRAL)
      // -----------------------------------------------------------------------
      if (tCard.clientEmail && (tCard.clientThreadId || tCard.ipProtocol)) {
        var cliThread = findExistingClientThread(tCard, "");
        if (cliThread) {
          var cliMsgs = cliThread.getMessages();
          if (cliMsgs && cliMsgs.length > 1) {
            if (!tCard.clientThreadId) {
              tCard.clientThreadId = cliMsgs[0].getThread().getId();
              cardModified = true;
            }
            var lastCliMsg = cliMsgs[cliMsgs.length - 1];
            var lastCliMsgId = lastCliMsg.getId();
            if (!isMessageFromPlatform_(lastCliMsg) && String(tCard.lastNoteAt || "").indexOf(lastCliMsgId) === -1) {
              var cliFrom = String(lastCliMsg.getFrom() || "").toLowerCase();
              var expectedCliEmails = splitValidEmails(tCard.clientEmail).map(function(x) { return x.toLowerCase(); });
              var isFromClient = expectedCliEmails.some(function(em) { return cliFrom.indexOf(em) !== -1; }) ||
                                 (TEST_MODE && ((testAllowedSender && cliFrom.indexOf(testAllowedSender) !== -1) || (activeUserEmail && cliFrom.indexOf(activeUserEmail) !== -1)));
              if (isFromClient) {
                var cliClean = extractCleanHumanReplyText(lastCliMsg);
                if (cliClean && !isUnquotedSystemTemplate(cliClean)) {
                  var isSameAsInternal = (tCard.financeThreadId && tCard.clientThreadId === tCard.financeThreadId) ||
                                         (tCard.partnerThreadId && tCard.clientThreadId === tCard.partnerThreadId);
                  if (!isSameAsInternal) {
                    var cliDateBR = formatNowBRGs(lastCliMsg.getDate());
                    var cliLabel = (tCard.client || "Cliente") + " (Cliente) • E-mail";
                    tCard.description = prependObservationGs(
                      tCard.description,
                      cliLabel,
                      cliClean,
                      cliDateBR
                    );
                    tCard.lastNoteAt = lastCliMsgId;
                    tCard.waitingClient = "true";
                    if (String(tCard.vpoStatus || "").toUpperCase() !== "COMPLETED") {
                      tCard.vpoStatus = "CLIENT_PENDING_REPLY";
                    }
                    tCard.updatedAt = new Date().toISOString();
                    cardModified = true;
                    processedCount++;
                  }
                }
              }
            }
          }
        }
      }

      // -----------------------------------------------------------------------
      // A) TRATATIVA AUTOMÁTICA DE ISENÇÃO (TEXTO INTEGRAL)
      // -----------------------------------------------------------------------
      if (isIsencao) {
        var rowFinSent = finSentCol >= 0 ? String(data[i][finSentCol] || "").trim() : "";
        if (rowFinSent) {
          var curAppr = String(tCard.approvalStatus || "").trim().toUpperCase();
          if (curAppr !== "REJECTED" && curAppr !== "COMPLETED" && String(tCard.exemptConfirmed) !== "true") {
            var rootThread = findRootFinanceThread(tCard);
            if (rootThread) {
              var msgs = rootThread.getMessages();
              if (msgs && msgs.length > 1) {
                checkedCards++;
                if (!tCard.financeThreadId) { tCard.financeThreadId = rootThread.getId(); cardModified = true; }

                var isAlreadyApproved = (!EXIGIR_APROVACAO_GESTOR) || (curAppr === "APPROVED") || (curAppr === "WAITING_FINANCE_REPLY");

                if (!isAlreadyApproved) {
                  for (var mIdx = 1; mIdx < msgs.length; mIdx++) {
                    var msg = msgs[mIdx];
                    if (isMessageFromPlatform_(msg)) continue;
                    var fromLower = String(msg.getFrom() || "").toLowerCase();
                    var isFromFabio = (targetApprover && fromLower.indexOf(targetApprover) !== -1) || fromLower.indexOf("fabio") !== -1;
                    var isFromTalisson = fromLower.indexOf("talisson") !== -1;
                    var isFromManager = isFromFabio || isFromTalisson;
                    var isFromTester = TEST_MODE && (
                      (testAllowedSender && fromLower.indexOf(testAllowedSender) !== -1) ||
                      (activeUserEmail && fromLower.indexOf(activeUserEmail) !== -1)
                    );
                    if (!isFromManager && !isFromTester) continue;

                    var cleanTxt = extractCleanHumanReplyText(msg);
                    if (!cleanTxt || isUnquotedSystemTemplate(cleanTxt)) continue;

                    var normTxt = cleanTxt.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                    var msgDateBR = formatNowBRGs(msg.getDate());
                    var approverDisplay = isFromTalisson ? "Talisson (Gestor)" : "Fábio Oliveira (Gestor)";

                    var isManagerNegative =
                      cleanTxt.indexOf("?") !== -1 ||
                      /\b(nao|recusad|recuso|negad|indefer|aguard|pendente|divergen|incorret|inval|impossivel|verificar|confirmar)\b/.test(normTxt);

                    if (isManagerNegative) {
                      if (tCard.approvedMsgId !== msg.getId()) {
                        tCard.approvalStatus = "REJECTED";
                        tCard.approvedAt = msg.getDate().toISOString();
                        tCard.approvedBy = approverDisplay;
                        tCard.approvedMsgId = msg.getId();
                        tCard.description = prependObservationGs(
                          tCard.description,
                          approverDisplay + " • E-mail",
                          'Retorno não aprovado / pendente de ação do operador:\n"' + cleanTxt + '"',
                          msgDateBR
                        );
                        tCard.updatedAt = new Date().toISOString();
                        cardModified = true;
                        processedCount++;
                      }
                      break;
                    }

                    var isStrictlyFinancePhrase = /\bisencao\s*(aplicad|realizad)\b/.test(normTxt) && !/\b(de\s*acordo|aprovad|aprovo|autoriz)\b/.test(normTxt);
                    if (!isStrictlyFinancePhrase) {
                      if (/\b(de\s*acordo|aprovad[oa]?|aprovo|autorizad[oa]?|autorizo|pode\s*seguir|liberad[oa]?)\b/.test(normTxt) || /^(ok|ciente)[.!]?$/.test(normTxt.trim())) {
                        tCard.approvalStatus = "APPROVED";
                        tCard.approvedAt = msg.getDate().toISOString();
                        tCard.approvedBy = approverDisplay;
                        tCard.approvedMsgId = msg.getId();
                        tCard.description = prependObservationGs(
                          tCard.description,
                          approverDisplay + " • E-mail",
                          'De acordo — "' + cleanTxt + '"',
                          msgDateBR
                        );
                        tCard.updatedAt = new Date().toISOString();
                        isAlreadyApproved = true;
                        cardModified = true;
                        processedCount++;
                        break;
                      }
                    }
                  }
                }

                if (isAlreadyApproved && String(tCard.approvalStatus || "").toUpperCase() !== "REJECTED") {
                  var approvedMs = tCard.approvedAt ? (Date.parse(tCard.approvedAt) || 0) : 0;

                  for (var fIdx = msgs.length - 1; fIdx >= 1; fIdx--) {
                    var fMsg = msgs[fIdx];
                    if (isMessageFromPlatform_(fMsg)) continue;
                    if (tCard.approvedMsgId && fMsg.getId() === tCard.approvedMsgId) break;
                    if (EXIGIR_APROVACAO_GESTOR && approvedMs > 0 && fMsg.getDate().getTime() < approvedMs) continue;

                    var fFrom = String(fMsg.getFrom() || "").toLowerCase();
                    var isOnlyManagerInProd = (!TEST_MODE && ((targetApprover && fFrom.indexOf(targetApprover) !== -1 && targetApprover !== finTargetEmail) || fFrom.indexOf("talisson") !== -1));
                    if (isOnlyManagerInProd) continue;

                    var isFinSender = (finTargetEmail && fFrom.indexOf(finTargetEmail) !== -1) ||
                                      (fFrom.indexOf("@truckpag.com.br") !== -1);
                    var isTestFin = TEST_MODE && (
                      (testAllowedSender && fFrom.indexOf(testAllowedSender) !== -1) ||
                      (activeUserEmail && fFrom.indexOf(activeUserEmail) !== -1)
                    );
                    if (!isFinSender && !isTestFin) continue;

                    var finCleanTxt = extractCleanHumanReplyText(fMsg);
                    if (!finCleanTxt || isUnquotedSystemTemplate(finCleanTxt)) continue;

                    var finNorm = finCleanTxt.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                    var finMsgBR = formatNowBRGs(fMsg.getDate());

                    var hasFinanceNegationOrCaveat =
                      finCleanTxt.indexOf("?") !== -1 ||
                      /\b(nao|recus|negad|indefer|impossivel|inval|incorret|divergen|erro|pendenc|pendente|falt|aguard|ja\s*venc|ja\s*pag|liquid|baixad[oa]\s*por\s*pagamento|sem\s*isencao|porem|mas\b|contudo|entretanto|verificar|confirmar)\b/.test(finNorm);

                    var hasPositiveFinanceConfirmation =
                      !hasFinanceNegationOrCaveat &&
                      /\b(isencao\s*aplicad[oa]?|isencao\s*realizad[oa]?|desconto\s*aplicad[oa]?|desconto\s*lancad[oa]?|aplicad[oa]|realizad[oa]|isentad[oa]|isento)\b/.test(finNorm);

                    if (hasPositiveFinanceConfirmation) {
                      var nowDone = new Date();
                      var nowDoneIso = nowDone.toISOString();
                      var startDt = parseDateBRGs(tCard.startDate);
                      var diffDays = startDt ? Number(Math.max(0.1, (nowDone.getTime() - startDt.getTime()) / 86400000).toFixed(1)) : 0.1;
                      var opClean = cleanOpNameGs(tCard.operator || "Leandro");

                      tCard.approvedMsgId = fMsg.getId();
                      tCard.description = prependObservationGs(
                        tCard.description,
                        "Financeiro • E-mail",
                        'Isenção aplicada confirmada no e-mail:\n"' + finCleanTxt + '"',
                        finMsgBR
                      );

                      tCard.status = "Concluído";
                      tCard.approvalStatus = "COMPLETED";
                      tCard.exemptConfirmed = "true";
                      tCard.endDate = Utilities.formatDate(nowDone, "America/Sao_Paulo", "dd/MM/yyyy HH:mm");
                      tCard.durationDays = diffDays;
                      tCard.resolutionMessage = "Isenção de " + (tCard.value || "-") + " confirmada no título " + (tCard.invoiceTitle || "-") + ".";
                      tCard.autoClosedAt = nowDoneIso;
                      tCard.autoClosedReason = "Isenção confirmada por e-mail (" + (tCard.invoiceTitle || "título") + ")";
                      tCard.updatedAt = nowDoneIso;

                      var rCliEnd = enviarConclusaoIsencaoCliente(tCard, resolveManagerCopy(""), opClean);
                      if (rCliEnd.sent) {
                        tCard.emailSentAt = nowDoneIso;
                        tCard.emailSentBy = opClean;
                        if (rCliEnd.threadId) tCard.clientThreadId = rCliEnd.threadId;
                      }

                      var afterDoneBR = formatNowBRGs(new Date(nowDone.getTime() + 1000));
                      tCard.description = prependObservationGs(
                        tCard.description,
                        opClean + " • E-mail",
                        "Confirmação de isenção enviada automaticamente ao cliente e card concluído.",
                        afterDoneBR
                      );

                      cardModified = true;
                      processedCount++;
                      break;
                    } else {
                      tCard.approvalStatus = "FINANCE_PENDING_OPERATOR";
                      tCard.vpoStatus = "NEEDS_OPERATOR_ACTION";
                      tCard.approvedMsgId = fMsg.getId();
                      tCard.updatedAt = new Date().toISOString();
                      tCard.description = prependObservationGs(
                        tCard.description,
                        "Financeiro • E-mail",
                        'Retorno do Financeiro (aguardando ação do operador):\n"' + finCleanTxt + '"',
                        finMsgBR
                      );
                      cardModified = true;
                      processedCount++;
                      break;
                    }
                  }
                }
              }
            }
          }
        }
      }

      // -----------------------------------------------------------------------
      // B) TRATATIVA AUTOMÁTICA DE EXCEÇÃO VPO (MOVEMAIS — TEXTO INTEGRAL)
      //    - Se "em processo" / andamento sem ressalva -> permanece WAITING_PARTNER
      //    - Se concluída 100% -> encerra e notifica cliente
      //    - Se ressalva/erro/placas sem contrato -> NEEDS_OPERATOR_ACTION
      // -----------------------------------------------------------------------
      else if (isVpo) {
        var rowPartSent = partSentCol >= 0 ? String(data[i][partSentCol] || "").trim() : "";
        var curVpoSt = String(tCard.vpoStatus || "").trim().toUpperCase();
        if (rowPartSent && curVpoSt !== "COMPLETED") {
          var vpoThread = findRootVpoPartnerThread(tCard);
          if (vpoThread) {
            var vMsgs = vpoThread.getMessages();
            if (vMsgs && vMsgs.length > 1) {
              checkedCards++;
              if (!tCard.partnerThreadId) { tCard.partnerThreadId = vpoThread.getId(); cardModified = true; }

              for (var vIdx = vMsgs.length - 1; vIdx >= 1; vIdx--) {
                var vMsg = vMsgs[vIdx];
                if (isMessageFromPlatform_(vMsg)) continue;
                if (tCard.approvedMsgId && vMsg.getId() === tCard.approvedMsgId) break;

                var vFrom = String(vMsg.getFrom() || "").toLowerCase();
                var isMoveMaisSender = (mmTargetEmail && vFrom.indexOf(mmTargetEmail) !== -1) || (vFrom.indexOf("movemais") !== -1);
                var isTesterMm = TEST_MODE && (
                  (testAllowedSender && vFrom.indexOf(testAllowedSender) !== -1) ||
                  (activeUserEmail && vFrom.indexOf(activeUserEmail) !== -1)
                );
                if (!isMoveMaisSender && !isTesterMm) continue;

                var vCleanTxt = extractCleanHumanReplyText(vMsg);
                if (!vCleanTxt || isUnquotedSystemTemplate(vCleanTxt)) continue;

                var vNorm = vCleanTxt.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                var vMsgBR = formatNowBRGs(vMsg.getDate());

                var hasCaveatOrQuestion =
                  vCleanTxt.indexOf("?") !== -1 ||
                  /\b(pendente|pendencia|erro|inval|nao\s*encontr|divergen|favor\s*enviar|favor\s*confirmar|favor\s*informar|favor\s*verificar|poderia\s*por\s*gentileza\s*verificar|precisamos|solicito|solicitamos|faltou|faltam|faltando|exceto|porem|contudo|entretanto|todavia|mas\b|nao\s*foi\s*possivel|rejeitad|recusad|negad|bloquead|inativ|sem\s*cadastr|observac|parcial|algumas\s*placas|nao\s*consta|nao\s*possu|problema|impedimento|inconsisten|aguardad?o\s*seu\s*retorno|aguardamos\s*seu\s*retorno)\b/.test(vNorm);

                var isInProcessVpo =
                  !hasCaveatOrQuestion &&
                  /\b(em\s*processo|em\s*andamento|em\s*analise|para\s*analise|enviad[oa]s?\s*para\s*analise|recebemos\s*sua\s*solicitacao|em\s*tratativa|encaminham?os\s*sua\s*solicitacao|encaminhad[oa]\s*ao\s*setor|aberto\s*protocolo|setor\s*responsavel|verificando|processando)\b/.test(vNorm) &&
                  !/\b(concluid|finalizad|cadastrad[oa]s?\s*com\s*sucesso|excecao\s*criad|excecao\s*cadastrad)\b/.test(vNorm);

                var hasSuccessSignal =
                  !hasCaveatOrQuestion &&
                  !isInProcessVpo &&
                  /\b(exceco[eã]s?\s*(criad|cadastrad|realizad|aplicad|incluid|liberad|feita|aprovad)[oa]s?|excecao\s*(criad|cadastrad|realizad|aplicad|incluid|liberad|feita|aprovad)[oa]?|cadastro\s*realizad|cadastrad[oa]s?|placas?\s*cadastrad|placas?\s*incluid|placas?\s*liberad|incluid[oa]s?|liberad[oa]s?|concluid[oa]s?|finalizad[oa]s?|atendid[oa]s?|procedimento\s*realizad|vpo\s*liberad|sucesso|tudo\s*certo|feito)\b/.test(vNorm);

                tCard.approvedMsgId = vMsg.getId();

                if (hasSuccessSignal) {
                  var nowVpoDone = new Date();
                  var nowVpoIso = nowVpoDone.toISOString();
                  var nowVpoBR = formatNowBRGs(nowVpoDone);
                  var startVpoDt = parseDateBRGs(tCard.startDate);
                  var vpoDiffDays = startVpoDt ? Number(Math.max(0.1, (nowVpoDone.getTime() - startVpoDt.getTime()) / 86400000).toFixed(1)) : 0.1;
                  var opVpoClean = cleanOpNameGs(tCard.operator || "Leandro");

                  tCard.description = prependObservationGs(
                    tCard.description,
                    "MoveMais • E-mail",
                    "Retorno positivo lido automaticamente:\n" + vCleanTxt,
                    vMsgBR
                  );

                  tCard.status = "Concluído";
                  tCard.vpoStatus = "COMPLETED";
                  tCard.endDate = nowVpoBR;
                  tCard.durationDays = vpoDiffDays;
                  tCard.resolutionMessage = "Exceção de VPO cadastrada e concluída com sucesso para o CNPJ " + (tCard.vpoCnpj || "-") + ".";
                  tCard.autoClosedAt = nowVpoIso;
                  tCard.autoClosedReason = "Exceção VPO concluída pela MoveMais";
                  tCard.updatedAt = nowVpoIso;

                  var rVpoCli = enviarConclusaoVpoCliente(tCard, resolveManagerCopy(""), opVpoClean);
                  if (rVpoCli.sent) {
                    tCard.emailSentAt = nowVpoIso;
                    tCard.emailSentBy = opVpoClean;
                    if (rVpoCli.threadId) tCard.clientThreadId = rVpoCli.threadId;
                  }

                  tCard.description = prependObservationGs(
                    tCard.description,
                    opVpoClean + " • E-mail",
                    "Card concluído e confirmação de exceção VPO enviada automaticamente ao cliente.",
                    formatNowBRGs(new Date(nowVpoDone.getTime() + 1000))
                  );

                  cardModified = true;
                  processedCount++;
                } else if (isInProcessVpo) {
                  // Permanece sob responsabilidade da MoveMais (NÃO joga para Pendente ação do operador)
                  tCard.vpoStatus = "WAITING_PARTNER";
                  tCard.updatedAt = new Date().toISOString();
                  tCard.description = prependObservationGs(
                    tCard.description,
                    "MoveMais • E-mail",
                    "[EM PROCESSO] " + vCleanTxt,
                    vMsgBR
                  );
                  cardModified = true;
                  processedCount++;
                } else {
                  tCard.vpoStatus = "NEEDS_OPERATOR_ACTION";
                  tCard.updatedAt = new Date().toISOString();
                  tCard.description = prependObservationGs(
                    tCard.description,
                    "MoveMais • E-mail",
                    "Retorno com observação/pendência (e-mail ao cliente retido para tratativa do operador):\n" + vCleanTxt,
                    vMsgBR
                  );
                  cardModified = true;
                  processedCount++;
                }
                break;
              }
            }
          }
        }
      }

      // -----------------------------------------------------------------------
      // C) LEITURA AUTOMÁTICA DE CONTESTAÇÃO (INCLUINDO COBRANÇA EM DUPLICIDADE + ANEXOS)
      // -----------------------------------------------------------------------
      else if (isContest) {
        var cThread = null;
        try {
          if (tCard.partnerThreadId) cThread = GmailApp.getThreadById(String(tCard.partnerThreadId).trim());
          if (!cThread && tCard.id) {
            var foundC = GmailApp.search('"' + String(tCard.id).replace(/"/g, "") + '"', 0, 2);
            if (foundC && foundC.length > 0) cThread = foundC[0];
          }
        } catch (eCt) {}

        if (cThread) {
          var cMsgs = cThread.getMessages();
          if (cMsgs && cMsgs.length > 1) {
            checkedCards++;
            if (!tCard.partnerThreadId) { tCard.partnerThreadId = cThread.getId(); cardModified = true; }

            for (var cIdx = cMsgs.length - 1; cIdx >= 1; cIdx--) {
              var cMsg = cMsgs[cIdx];
              if (isMessageFromPlatform_(cMsg)) continue;
              if (tCard.approvedMsgId && cMsg.getId() === tCard.approvedMsgId) break;

              var cFrom = String(cMsg.getFrom() || "").toLowerCase();
              var isPartnerReply = (mmTargetEmail && cFrom.indexOf(mmTargetEmail) !== -1) ||
                                   (ccTargetEmail && cFrom.indexOf(ccTargetEmail) !== -1) ||
                                   cFrom.indexOf("movemais") !== -1 ||
                                   cFrom.indexOf("connectcar") !== -1 ||
                                   cFrom.indexOf("conect") !== -1 ||
                                   (TEST_MODE && ((testAllowedSender && cFrom.indexOf(testAllowedSender) !== -1) || (activeUserEmail && cFrom.indexOf(activeUserEmail) !== -1)));
              if (!isPartnerReply) continue;

              var cClean = extractCleanHumanReplyText(cMsg);
              if (!cClean || isUnquotedSystemTemplate(cClean)) continue;

              var cNorm = cClean.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
              var cMsgBR = formatNowBRGs(cMsg.getDate());
              var partnerLabel = (tCard.terceiro || "MoveMais") + " • E-mail";

              var isRejected = /\b(improcedent|recusad|negad|indefer|nao\s*procede|nao\s*foi\s*possivel|nao\s*realizad)\b/.test(cNorm);
              var isInAnalysis = /\b(em\s*processo|em\s*andamento|em\s*analise|para\s*analise|enviad[oa]s?\s*para\s*analise|recebemos\s*sua\s*solicitacao|aberto\s*protocolo|aguardando\s*concessionaria|encaminhad[oa]\s*(a|ao)\s*(concessionaria|setor))\b/.test(cNorm) &&
                                 !/\b(realizada\s*com\s*sucesso|concluid|contestamos|credit|estorn|vale\s*pedagio|contrato\s*principal)\b/.test(cNorm);
              var hasCaveat = cClean.indexOf("?") !== -1 || /\b(parcial\b(?!mente\s*no\s*saldo)|porem|mas\b|nao\s*encontr|divergen|faltou|favor\s*enviar|pendente|exceto)\b/.test(cNorm);

              var isDuplicidadeAnalysis = !isRejected && !hasCaveat &&
                /\b(vale\s*pedagio|contrato\s*principal|parcialmente\s*no\s*saldo|apresentado\s*como\s*2\s*vezes|duas\s*vezes|localizamos\s*a\s*passagem|extrato\s*para\s*conferencia)\b/.test(cNorm);

              var isProcedente = !isRejected && !hasCaveat &&
                                 (isDuplicidadeAnalysis || /\b(realizada\s*com\s*sucesso|contestacao.*realizad|realizamos\s*a\s*contestacao|procedent|contestamos|contestad[oa]|aprovad[oa]|concluid[oa]|creditad[oa]|estornad[oa]|estorno\s*do\s*valor|atraves\s*do\s*extrato|estara\s*no\s*extrato|acompanhe.*extrato|acompanhar.*extrato|ajustad[oa]|deferid[oa])\b/.test(cNorm));

              tCard.approvedMsgId = cMsg.getId();

              if (isProcedente) {
                var nowCDone = new Date();
                var nowCIso = nowCDone.toISOString();
                var startCDt = parseDateBRGs(tCard.startDate);
                var cDiffDays = startCDt ? Number(Math.max(0.1, (nowCDone.getTime() - startCDt.getTime()) / 86400000).toFixed(1)) : 0.1;
                var opCClean = cleanOpNameGs(tCard.operator || "Leandro");
                var msgAtts = extractMessageAttachmentsBlobs_(cMsg);

                tCard.description = prependObservationGs(
                  tCard.description,
                  partnerLabel,
                  "Retorno positivo da operadora:\n" + cClean,
                  cMsgBR
                );

                tCard.status = "Concluído";
                tCard.vpoStatus = "COMPLETED";
                tCard.endDate = Utilities.formatDate(nowCDone, "America/Sao_Paulo", "dd/MM/yyyy HH:mm");
                tCard.durationDays = cDiffDays;
                tCard.resolutionMessage = traduzirRetornoOperadoraParaTruckPag_(cClean, tCard.terceiro || "MoveMais") || "Contestação realizada com sucesso.";
                tCard.autoClosedAt = nowCIso;
                tCard.autoClosedReason = "Contestação concluída via retorno " + (tCard.terceiro || "MoveMais");
                tCard.updatedAt = nowCIso;

                var rCCli = enviarConclusaoContestacaoTruckPagCliente(tCard, cClean, resolveManagerCopy(""), msgAtts, opCClean);
                if (rCCli.sent) {
                  tCard.emailSentAt = nowCIso;
                  tCard.emailSentBy = opCClean;
                  if (rCCli.threadId) tCard.clientThreadId = rCCli.threadId;
                }

                var afterCDoneBR = formatNowBRGs(new Date(nowCDone.getTime() + 1000));
                tCard.description = prependObservationGs(
                  tCard.description,
                  opCClean + " • E-mail",
                  "Retorno formatado TruckPag enviado automaticamente ao cliente" + (msgAtts.length ? " (com anexo de conferência)" : "") + " e card concluído.",
                  afterCDoneBR
                );
              } else {
                var tagPrefix = isRejected ? "[IMPROCEDENTE]\n" : (isInAnalysis ? "[EM PROCESSO]\n" : (hasCaveat ? "[OBSERVAÇÃO]\n" : "[RETORNO]\n"));
                tCard.vpoStatus = isInAnalysis ? "WAITING_PARTNER" : "NEEDS_OPERATOR_ACTION";
                tCard.updatedAt = new Date().toISOString();
                tCard.description = prependObservationGs(
                  tCard.description,
                  partnerLabel,
                  tagPrefix + cClean,
                  cMsgBR
                );
              }

              cardModified = true;
              processedCount++;
              break;
            }
          }
        }
      }

      // -----------------------------------------------------------------------
      // D) LEITURA AUTOMÁTICA DE COBRANÇA FORA DA TAG (MOVEMAIS & CONECT)
      // -----------------------------------------------------------------------
      else if (isForaTag) {
        var ftThread = null;
        try {
          if (tCard.partnerThreadId) ftThread = GmailApp.getThreadById(String(tCard.partnerThreadId).trim());
          if (!ftThread && tCard.id) {
            var foundFt = GmailApp.search('"' + String(tCard.id).replace(/"/g, "") + '"', 0, 2);
            if (foundFt && foundFt.length > 0) ftThread = foundFt[0];
          }
        } catch (eFt) {}

        if (ftThread) {
          var ftMsgs = ftThread.getMessages();
          if (ftMsgs && ftMsgs.length > 1) {
            checkedCards++;
            if (!tCard.partnerThreadId) { tCard.partnerThreadId = ftThread.getId(); cardModified = true; }

            for (var ftIdx = ftMsgs.length - 1; ftIdx >= 1; ftIdx--) {
              var ftMsg = ftMsgs[ftIdx];
              if (isMessageFromPlatform_(ftMsg)) continue;
              if (tCard.approvedMsgId && ftMsg.getId() === tCard.approvedMsgId) break;

              var ftFrom = String(ftMsg.getFrom() || "").toLowerCase();
              var isFtPartner = (mmTargetEmail && ftFrom.indexOf(mmTargetEmail) !== -1) ||
                                (ccTargetEmail && ftFrom.indexOf(ccTargetEmail) !== -1) ||
                                ftFrom.indexOf("movemais") !== -1 ||
                                ftFrom.indexOf("connectcar") !== -1 ||
                                ftFrom.indexOf("conect") !== -1 ||
                                (TEST_MODE && ((testAllowedSender && ftFrom.indexOf(testAllowedSender) !== -1) || (activeUserEmail && ftFrom.indexOf(activeUserEmail) !== -1)));
              if (!isFtPartner) continue;

              var ftClean = extractCleanHumanReplyText(ftMsg);
              if (!ftClean || isUnquotedSystemTemplate(ftClean)) continue;

              var ftNorm = ftClean.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
              var ftMsgBR = formatNowBRGs(ftMsg.getDate());
              var ftPartnerLabel = (tCard.terceiro || "MoveMais") + " • E-mail";

              var ftNeedsOperator =
                ftClean.indexOf("?") !== -1 ||
                /\b(sem\s*cadastr|sem\s*contrato|placa\s*inval|favor\s*enviar|favor\s*informar|favor\s*confirmar|poderia\s*verificar|aguardamos\s*seu\s*retorno|precisamos\s*que)\b/.test(ftNorm);

              var ftInProcess =
                !ftNeedsOperator &&
                /\b(em\s*processo|em\s*andamento|em\s*analise|para\s*analise|enviad[oa]s?\s*para\s*analise|recebemos\s*sua\s*solicitacao|aberto\s*protocolo|em\s*tratativa|encaminhad[oa]|setor\s*responsavel|verificando|aguardando\s*concessionaria)\b/.test(ftNorm) &&
                !/\b(atribuid[oa]s?|registrad[oa]s?\s*no\s*extrato|nao\s*constam?\s*mais|por\s*conta\s*do\s*prazo|fora\s*do\s*prazo|prazo\s*de\s*30\s*dias|concluid[oa]s?|transferid[oa]s?)\b/.test(ftNorm);

              var ftHasConcreteParecer =
                !ftNeedsOperator &&
                !ftInProcess &&
                /\b(atribuid[oa]s?|transferid[oa]s?|inclu[ií]d[oa]s?\s*na\s*tag|registrad[oa]s?\s*no\s*extrato|constam?\s*no\s*extrato|nao\s*constam?\s*mais\s*na\s*plataforma|prazo|30\s*dias|concluid[oa]s?|finalizad[oa]s?|realizad[oa]s?)\b/.test(ftNorm);

              tCard.approvedMsgId = ftMsg.getId();

              if (ftHasConcreteParecer) {
                var nowFtDone = new Date();
                var nowFtIso = nowFtDone.toISOString();
                var startFtDt = parseDateBRGs(tCard.startDate);
                var ftDiffDays = startFtDt ? Number(Math.max(0.1, (nowFtDone.getTime() - startFtDt.getTime()) / 86400000).toFixed(1)) : 0.1;
                var opFtClean = cleanOpNameGs(tCard.operator || "Leandro");
                var ftAtts = extractMessageAttachmentsBlobs_(ftMsg);

                tCard.description = prependObservationGs(
                  tCard.description,
                  ftPartnerLabel,
                  "Parecer da operadora recebido:\n" + ftClean,
                  ftMsgBR
                );

                tCard.status = "Concluído";
                tCard.vpoStatus = "COMPLETED";
                tCard.endDate = Utilities.formatDate(nowFtDone, "America/Sao_Paulo", "dd/MM/yyyy HH:mm");
                tCard.durationDays = ftDiffDays;
                tCard.resolutionMessage = traduzirRetornoOperadoraParaTruckPag_(ftClean, tCard.terceiro || "MoveMais");
                tCard.autoClosedAt = nowFtIso;
                tCard.autoClosedReason = "Cobrança fora da TAG concluída via parecer " + (tCard.terceiro || "MoveMais");
                tCard.updatedAt = nowFtIso;

                var rFtCli = enviarConclusaoForaTagCliente(tCard, ftClean, resolveManagerCopy(""), ftAtts, opFtClean);
                if (rFtCli.sent) {
                  tCard.emailSentAt = nowFtIso;
                  tCard.emailSentBy = opFtClean;
                  if (rFtCli.threadId) tCard.clientThreadId = rFtCli.threadId;
                }

                var afterFtDoneBR = formatNowBRGs(new Date(nowFtDone.getTime() + 1000));
                tCard.description = prependObservationGs(
                  tCard.description,
                  opFtClean + " • E-mail",
                  "Parecer formatado TruckPag enviado automaticamente ao cliente e card concluído.",
                  afterFtDoneBR
                );
              } else if (ftInProcess) {
                tCard.vpoStatus = "WAITING_PARTNER";
                tCard.updatedAt = new Date().toISOString();
                tCard.description = prependObservationGs(
                  tCard.description,
                  ftPartnerLabel,
                  "[EM PROCESSO]\n" + ftClean,
                  ftMsgBR
                );
              } else {
                tCard.vpoStatus = "NEEDS_OPERATOR_ACTION";
                tCard.updatedAt = new Date().toISOString();
                tCard.description = prependObservationGs(
                  tCard.description,
                  ftPartnerLabel,
                  "Retorno com observação/pendência (retido para análise do operador):\n" + ftClean,
                  ftMsgBR
                );
              }

              cardModified = true;
              processedCount++;
              break;
            }
          }
        }
      }

      if (cardModified) {
        var updatedRowVals = ticketToRow(tCard);
        sheet.getRange(i + 1, 1, 1, updatedRowVals.length).setValues([updatedRowVals]);
      }
    }
  } catch (err) {
    Logger.log("Erro em processarLeituraRespostasIsencao: " + err);
  } finally {
    try { lock.releaseLock(); } catch (eRel) {}
  }
  return { processed: processedCount };
}

function processarAutomacoesEmailIsencao() {
  return processarLeituraRespostasIsencao();
}

// =========================================================================
// FLUXO GERAL & CONCLUSÃO GERAL
// =========================================================================
function dispararAberturaGeral(t, enviarCliente, enviarParceiro, managerCopy, optActingOperator) {
  var res = { sentClient: false, sentPartner: false, clientThreadId: "", partnerThreadId: "", subject: "" };
  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");

  if (enviarCliente && t.clientEmail) {
    var assuntoCli = buildCleanSubject("TruckPag", t);
    var corpoCli = "Recebemos a sua solicitação e já encaminhamos para o setor responsável (" + (t.terceiro || "Atendimento") + "). Assim que tivermos atualização ou conclusão, retornaremos por este canal.";
    var htmlCli = buildTruckPagEmailHtml(
      "Solicitação Registrada",
      "Olá, <strong>" + escapeHtmlGs(t.client || "cliente") + "</strong>!",
      corpoCli,
      { "Protocolo": t.ipProtocol || "-", "Produto": t.product || "-", "Solicitação": t.solicitacao || "-", "Data de Abertura": t.startDate || "-" },
      operador,
      "",
      "",
      t.ipProtocol || ""
    );
    var rCli = sendNewHtmlMail(t.clientEmail, assuntoCli, htmlCli, corpoCli, operador, managerCopy, "", "", null);
    res.sentClient = rCli.sent;
    res.clientThreadId = rCli.threadId;
    res.subject = assuntoCli;
  }

  var partnerEmail = resolvePartnerEmailGs(t.terceiro);
  var isTI = String(t.terceiro || "").trim().toUpperCase() === "T.I";
  var isExtParc = isExternalPartnerGs(t.terceiro);
  if (enviarParceiro && partnerEmail && !isTI) {
    var assuntoParc = isExtParc
      ? ("Acionamento TruckPag • " + (t.solicitacao || "Solicitação") + " • " + (t.client || "Cliente"))
      : buildCleanSubject("Acionamento TruckPag", t);
    var corpoParc = "Solicitamos a análise e tratativa da demanda referente a " + (t.solicitacao || "atendimento") + " do cliente " + (t.client || "-") + ".";
    var hiddenRefParc = isExtParc ? ("RefInterna:" + (t.id || "") + (t.ipProtocol ? (" Protocolo:" + t.ipProtocol) : "")) : "";
    var htmlParc = buildTruckPagEmailHtml(
      "Nova Demanda Acionada",
      "Olá, equipe <strong>" + escapeHtmlGs(t.terceiro || "Parceiro") + "</strong>!",
      corpoParc,
      {
        "Cliente": t.clientId ? ((t.client || "-") + " (ID " + t.clientId + ")") : (t.client || "-"),
        "Produto / Assunto": (t.product || "-") + " — " + (t.solicitacao || "-"),
        "Referência / Link": t.bitrixLink || "",
        "Contato": isExtParc ? "" : (t.contact || "-")
      },
      operador,
      "",
      isExtParc ? "" : t.id,
      isExtParc ? "" : (t.ipProtocol || ""),
      hiddenRefParc
    );
    var rParc = sendNewHtmlMail(partnerEmail, assuntoParc, htmlParc, corpoParc, operador, managerCopy, "", t.ipProtocol || t.id, null);
    res.sentPartner = rParc.sent;
    res.partnerThreadId = rParc.threadId;
  }
  return res;
}

function enviarEmailConclusaoGeralNaThread(t, managerCopy, optActingOperator) {
  if (!t.clientEmail) return { sent: false, threadId: "" };
  var operador = cleanOpNameGs(optActingOperator || t.emailSentBy || t.operator || "Leandro");
  var baseSubj = t.autoEmailSubject || buildCleanSubject("TruckPag", t);
  var parecer = String(t.resolutionMessage || "").trim() ||
    "Sua solicitação foi concluída pela nossa equipe. Caso precise de qualquer apoio adicional, estamos à disposição.";
  var html = buildTruckPagEmailHtml(
    "Demanda Finalizada ✓",
    "Olá, <strong>" + escapeHtmlGs(t.client || "cliente") + "</strong>!",
    parecer,
    {
      "Protocolo": t.ipProtocol || "-",
      "Produto": t.product || "-",
      "Solicitação": t.solicitacao || "-",
      "Abertura": t.startDate || "-",
      "Conclusão": t.endDate || "-"
    },
    operador,
    "",
    "",
    t.ipProtocol || ""
  );
  return replyOrSendToClientThread(t, baseSubj, html, parecer, operador, managerCopy);
}

// =========================================================================
// ENDPOINTS HTTP (doGet / doPost)
// =========================================================================
const V93_FINANCE_EMAILS = ["financeiro@truckpag.com.br"];
const V93_DEFAULT_CC = [];

function v93BuildActionUrl_(id, acao, extraParams) {
  const baseUrl = ScriptApp.getService().getUrl();
  const params = ["id=" + encodeURIComponent(id), "acao=" + encodeURIComponent(acao)];
  if (extraParams) {
    Object.keys(extraParams).forEach(function(k) {
      if (extraParams[k]) params.push(encodeURIComponent(k) + "=" + encodeURIComponent(extraParams[k]));
    });
  }
  return baseUrl + "?" + params.join("&");
}

function v93HtmlResponse_(title, message, statusLabel, extraBtnHtml) {
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    body { font-family: Arial, sans-serif; background: #0e1113; color: #f2f4f7; display:flex; align-items:center; justify-content:center; min-height:100vh; margin:0; padding:20px; }
    .card { max-width: 520px; width:100%; background:#171b1f; border:1px solid #2a3037; border-top:3px solid #14c759; border-radius:12px; padding:24px; }
    .badge { display:inline-block; padding:4px 10px; border-radius:999px; background:rgba(20,199,89,0.15); color:#14c759; font-weight:700; font-size:12px; margin-bottom:12px; }
    h1 { font-size:20px; margin:0 0 8px; }
    p { color:#cbd5e1; line-height:1.5; margin:0 0 16px; }
    .btn { display:inline-block; background:#14c759; color:#08150c; text-decoration:none; font-weight:700; padding:10px 16px; border-radius:8px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">${statusLabel}</div>
    <h1>${title}</h1>
    <p>${message}</p>
    ${extraBtnHtml || ""}
  </div>
</body>
</html>`;
  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function v101FormatActorName_(actorRaw) {
  var s = String(actorRaw || "").trim();
  if (!s) return "Gestão";
  if (s.indexOf("@") !== -1) {
    var local = s.split("@")[0];
    var parts = local.split(/[._-]+/).filter(Boolean);
    if (parts.length > 0) {
      return parts.map(function(p) {
        return p.charAt(0).toUpperCase() + p.slice(1).toLowerCase();
      }).join(" ");
    }
  }
  return s;
}

function v102GetInlineLogoBlob_() {
  try {
    if (typeof BRAND_LOGO_INLINE_B64 !== "undefined" && BRAND_LOGO_INLINE_B64) {
      var bytes = Utilities.base64Decode(BRAND_LOGO_INLINE_B64);
      return Utilities.newBlob(bytes, "image/png", "truckpag_logo.png");
    }
  } catch (e) {}
  return null;
}

function v103FindRootThreadForRecord_(record) {
  try {
    var tids = [];
    if (record) {
      if (record.financeThreadId) tids.push(String(record.financeThreadId).trim());
      if (record.partnerThreadId) tids.push(String(record.partnerThreadId).trim());
    }
    for (var i = 0; i < tids.length; i++) {
      if (!tids[i]) continue;
      try {
        var th = GmailApp.getThreadById(tids[i]);
        if (th) return th;
      } catch (eId) {}
    }
    if (record && record.id) {
      var qId = GmailApp.search('"' + String(record.id).replace(/"/g, "") + '" subject:"Solicitação de Isenção"', 0, 3);
      if (qId && qId.length > 0) return qId[0];
      var qIdAny = GmailApp.search('"' + String(record.id).replace(/"/g, "") + '"', 0, 3);
      if (qIdAny && qIdAny.length > 0) return qIdAny[0];
    }
    if (record && record.client) {
      var qCli = GmailApp.search('subject:"Solicitação de Isenção" "' + String(record.client).replace(/"/g, "") + '"', 0, 3);
      if (qCli && qCli.length > 0) return qCli[0];
    }
  } catch (e) {}
  return null;
}

function v101SendActorAttributedMail_(record, acao, actorEmail, nowStr) {
  var actorDisplay = v101FormatActorName_(actorEmail);
  var isApprove = acao === "aprovar";
  var protoVal = (record && record.ipProtocol) ? String(record.ipProtocol).trim() : "";
  var protoRef = protoVal ? (" — Protocolo " + protoVal) : "";
  var refLabel = protoVal || (record && record.id) || "";

  var subject = isApprove
    ? ("Aprovado, de acordo — " + actorDisplay + " • " + (record.client || refLabel) + protoRef)
    : ("Isenção aplicada — " + actorDisplay + " • " + (record.client || refLabel) + protoRef);

  var bodyText = isApprove
    ? ("Aprovado, de acordo — " + actorDisplay + " (" + nowStr + "). Encaminhado ao Financeiro para aplicação da isenção" + protoRef + ".")
    : ("Isenção aplicada — " + actorDisplay + " (" + nowStr + "). Baixa confirmada e card concluído" + protoRef + ".");

  var infoTarifa = getExemptionTariffInfo(record);
  var detalhes = {
    "Cliente": record.clientId ? ((record.client || "-") + " (ID " + record.clientId + ")") : (record.client || "-"),
    "Produto": record.product || "PEDÁGIO",
    "Tipo de Tarifa": infoTarifa.title,
    "Número do Título": record.invoiceTitle || "-",
    "Vencimento": record.titleDueDate || "",
    "Valor Unitário": record.unitValue || "",
    "Quantidade": record.qty ? (record.qty + "x") : "",
    "Valor total a isentar": record.value || "-",
    "Registrado por": actorDisplay + (actorEmail && actorEmail.indexOf("@") !== -1 ? (" <" + actorEmail + ">") : ""),
    "Data/Hora": nowStr
  };

  var extraActionHtml = "";
  if (isApprove && record && record.id) {
    var doneUrl = v93BuildActionUrl_(record.id, "isencao_realizada");
    extraActionHtml =
      '<div style="margin:16px 0 10px;padding:14px 16px;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:6px;">' +
        '<div style="font-size:11px;font-weight:700;color:#334155;text-transform:uppercase;letter-spacing:0.4px;margin-bottom:8px;">Confirmação do Financeiro</div>' +
        '<a href="' + escapeHtmlGs(doneUrl) + '" style="display:inline-block;padding:10px 18px;background:#2563EB;color:#FFFFFF;font-weight:800;font-size:12.5px;text-decoration:none;border-radius:5px;">Isenção aplicada ✓</a>' +
      '</div>';
  }

  var sigKey = isApprove ? (/talisson/i.test(actorDisplay) ? "Talisson" : "Fabio") : "Financeiro";
  var rodapeRich = isApprove
    ? 'Após aplicar a isenção no título, o Financeiro deve <strong style="color:#0F172A;font-weight:800;background:#FEF08A;padding:2px 6px;border-radius:4px;">clicar no botão abaixo</strong> para concluir o card e notificar o cliente automaticamente.'
    : "Registro interno concluído e cliente notificado na conversa do protocolo.";

  var htmlBody = buildTruckPagEmailHtml(
    isApprove ? ("Aprovado, de acordo — " + actorDisplay) : ("Isenção aplicada — " + actorDisplay),
    "Registrado por <strong>" + escapeHtmlGs(actorDisplay) + "</strong>.",
    bodyText,
    detalhes,
    sigKey,
    rodapeRich,
    record.id || refLabel,
    protoVal,
    "RefInterna:" + (record.id || ""),
    true
  ) + extraActionHtml;

  var inlineImages = {};
  var logoBlob = v102GetInlineLogoBlob_();
  if (logoBlob && typeof BRAND_LOGO_CID !== "undefined") {
    inlineImages[BRAND_LOGO_CID] = logoBlob;
  }

  var finAddr = PARTNER_EMAILS["Financeiro"] || "financeiro@truckpag.com.br";
  var toList = [finAddr];
  if (BACKOFFICE_REPLY_TO) toList.push(BACKOFFICE_REPLY_TO);
  if (!TEST_MODE && typeof MANAGER_APPROVER_EMAIL !== "undefined" && MANAGER_APPROVER_EMAIL) {
    toList.push(MANAGER_APPROVER_EMAIL);
  }
  if (actorEmail && actorEmail.indexOf("@") !== -1) toList.push(actorEmail);

  var uniqueTo = toList.filter(function(v, idx, arr) {
    return v && arr.map(function(x) { return x.toLowerCase(); }).indexOf(String(v).toLowerCase()) === idx;
  });

  var rootThread = v103FindRootThreadForRecord_(record);
  if (rootThread) {
    try {
      var msgs = rootThread.getMessages();
      var lastMsg = msgs[msgs.length - 1];
      var primaryTo = finAddr;
      var ccOthers = uniqueTo.filter(function(x) { return x.toLowerCase() !== primaryTo.toLowerCase(); }).join(",");
      var replyOpts = {
        to: primaryTo,
        name: actorDisplay + " (via TruckPag)",
        htmlBody: htmlBody
      };
      if (ccOthers) replyOpts.cc = ccOthers;
      if (Object.keys(inlineImages).length > 0) replyOpts.inlineImages = inlineImages;
      if (actorEmail && actorEmail.indexOf("@") !== -1) replyOpts.replyTo = actorEmail;
      lastMsg.reply(bodyText, replyOpts);
      return true;
    } catch (eReply) {
      try {
        var allOpts = {
          name: actorDisplay + " (via TruckPag)",
          htmlBody: htmlBody
        };
        if (Object.keys(inlineImages).length > 0) allOpts.inlineImages = inlineImages;
        rootThread.replyAll(bodyText, allOpts);
        return true;
      } catch (eAll) {}
    }
  }

  var mailOpts = {
    to: uniqueTo.join(","),
    subject: subject,
    body: bodyText,
    name: actorDisplay + " (via TruckPag)",
    htmlBody: htmlBody
  };
  if (Object.keys(inlineImages).length > 0) mailOpts.inlineImages = inlineImages;
  if (actorEmail && actorEmail.indexOf("@") !== -1) mailOpts.replyTo = actorEmail;

  MailApp.sendEmail(mailOpts);
  return true;
}

function doGet(e) {
  try {
    var params = (e && e.parameter) || {};
    var id = String(params.id || "").trim();
    var acao = String(params.acao || params.action || "").trim().toLowerCase();

    if (id && acao) {
      var lock = LockService.getScriptLock();
      lock.waitLock(15000);
      try {
        var sheet = getOrCreateSheet("Demandas", HEADERS);
        ensureHeaders(sheet);
        var data = sheet.getDataRange().getDisplayValues();
        var headers = data[0];
        var foundRowIndex = -1;
        for (var r = 1; r < data.length; r++) {
          if (String(data[r][0] || "").trim() === id) {
            foundRowIndex = r + 1;
            break;
          }
        }
        if (foundRowIndex === -1) {
          return v93HtmlResponse_("Demanda não encontrada", "Não foi possível localizar o registro " + id + ".", "NÃO ENCONTRADO", "");
        }

        var t = rowToTicketObj(headers, data[foundRowIndex - 1]);
        var now = new Date();
        var nowIso = now.toISOString();
        var nowStr = formatNowBRGs(now);
        var rawActor = String(params.usuario || "").trim();
        if (!rawActor) {
          try { rawActor = String(Session.getActiveUser().getEmail() || "").trim(); } catch (eAct) {}
        }
        var protoSuffix = t.ipProtocol ? (" (Protocolo " + t.ipProtocol + ")") : "";

        if (acao === "aprovar" || acao === "aprovado") {
          var actorFmt = v101FormatActorName_(rawActor || "Fábio Oliveira");
          var managerDisplay = /talisson/i.test(actorFmt)
            ? "Talisson (Gestor)"
            : (/fabio|fábio/i.test(actorFmt) ? "Fábio Oliveira (Gestor)" : (actorFmt + " (Gestor)"));

          t.approvalStatus = "APPROVED";
          t.approvedAt = nowIso;
          t.approvedBy = managerDisplay;
          t.updatedAt = nowIso;

          var repliedAll = v101SendActorAttributedMail_(t, "aprovar", rawActor || managerDisplay, nowStr);

          t.description = prependObservationGs(
            t.description,
            managerDisplay + " • Aprovação",
            "De acordo — Isenção aprovada e encaminhada ao Financeiro.",
            nowStr
          );

          var rowValuesAppr = ticketToRow(t);
          sheet.getRange(foundRowIndex, 1, 1, rowValuesAppr.length).setValues([rowValuesAppr]);

          var statusMsg = repliedAll
            ? ("Aprovado, de acordo — registrado no histórico do card e enviado automaticamente na conversa para o Financeiro" + protoSuffix + ".")
            : ("Aprovado, de acordo — registrado no histórico do card para o Financeiro" + protoSuffix + ".");

          return v93HtmlResponse_(
            "Aprovado, de acordo",
            statusMsg,
            "APROVADO / AGUARDANDO FINANCEIRO",
            ""
          );
        }

        if (acao === "isencao_realizada" || acao === "isencao" || acao === "concluir_isencao") {
          var finActorFmt = rawActor ? v101FormatActorName_(rawActor) : "Financeiro";
          var startDt = parseDateBRGs(t.startDate);
          var diffDays = startDt ? Number(Math.max(0.1, (now.getTime() - startDt.getTime()) / 86400000).toFixed(1)) : 0.1;
          var opClean = cleanOpNameGs(t.operator || "Leandro");

          t.description = prependObservationGs(
            t.description,
            "Financeiro • E-mail",
            "Isenção aplicada no título " + (t.invoiceTitle || "-") + " (" + (t.value || "-") + ") — confirmado por " + finActorFmt + ".",
            nowStr
          );

          t.status = "Concluído";
          t.approvalStatus = "COMPLETED";
          t.exemptConfirmed = "true";
          t.endDate = nowStr;
          t.durationDays = diffDays;
          t.resolutionMessage = "Isenção de " + (t.value || "-") + " confirmada no título " + (t.invoiceTitle || "-") + ".";
          t.autoClosedAt = nowIso;
          t.autoClosedReason = "Isenção confirmada pelo Financeiro (" + (t.invoiceTitle || "título") + ")";
          t.updatedAt = nowIso;

          v101SendActorAttributedMail_(t, "isencao_realizada", rawActor || "Financeiro", nowStr);

          var rCliDone = enviarConclusaoIsencaoCliente(t, resolveManagerCopy(""), opClean);
          if (rCliDone.sent) {
            t.emailSentAt = nowIso;
            t.emailSentBy = opClean;
            if (rCliDone.threadId) t.clientThreadId = rCliDone.threadId;
          }

          t.description = prependObservationGs(
            t.description,
            opClean + " • E-mail",
            "Confirmação de isenção enviada automaticamente ao cliente e card concluído.",
            formatNowBRGs(new Date(now.getTime() + 1000))
          );

          var rowValuesDone = ticketToRow(t);
          sheet.getRange(foundRowIndex, 1, 1, rowValuesDone.length).setValues([rowValuesDone]);

          return v93HtmlResponse_(
            "Isenção aplicada ✓",
            "A aplicação da isenção foi registrada no card (Financeiro), o chamado foi concluído automaticamente e a confirmação foi enviada ao cliente.",
            "CONCLUÍDO ✓",
            ""
          );
        }

        return v93HtmlResponse_("Ação não reconhecida", "Ação '" + acao + "' não é suportada.", "AVISO", "");
      } finally {
        lock.releaseLock();
      }
    }
  } catch (err) {
    return v93HtmlResponse_("Erro ao processar", String(err && err.message ? err.message : err), "ERRO", "");
  }

  return v85LegacyDoGet_(e);
}

function v85LegacyDoGet_(e) {
  try {
    var p = (e && e.parameter) || {};
    var act = String(p.v83Action || "").trim();

    if (act === "approve_manager" || act === "exemption_done") {
      return v83HandleActionGet(e);
    }

    if (act === "poll_replies") {
      var events = v83ScanInboxReplies();
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        events: events,
        serverTime: new Date().toISOString()
      })).setMimeType(ContentService.MimeType.JSON);
    }

    try { processarLeituraRespostasIsencao(); } catch (eAuto) { Logger.log("Erro em processarLeituraRespostasIsencao no doGet: " + eAuto); }

    var sheet = getOrCreateSheet("Demandas", HEADERS);
    ensureHeaders(sheet);
    var data = sheet.getDataRange().getDisplayValues();

    var rows = [];
    if (data.length > 1) {
      var headers = data[0];
      for (var i = 1; i < data.length; i++) {
        if (!data[i][0] && !data[i][4]) continue;
        var obj = {};
        for (var j = 0; j < headers.length; j++) obj[headers[j]] = data[i][j];
        rows.push(obj);
      }
    }
    var delSheet = getOrCreateSheet("Excluidos", ["id", "deletedAt"]);
    var delData = delSheet.getDataRange().getDisplayValues();
    var deletedIds = [];
    for (var k = 1; k < delData.length; k++) if (delData[k][0]) deletedIds.push(String(delData[k][0]).trim());

    return ContentService.createTextOutput(JSON.stringify({
      status: "success", data: rows, deletedIds: deletedIds, serverTime: new Date().toISOString()
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
    var payload = JSON.parse(e.postData ? e.postData.contents : "{}");

    if (API_KEY && String(payload.apiKey || "") !== API_KEY) {
      return ContentService.createTextOutput(JSON.stringify({ status: "error", message: "Chave inválida" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var sheet = getOrCreateSheet("Demandas", HEADERS);
    ensureHeaders(sheet);
    var delSheet = getOrCreateSheet("Excluidos", ["id", "deletedAt"]);
    var t = payload.ticket || {};
    var targetId = String(t.id || payload.id || "").trim();

    var isTombstonePayload = (String(t.status || "").trim().toLowerCase() === "excluído" || t.isDeleted === true || t.isDeleted === "true");
    if (isTombstonePayload) {
      payload.action = "delete";
    }

    if (payload.action === "create" || payload.action === "update") {
      if (!targetId) {
        return ContentService.createTextOutput(JSON.stringify({ status: "error", message: "ID ausente" }))
          .setMimeType(ContentService.MimeType.JSON);
      }

      var data = sheet.getDataRange().getDisplayValues();
      var headers = data.length > 0 ? data[0] : HEADERS;
      var foundRowIndex = -1;
      var existingObj = null;

      for (var i = 1; i < data.length; i++) {
        if (String(data[i][0]).trim() === targetId) {
          foundRowIndex = i + 1;
          existingObj = rowToTicketObj(headers, data[i]);
          break;
        }
      }

      var previousStatus = existingObj ? String(existingObj.status || "").trim().toLowerCase() : "";
      var previousFinanceSentAt = existingObj ? String(existingObj.financeSentAt || "").trim() : "";

      if (existingObj) {
        if (!t.clientThreadId && existingObj.clientThreadId) t.clientThreadId = existingObj.clientThreadId;
        if (!t.financeThreadId && existingObj.financeThreadId) t.financeThreadId = existingObj.financeThreadId;
        if (!t.partnerThreadId && existingObj.partnerThreadId) t.partnerThreadId = existingObj.partnerThreadId;
        if (!t.autoEmailSubject && existingObj.autoEmailSubject) t.autoEmailSubject = existingObj.autoEmailSubject;
        if (!t.approvalStatus && existingObj.approvalStatus) t.approvalStatus = existingObj.approvalStatus;
        if (!t.approvalSentAt && existingObj.approvalSentAt) t.approvalSentAt = existingObj.approvalSentAt;
        if (!t.approvedAt && existingObj.approvedAt) t.approvedAt = existingObj.approvedAt;
        if (!t.approvedBy && existingObj.approvedBy) t.approvedBy = existingObj.approvedBy;
        if (!t.approvedMsgId && existingObj.approvedMsgId) t.approvedMsgId = existingObj.approvedMsgId;
        if (!t.vpoStatus && existingObj.vpoStatus) t.vpoStatus = existingObj.vpoStatus;
        if (!t.vpoCnpj && existingObj.vpoCnpj) t.vpoCnpj = existingObj.vpoCnpj;
        if (!t.vpoPlates && existingObj.vpoPlates) t.vpoPlates = existingObj.vpoPlates;
        if (!t.vpoAttachmentName && existingObj.vpoAttachmentName) t.vpoAttachmentName = existingObj.vpoAttachmentName;
        if (!t.vpoAttachmentUrl && existingObj.vpoAttachmentUrl) t.vpoAttachmentUrl = existingObj.vpoAttachmentUrl;
        if (!t.contestSubtype && existingObj.contestSubtype) t.contestSubtype = existingObj.contestSubtype;
        if (!t.foraTagJson && existingObj.foraTagJson) t.foraTagJson = existingObj.foraTagJson;
      }

      var alreadyExistsInSheet = (foundRowIndex > 0);
      var solLower = String(t.solicitacao || "").trim().toLowerCase();
      var isExemption = (solLower === "isenção");
      var isVpo = (solLower === "exceção vpo");
      var isContest = (solLower.indexOf("contest") !== -1);
      var isForaTag = (solLower.indexOf("fora da tag") !== -1);
      var managerCopy = resolveManagerCopy(payload.cc);
      var now = new Date();
      var nowIso = now.toISOString();

      // Operador criador do card vs. Operador ativo executando a interação atual
      var creatorOpClean = cleanOpNameGs(t.operator || "Leandro");
      var actingOpClean = cleanOpNameGs(payload.actingOperator || payload.operatorName || t.emailSentBy || t.operator || "Leandro");

      var emailResult = {
        sentClient: false,
        sentPartner: false,
        partnerReturnSent: false,
        emailSent: false,
        duplicateSkipped: false,
        approvalStatus: t.approvalStatus || "",
        vpoStatus: t.vpoStatus || "",
        clientThreadId: t.clientThreadId || "",
        financeThreadId: t.financeThreadId || "",
        partnerThreadId: t.partnerThreadId || "",
        autoEmailSubject: t.autoEmailSubject || ""
      };

      // 1) ABERTURA (CREATE) — Registro único por disparo, sem duplicidade e com segundos crescentes
      if (payload.action === "create") {
        if (alreadyExistsInSheet) {
          emailResult.duplicateSkipped = true;
        } else if (isExemption) {
          var wantClientOpen = !!t.clientEmail && ((payload.sendClientRegisteredEmail === true) || (payload.notifyClient !== false) || (payload.sendOpeningEmails === true));
          if (wantClientOpen && t.clientEmail) {
            var rExCli = enviarAberturaIsencaoCliente(t, managerCopy, creatorOpClean);
            emailResult.sentClient = rExCli.sent;
            if (rExCli.sent) {
              var cliSentDate = new Date(now.getTime() + 1000);
              t.emailSentAt = cliSentDate.toISOString();
              t.emailSentBy = creatorOpClean;
              t.clientThreadId = rExCli.threadId || t.clientThreadId || "";
              t.autoEmailSubject = rExCli.subject || "";
              t.description = prependObservationGs(
                t.description,
                creatorOpClean + " • E-mail",
                "Confirmação de protocolo enviada para o cliente.",
                formatNowBRGs(cliSentDate)
              );
            }
          }

          var titleIssuedUpper = String(t.titleIssued || "").trim().toUpperCase();
          var wantFinanceNow = (titleIssuedUpper === "SIM") ||
                               (payload.sendFinanceExemptionEmail === true && titleIssuedUpper !== "NAO");
          if (wantFinanceNow) {
            var rFin = enviarSolicitacaoIsencaoFinanceiro(t, managerCopy, creatorOpClean);
            emailResult.sentPartner = rFin.sent;
            if (rFin.sent) {
              var finSentDate = new Date(now.getTime() + 2000);
              t.financeSentAt = finSentDate.toISOString();
              t.partnerNotifiedAt = finSentDate.toISOString();
              t.approvalSentAt = finSentDate.toISOString();
              t.financeThreadId = rFin.threadId || "";
              t.approvalStatus = EXIGIR_APROVACAO_GESTOR ? "WAITING_APPROVAL" : "APPROVED";
              emailResult.approvalStatus = t.approvalStatus;
              // Autoria do operador que enviou (e não "Financeiro")
              t.description = prependObservationGs(
                t.description,
                creatorOpClean + " • E-mail",
                "E-mail de solicitação de isenção enviado para Gestão e Financeiro" + (t.invoiceTitle ? (" (Título " + t.invoiceTitle + ")") : "") + ".",
                formatNowBRGs(finSentDate)
              );
            }
          }
        } else if (isVpo) {
          if (t.clientEmail && payload.notifyClient !== false) {
            var rVpoOpenCli = enviarAberturaVpoCliente(t, managerCopy, creatorOpClean);
            emailResult.sentClient = rVpoOpenCli.sent;
            if (rVpoOpenCli.sent) {
              var vpoCliDt = new Date(now.getTime() + 1000);
              t.emailSentAt = vpoCliDt.toISOString();
              t.emailSentBy = creatorOpClean;
              t.clientThreadId = rVpoOpenCli.threadId || "";
              t.autoEmailSubject = rVpoOpenCli.subject || "";
              t.description = prependObservationGs(
                t.description,
                creatorOpClean + " • E-mail",
                "Confirmação de protocolo enviada para o cliente.",
                formatNowBRGs(vpoCliDt)
              );
            }
          }
          var rVpoMm = enviarSolicitacaoVpoMoveMais(t, payload.vpoAttachment || null, payload.vpoExtraNotes || "", managerCopy, creatorOpClean);
          emailResult.sentPartner = rVpoMm.sent;
          if (rVpoMm.sent) {
            var vpoMmDt = new Date(now.getTime() + 2000);
            t.partnerNotifiedAt = vpoMmDt.toISOString();
            t.partnerThreadId = rVpoMm.threadId || "";
            t.vpoStatus = "WAITING_PARTNER";
            emailResult.vpoStatus = t.vpoStatus;
            emailResult.partnerThreadId = t.partnerThreadId;
            t.description = prependObservationGs(
              t.description,
              creatorOpClean + " • E-mail",
              "Exceção de VPO encaminhada à MoveMais" + (t.vpoAttachmentName ? " (com arquivo em anexo)." : "."),
              formatNowBRGs(vpoMmDt)
            );
          }
        } else if (isContest && isExternalPartnerGs(t.terceiro)) {
          var wantContestCli = !!t.clientEmail && (payload.notifyClient !== false);
          if (wantContestCli) {
            var rContCli = enviarAberturaContestacaoCliente(t, payload, managerCopy, creatorOpClean);
            emailResult.sentClient = rContCli.sent;
            if (rContCli.sent) {
              var contCliDt = new Date(now.getTime() + 1000);
              t.emailSentAt = contCliDt.toISOString();
              t.emailSentBy = creatorOpClean;
              t.clientThreadId = rContCli.threadId || "";
              t.autoEmailSubject = rContCli.subject || "";
              t.description = prependObservationGs(
                t.description,
                creatorOpClean + " • E-mail",
                "Confirmação de abertura de contestação enviada por e-mail ao cliente.",
                formatNowBRGs(contCliDt)
              );
            }
          }
          if (payload.notifyPartner !== false) {
            var rContOp = enviarSolicitacaoContestacaoOperadora(t, payload, managerCopy, creatorOpClean);
            emailResult.sentPartner = rContOp.sent;
            if (rContOp.sent) {
              var afterPartnerNow = new Date(now.getTime() + 2000);
              t.partnerNotifiedAt = afterPartnerNow.toISOString();
              t.partnerThreadId = rContOp.threadId || "";
              t.vpoStatus = "WAITING_PARTNER";
              emailResult.vpoStatus = t.vpoStatus;
              emailResult.partnerThreadId = t.partnerThreadId;
              var qtdPass = Array.isArray(payload.contestRows) && payload.contestRows.length > 0 ? payload.contestRows.length : 1;
              t.description = prependObservationGs(
                t.description,
                creatorOpClean + " • E-mail",
                "Solicitação de contestação enviada por e-mail para " + (t.terceiro || "MoveMais") + " (" + qtdPass + " registro(s)).",
                formatNowBRGs(afterPartnerNow)
              );
            }
          }
        } else if (isForaTag && isExternalPartnerGs(t.terceiro)) {
          if (payload.foraTagItems && Array.isArray(payload.foraTagItems)) {
            t.foraTagJson = JSON.stringify(payload.foraTagItems);
          }
          if (t.clientEmail && payload.notifyClient !== false) {
            var rFtOpenCli = enviarAberturaForaTagCliente(t, payload, managerCopy, creatorOpClean);
            emailResult.sentClient = rFtOpenCli.sent;
            if (rFtOpenCli.sent) {
              var ftCliDt = new Date(now.getTime() + 1000);
              t.emailSentAt = ftCliDt.toISOString();
              t.emailSentBy = creatorOpClean;
              t.clientThreadId = rFtOpenCli.threadId || "";
              t.autoEmailSubject = rFtOpenCli.subject || "";
              t.description = prependObservationGs(
                t.description,
                creatorOpClean + " • E-mail",
                "Confirmação de abertura (Cobrança fora da TAG) enviada ao cliente.",
                formatNowBRGs(ftCliDt)
              );
            }
          }
          if (payload.notifyPartner !== false) {
            var rFtOp = enviarSolicitacaoForaTagOperadora(t, payload, managerCopy, creatorOpClean);
            emailResult.sentPartner = rFtOp.sent;
            if (rFtOp.sent) {
              var ftOpDt = new Date(now.getTime() + 2000);
              t.partnerNotifiedAt = ftOpDt.toISOString();
              t.partnerThreadId = rFtOp.threadId || "";
              t.vpoStatus = "WAITING_PARTNER";
              emailResult.vpoStatus = t.vpoStatus;
              emailResult.partnerThreadId = t.partnerThreadId;
              t.description = prependObservationGs(
                t.description,
                creatorOpClean + " • E-mail",
                "Solicitação de atribuição (Cobrança fora da TAG) enviada para " + (t.terceiro || "MoveMais") + ".",
                formatNowBRGs(ftOpDt)
              );
            }
          }
        } else if (payload.sendOpeningEmails === true) {
          var rOpen = dispararAberturaGeral(t, payload.notifyClient !== false, payload.notifyPartner !== false, managerCopy, creatorOpClean);
          emailResult.sentClient = rOpen.sentClient;
          emailResult.sentPartner = rOpen.sentPartner;
          if (rOpen.sentClient) {
            var genCliDt = new Date(now.getTime() + 1000);
            t.emailSentAt = genCliDt.toISOString();
            t.emailSentBy = creatorOpClean;
            t.clientThreadId = rOpen.clientThreadId || "";
            t.autoEmailSubject = rOpen.subject || "";
            t.description = prependObservationGs(
              t.description,
              creatorOpClean + " • E-mail",
              "Confirmação de protocolo enviada para o cliente.",
              formatNowBRGs(genCliDt)
            );
          }
          if (rOpen.sentPartner) {
            var genParDt = new Date(now.getTime() + 2000);
            t.partnerNotifiedAt = genParDt.toISOString();
            t.partnerThreadId = rOpen.partnerThreadId || "";
            t.description = prependObservationGs(
              t.description,
              creatorOpClean + " • E-mail",
              (t.solicitacao || "Solicitação") + " encaminhada por e-mail para " + (t.terceiro || "parceiro") + ".",
              formatNowBRGs(genParDt)
            );
          }
        }
      }

      // 2) ENVIAR AO FINANCEIRO + GESTOR PÓS-ABERTURA (Autoria do operador ativo)
      if (payload.action === "update" && isExemption && payload.sendFinanceExemptionEmail === true && !previousFinanceSentAt) {
        var rFin2 = enviarSolicitacaoIsencaoFinanceiro(t, managerCopy, actingOpClean);
        emailResult.sentPartner = rFin2.sent;
        if (rFin2.sent) {
          t.financeSentAt = nowIso;
          t.partnerNotifiedAt = nowIso;
          t.approvalSentAt = nowIso;
          t.financeThreadId = rFin2.threadId || "";
          t.approvalStatus = EXIGIR_APROVACAO_GESTOR ? "WAITING_APPROVAL" : "APPROVED";
          emailResult.approvalStatus = t.approvalStatus;
          t.description = prependObservationGs(
            t.description,
            actingOpClean + " • E-mail",
            "E-mail de solicitação de isenção enviado para Gestão e Financeiro" + (t.invoiceTitle ? (" (Título " + t.invoiceTitle + ")") : "") + ".",
            formatNowBRGs(now)
          );
        }
      }

      // 3) RETORNO MANUAL AO CLIENTE VIA CHAT / MODAL (Humanizado + Assinatura do operador ativo)
      if (payload.sendPartnerReturn === true) {
        var rRet = dispararRetornoClienteNaThread(t, payload.partnerReturnMsg || "", managerCopy, actingOpClean);
        emailResult.partnerReturnSent = rRet.sent;
        if (rRet.sent) {
          t.emailSentAt = nowIso;
          t.emailSentBy = actingOpClean;
          t.waitingClient = "false";
          if (String(t.vpoStatus || "").toUpperCase() === "CLIENT_PENDING_REPLY") {
            t.vpoStatus = "WAITING_PARTNER";
          }
          if (rRet.threadId) t.clientThreadId = rRet.threadId;
          if (!payload.skipBackendDescLog) {
            var retFull = String(payload.partnerReturnMsg || "Retorno enviado ao cliente.").trim();
            t.description = prependObservationGs(t.description, actingOpClean + " • E-mail", retFull, formatNowBRGs(now));
          }
        }
      }

      // 3B) RESPOSTA MANUAL AO PARCEIRO VIA CHAT DO CARD
      //     - Humanizado + Assinatura do operador ativo
      //     - Devolve automaticamente a responsabilidade ao parceiro (limpa Pendente ação do operador)
      if (payload.sendToPartnerFromChat === true) {
        var rPartChat = dispararRespostaAoParceiroNaThread(t, payload.partnerChatMsg || "", managerCopy, actingOpClean);
        emailResult.sentPartner = rPartChat.sent;
        if (rPartChat.sent) {
          t.partnerNotifiedAt = nowIso;
          t.emailSentBy = actingOpClean;
          if (rPartChat.threadId) {
            if (isExemption) t.financeThreadId = rPartChat.threadId;
            else t.partnerThreadId = rPartChat.threadId;
          }
          if (isExemption) {
            var curApprUp = String(t.approvalStatus || "").toUpperCase();
            if (curApprUp === "REJECTED") t.approvalStatus = "WAITING_APPROVAL";
            else if (curApprUp === "FINANCE_PENDING_OPERATOR") t.approvalStatus = "APPROVED";
            t.vpoStatus = "";
          } else {
            t.vpoStatus = "WAITING_PARTNER";
          }
          if (!payload.skipBackendDescLog) {
            var pMsgFull = String(payload.partnerChatMsg || "").trim();
            t.description = prependObservationGs(t.description, actingOpClean + " • E-mail", pMsgFull, formatNowBRGs(now));
          }
        }
      }

      // 4) CONCLUSÃO MANUAL PELO PAINEL -> CLIENTE NA MESMA THREAD (Layout institucional final + Assinatura do operador ativo)
      var isNowDone = String(t.status || "").trim().toLowerCase() === "concluído";
      var wasAlreadyDone = previousStatus.indexOf("concl") !== -1;
      var wantFinalMail = (payload.sendClientFinalEmail === true || payload.sendClientEmail === true);
      if (wantFinalMail && isNowDone && !wasAlreadyDone) {
        if (isExemption) t.approvalStatus = "COMPLETED";
        if (isVpo || isContest || isForaTag) t.vpoStatus = "COMPLETED";
        var rEnd = isExemption
          ? enviarConclusaoIsencaoCliente(t, managerCopy, actingOpClean)
          : (isVpo && !t.resolutionMessage
              ? enviarConclusaoVpoCliente(t, managerCopy, actingOpClean)
              : enviarEmailConclusaoGeralNaThread(t, managerCopy, actingOpClean));
        emailResult.emailSent = rEnd.sent;
        if (rEnd.sent) {
          t.emailSentAt = nowIso;
          t.emailSentBy = actingOpClean;
          if (rEnd.threadId) t.clientThreadId = rEnd.threadId;
        }
      }

      emailResult.clientThreadId = t.clientThreadId || "";
      emailResult.financeThreadId = t.financeThreadId || "";
      emailResult.partnerThreadId = t.partnerThreadId || "";
      emailResult.approvalStatus = t.approvalStatus || "";
      emailResult.vpoStatus = t.vpoStatus || "";
      emailResult.description = t.description || "";

      var rowValues = ticketToRow(t);
      if (foundRowIndex > 0) sheet.getRange(foundRowIndex, 1, 1, rowValues.length).setValues([rowValues]);
      else sheet.appendRow(rowValues);

      return ContentService.createTextOutput(JSON.stringify(Object.assign({ status: "ok", action: payload.action, id: targetId }, emailResult)))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (payload.action === "delete") {
      if (targetId) {
        var dataDel = sheet.getDataRange().getDisplayValues();
        for (var r = dataDel.length - 1; r >= 1; r--) {
          if (String(dataDel[r][0]).trim() === targetId) sheet.deleteRow(r + 1);
        }
        var delRows = delSheet.getDataRange().getDisplayValues();
        var alreadyLogged = false;
        for (var d = 1; d < delRows.length; d++) {
          if (String(delRows[d][0]).trim() === targetId) { alreadyLogged = true; break; }
        }
        if (!alreadyLogged) delSheet.appendRow([targetId, new Date().toISOString()]);
      }
      return ContentService.createTextOutput(JSON.stringify({ status: "deleted", id: targetId }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({ status: "ignored" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

// =========================================================================
// GATILHO DE LEITURA A CADA 1 MINUTO
// =========================================================================
function instalarGatilhoLeitura1Minuto() {
  GmailApp.getUserLabels();
  MailApp.getRemainingDailyQuota();

  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    var fn = triggers[i].getHandlerFunction();
    if (fn === "processarLeituraRespostasIsencao" || fn === "processarAutomacoesEmailIsencao") {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }
  ScriptApp.newTrigger("processarLeituraRespostasIsencao")
    .timeBased()
    .everyMinutes(1)
    .create();
}

function autorizarPermissoesV44() {
  GmailApp.getUserLabels();
  MailApp.getRemainingDailyQuota();
}

function verificarIsencoesDoDia() {
  try { processarLeituraRespostasIsencao(); } catch (eAuto) {}

  var sheet = getOrCreateSheet("Demandas", HEADERS);
  ensureHeaders(sheet);
  var data = sheet.getDataRange().getDisplayValues();
  if (data.length <= 1) return;

  var notifyEmail = BACKOFFICE_REPLY_TO || PARTNER_EMAILS["Financeiro"];
  if (!notifyEmail) return;
  var headers = data[0];
  var hoje = Utilities.formatDate(new Date(), "America/Sao_Paulo", "dd/MM/yyyy");

  for (var i = 1; i < data.length; i++) {
    var row = data[i];
    var obj = {};
    for (var j = 0; j < headers.length; j++) obj[headers[j]] = row[j];
    var isOpen = String(obj.status || "").toLowerCase() === "em andamento";
    var isExemption = String(obj.solicitacao || "").toLowerCase() === "isenção";
    var targetDate = String(obj.titleEmissionDate || obj.returnDate || "");
    var isToday = targetDate.indexOf(hoje) === 0;
    var notSentYet = !String(obj.financeSentAt || "").trim();

    if (isOpen && isExemption && isToday && notSentYet && !obj.exemptionAlertSentAt) {
      var opClean = cleanOpNameGs(obj.operator || "Leandro");
      var html = buildTruckPagEmailHtml(
        "Lembrete • Gerar Título e Enviar Isenção",
        "Olá, <strong>" + escapeHtmlGs(opClean) + "</strong>!",
        "A solicitação de isenção abaixo atingiu a data prevista de emissão do título (" + hoje + "). Acesse o card na Central de Demandas, informe o número do título gerado e clique em 'Enviar'.",
        { "Cliente": obj.client || "-", "Protocolo": obj.ipProtocol || "-", "Valor a Isentar": obj.value || "-", "Operador": opClean },
        opClean,
        "",
        "",
        obj.ipProtocol || ""
      );
      if (sendNewHtmlMail(notifyEmail, buildCleanSubject("TruckPag • Confirmar Emissão Isenção", obj), html, "Confirmar emissão e enviar isenção hoje", opClean, "", "", "", null).sent) {
        sheet.getRange(i + 1, HEADERS.indexOf("exemptionAlertSentAt") + 1).setValue(new Date().toISOString());
      }
    }
  }
}

function backupDiarioDemandas() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var src = ss.getSheetByName("Demandas");
  if (!src) return;
  var nome = "Backup_" + Utilities.formatDate(new Date(), "America/Sao_Paulo", "yyyy-MM-dd");
  var old = ss.getSheetByName(nome);
  if (old) ss.deleteSheet(old);
  src.copyTo(ss).setName(nome);
}

function higienizarPlanilha68MilLinhas() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Demandas");
  if (!sheet) return;

  ensureHeaders(sheet);
  var allValues = sheet.getDataRange().getDisplayValues();
  if (allValues.length <= 1) return;

  var headerRow = allValues[0].slice(0, HEADERS.length);
  while (headerRow.length < HEADERS.length) {
    headerRow.push(HEADERS[headerRow.length]);
  }

  var delSheet = getOrCreateSheet("Excluidos", ["id", "deletedAt"]);
  var delData = delSheet.getDataRange().getDisplayValues();
  var deletedMap = {};
  for (var d = 1; d < delData.length; d++) {
    var did = String(delData[d][0] || "").trim();
    if (did) deletedMap[did] = true;
  }

  var idCol = 0, clientCol = 4, statusCol = 11, descCol = 17, updatedCol = 18;
  var uniqueMap = {}, orderKeys = [], newDeletedToLog = [];

  for (var i = 1; i < allValues.length; i++) {
    var row = allValues[i];
    var id = String(row[idCol] || "").trim();
    var client = String(row[clientCol] || "").trim();
    var st = String(row[statusCol] || "").trim().toLowerCase();

    if (!id && !client) continue;
    if (st.indexOf("excl") !== -1 || (id && deletedMap[id])) {
      if (id && !deletedMap[id]) {
        deletedMap[id] = true;
        newDeletedToLog.push([id, new Date().toISOString()]);
      }
      continue;
    }

    var normalizedRow = [];
    for (var c = 0; c < HEADERS.length; c++) {
      normalizedRow.push(c < row.length ? row[c] : "");
    }

    var dedupKey = id || (client.toLowerCase() + "|" + String(row[12] || "").trim());
    if (!uniqueMap[dedupKey]) {
      uniqueMap[dedupKey] = normalizedRow;
      orderKeys.push(dedupKey);
    } else {
      var prev = uniqueMap[dedupKey];
      var prevTs = Date.parse(String(prev[updatedCol] || "")) || 0;
      var currTs = Date.parse(String(normalizedRow[updatedCol] || "")) || 0;
      var prevDescLen = String(prev[descCol] || "").length;
      var currDescLen = String(normalizedRow[descCol] || "").length;
      if (currTs > prevTs || (currTs === prevTs && currDescLen >= prevDescLen)) {
        uniqueMap[dedupKey] = normalizedRow;
      }
    }
  }

  if (newDeletedToLog.length > 0) {
    delSheet.getRange(delSheet.getLastRow() + 1, 1, newDeletedToLog.length, 2).setValues(newDeletedToLog);
  }

  var cleanMatrix = [headerRow];
  for (var k = 0; k < orderKeys.length; k++) {
    cleanMatrix.push(uniqueMap[orderKeys[k]]);
  }

  sheet.clearContents();
  sheet.getRange(1, 1, cleanMatrix.length, HEADERS.length).setValues(cleanMatrix);

  var targetMaxRows = Math.max(cleanMatrix.length + 20, 50);
  var currentMaxRows = sheet.getMaxRows();
  if (currentMaxRows > targetMaxRows) {
    sheet.deleteRows(targetMaxRows + 1, currentMaxRows - targetMaxRows);
  }
}

function v83HandleActionGet(e) {
  var p = (e && e.parameter) || {};
  var act = String(p.v83Action || "").trim();
  var tid = String(p.id || "").trim();
  if (!act || !tid) return null;

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheets()[0];
  var data = sheet.getDataRange().getValues();
  if (!data || data.length < 2) return ContentService.createTextOutput("Base vazia.");

  var headers = data[0].map(function(h) { return String(h || "").trim(); });
  var idCol = headers.indexOf("id");
  if (idCol === -1) idCol = 0;

  for (var r = 1; r < data.length; r++) {
    if (String(data[r][idCol] || "").trim() === tid) {
      var nowStr = Utilities.formatDate(new Date(), Session.getScriptTimeZone() || "America/Sao_Paulo", "dd/MM/yyyy HH:mm:ss");
      var descCol = headers.indexOf("description");
      var statusCol = headers.indexOf("status");
      var curDesc = descCol !== -1 ? String(data[r][descCol] || "") : "";

      if (act === "approve_manager") {
        var note = "[" + nowStr + " - Gerente]: Aprovado via e-mail (De acordo). Encaminhado ao Financeiro.";
        if (descCol !== -1) sheet.getRange(r + 1, descCol + 1).setValue(note + (curDesc ? "\n\n" + curDesc : ""));
        if (statusCol !== -1) sheet.getRange(r + 1, statusCol + 1).setValue("Aprovada/No financeiro");
        return HtmlService.createHtmlOutput("<h3>Aprovação registrada!</h3><p>Demanda " + tid + " aprovada e encaminhada ao Financeiro.</p>");
      }

      if (act === "exemption_done") {
        var note2 = "[" + nowStr + " - Financeiro]: Isenção realizada via e-mail.";
        if (descCol !== -1) sheet.getRange(r + 1, descCol + 1).setValue(note2 + (curDesc ? "\n\n" + curDesc : ""));
        return HtmlService.createHtmlOutput("<h3>Isenção realizada registrada!</h3><p>Demanda " + tid + " atualizada para encerramento no Backoffice.</p>");
      }
    }
  }
  return HtmlService.createHtmlOutput("<h3>Registro não encontrado.</h3>");
}

function v83ScanInboxReplies() {
  var threads = GmailApp.search("newer_than:7d (in:inbox OR label:TruckPag)", 0, 40);
  var events = [];
  var myEmail = "";
  try { myEmail = String(Session.getActiveUser().getEmail() || "").toLowerCase(); } catch (e) {}

  threads.forEach(function(th) {
    var msgs = th.getMessages();
    if (!msgs || msgs.length < 2) return;
    var subject = th.getFirstMessageSubject() || "";
    var idMatch = subject.match(/\b(REC-[A-Z0-9-]+)\b/i);
    if (!idMatch) return;
    var tid = idMatch[1].toUpperCase();

    for (var i = msgs.length - 1; i >= 1; i--) {
      var m = msgs[i];
      var from = String(m.getFrom() || "");
      var fromLower = from.toLowerCase();
      if (myEmail && fromLower.indexOf(myEmail) !== -1) continue;
      var body = extractCleanHumanReplyText(m);
      var isFinance = /financ|cobran|t[ií]tulo|boleto|isen/i.test(fromLower + " " + subject);
      events.push({
        ticketId: tid,
        from: from,
        subject: subject,
        snippet: body,
        date: m.getDate() ? m.getDate().toISOString() : new Date().toISOString(),
        kind: isFinance ? "FINANCE_REPLY" : "CLIENT_REPLY"
      });
      break;
    }
  });
  return events;
}
