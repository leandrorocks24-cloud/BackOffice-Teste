/**
 * TruckPag BackOffice - v112 (Auto-hook funcional)
 * - Corrige expansao/recolhimento do historico longo (delegacao + MutationObserver)
 * - Substitui automaticamente a aba Visao (#viewPaneReport) pelo BI executivo de 4 camadas
 *   sem depender de chamada manual no console.
 */
(function () {
  'use strict';

  var expandedHistoryIds = new Set();
  var reportMode = 'bi'; // 'bi' | 'legacy'
  var legacyReportSnapshot = '';
  var isRenderingBi = false;

  function getHistoryKey(el, idx) {
    if (!el) return 'h_' + idx;
    return el.getAttribute('data-history-key') || ('h_' + idx);
  }

  function installHistoryAutoFix() {
    if (document.__truckpagV112HistoryBound) return;
    document.__truckpagV112HistoryBound = true;

    document.addEventListener('click', function (ev) {
      var target = ev.target;
      if (!target || !target.closest) return;

      var btn = target.closest('[data-history-toggle], .history-toggle, .btn-ver-historico, button, a');
      if (!btn) return;

      var label = (btn.textContent || '').trim();
      var isToggleLabel = label === '▾ Ver' || label === '▴ Recolher' || /^▾\s*Ver/i.test(label) || /^▴\s*Recolher/i.test(label);
      var isToggleAttr = btn.hasAttribute('data-history-toggle') || btn.classList.contains('history-toggle') || btn.classList.contains('btn-ver-historico');
      if (!isToggleLabel && !isToggleAttr) return;

      var item = btn.closest('[data-history-item], .history-item, .timeline-item, .chat-item, .msg-item, li') || btn.parentElement;
      if (!item) return;

      ev.preventDefault();
      ev.stopPropagation();

      var key = getHistoryKey(btn, 0);
      var isExpanded = item.classList.contains('is-expanded') || item.getAttribute('data-expanded') === 'true';

      var bodyCandidates = item.querySelectorAll('[data-history-body], .history-body, .history-text, .timeline-body, .msg-body, p, pre, div');
      var bodyEl = null;
      for (var i = 0; i < bodyCandidates.length; i++) {
        var cand = bodyCandidates[i];
        if (cand === btn || cand.contains(btn)) continue;
        var txt = (cand.textContent || '').trim();
        if (txt.length > 25) {
          bodyEl = cand;
          break;
        }
      }

      if (isExpanded) {
        expandedHistoryIds.delete(key);
        item.classList.remove('is-expanded');
        item.setAttribute('data-expanded', 'false');
        if (bodyEl) {
          bodyEl.classList.remove('is-expanded');
          bodyEl.style.maxHeight = '';
          bodyEl.style.webkitLineClamp = '';
          bodyEl.style.overflow = '';
          bodyEl.style.whiteSpace = '';
        }
        btn.textContent = '▾ Ver';
        btn.setAttribute('aria-expanded', 'false');
      } else {
        expandedHistoryIds.add(key);
        item.classList.add('is-expanded');
        item.setAttribute('data-expanded', 'true');
        if (bodyEl) {
          bodyEl.classList.add('is-expanded');
          bodyEl.style.maxHeight = 'none';
          bodyEl.style.webkitLineClamp = 'unset';
          bodyEl.style.overflow = 'visible';
          bodyEl.style.whiteSpace = 'pre-wrap';
          bodyEl.style.wordBreak = 'break-word';
        }
        btn.textContent = '▴ Recolher';
        btn.setAttribute('aria-expanded', 'true');
      }
    }, true);
  }

  function findTicketsArray() {
    var candidates = [
      window.demandas,
      window.DEMANDAS,
      window.tickets,
      window.state && window.state.demandas,
      window.state && window.state.tickets,
      window.appState && window.appState.demandas
    ];
    for (var i = 0; i < candidates.length; i++) {
      if (Array.isArray(candidates[i]) && candidates[i].length > 0) {
        return candidates[i];
      }
    }
    return [];
  }

  function normalizePartnerType(name) {
    var s = String(name || '').toLowerCase();
    if (s.indexOf('financeiro') !== -1 || s.indexOf('t.i') !== -1 || s === 'ti' || s.indexOf('cadastro') !== -1 || s.indexOf('control') !== -1) {
      return 'Interno';
    }
    return 'Externo';
  }

  function isAutoTicket(t) {
    var mode = String((t && (t.resolutionMode || t.resolution_mode || t.closingOrigin)) || '').toUpperCase();
    if (mode.indexOf('AUTO') !== -1 || mode.indexOf('PROCEDENTE') !== -1) return true;
    var hist = Array.isArray(t && t.historico) ? t.historico : [];
    return hist.some(function (h) {
      var txt = String((h && (h.resumo || h.corpo || h.autor)) || '').toLowerCase();
      return txt.indexOf('auto v111') !== -1 || txt.indexOf('auto v112') !== -1 || txt.indexOf('encerrado automaticamente') !== -1;
    });
  }

  function parsePartnerRowsFromDom(host) {
    var rows = [];
    var cards = host.querySelectorAll('[data-partner], .partner-card, .report-partner-card');
    cards.forEach(function (c) {
      var name = c.getAttribute('data-partner') || (c.querySelector('h3, h4, .partner-name, strong') && c.querySelector('h3, h4, .partner-name, strong').textContent.trim());
      if (!name) return;
      var text = c.textContent || '';
      var doneMatch = text.match(/(\d+)\s*Conclu[ií]dos/i);
      var slaMatch = text.match(/([\d.,]+)\s*dias/i);
      var concluidos = doneMatch ? Number(doneMatch[1]) : 0;
      var slaMedio = slaMatch ? Number(slaMatch[1].replace(',', '.')) : 0;
      rows.push({
        parceiro: name,
        tipo: normalizePartnerType(name),
        concluidos: concluidos,
        total: concluidos,
        autoConcluidos: 0,
        pctAuto: 0,
        slaMedio: isNaN(slaMedio) ? 0 : slaMedio,
        metaDias: 5,
        desvioDias: isNaN(slaMedio) ? 0 : +(slaMedio - 5).toFixed(1)
      });
    });
    return rows;
  }

  function buildBiModel(tickets, domFallbackRows) {
    var list = Array.isArray(tickets) ? tickets : [];
    var rows = [];

    if (list.length > 0) {
      var map = {};
      list.forEach(function (t) {
        var partner = (t && (t.parceiro || t.terceiro || t.setor)) || 'Não informado';
        if (!map[partner]) {
          map[partner] = {
            parceiro: partner,
            tipo: normalizePartnerType(partner),
            total: 0,
            concluidos: 0,
            autoConcluidos: 0,
            slaSoma: 0,
            slaQtd: 0,
            metaDias: Number(t.slaOficialDias || t.slaMetaDias || 5)
          };
        }
        var r = map[partner];
        r.total += 1;
        var st = String((t && t.status) || '').toLowerCase();
        var done = st.indexOf('conclu') !== -1 || st.indexOf('finaliz') !== -1 || st.indexOf('encerr') !== -1;
        if (done) {
          r.concluidos += 1;
          if (isAutoTicket(t)) r.autoConcluidos += 1;
          var d = Number(t.slaDias || t.diasResolucao || t.duracaoDias);
          if (!isNaN(d) && d >= 0) {
            r.slaSoma += d;
            r.slaQtd += 1;
          }
        }
      });
      rows = Object.keys(map).map(function (k) {
        var r = map[k];
        var slaAvg = r.slaQtd ? +(r.slaSoma / r.slaQtd).toFixed(1) : 0;
        return {
          parceiro: r.parceiro,
          tipo: r.tipo,
          total: r.total,
          concluidos: r.concluidos,
          autoConcluidos: r.autoConcluidos,
          pctAuto: r.concluidos ? Math.round((r.autoConcluidos / r.concluidos) * 100) : 0,
          slaMedio: slaAvg,
          metaDias: r.metaDias,
          desvioDias: +(slaAvg - r.metaDias).toFixed(1)
        };
      });
    } else if (Array.isArray(domFallbackRows) && domFallbackRows.length > 0) {
      rows = domFallbackRows;
    }

    rows.sort(function (a, b) { return b.desvioDias - a.desvioDias || b.concluidos - a.concluidos; });

    var totalConcluidos = rows.reduce(function (acc, r) { return acc + r.concluidos; }, 0);
    var totalAuto = rows.reduce(function (acc, r) { return acc + r.autoConcluidos; }, 0);
    var slaWeightedSum = rows.reduce(function (acc, r) { return acc + (r.slaMedio * r.concluidos); }, 0);
    var slaMedioGeral = totalConcluidos ? +(slaWeightedSum / totalConcluidos).toFixed(1) : 0;
    var dentroMeta = rows.reduce(function (acc, r) { return acc + (r.slaMedio <= r.metaDias ? r.concluidos : 0); }, 0);
    var aderencia = totalConcluidos ? Math.round((dentroMeta / totalConcluidos) * 100) : 0;
    var pctAuto = totalConcluidos ? Math.round((totalAuto / totalConcluidos) * 100) : 0;

    return {
      kpis: {
        slaMedioGeral: slaMedioGeral,
        aderencia: aderencia,
        totalConcluidos: totalConcluidos,
        pctAuto: pctAuto,
        gargalos: rows.filter(function (r) { return r.desvioDias > 0; }).length
      },
      rows: rows
    };
  }

  function renderBiIntoReportPane(host) {
    if (!host || isRenderingBi) return;
    if (reportMode === 'legacy') return;

    if (!legacyReportSnapshot && host.innerHTML && host.innerHTML.indexOf('bi-v112-shell') === -1 && host.innerHTML.trim().length > 200) {
      legacyReportSnapshot = host.innerHTML;
    }

    var domFallback = parsePartnerRowsFromDom(host);
    var model = buildBiModel(findTicketsArray(), domFallback);

    var trHtml = model.rows.map(function (r) {
      var badge = r.desvioDias > 0
        ? '<span class="bi-badge bi-badge--warn">+' + r.desvioDias + 'd vs meta</span>'
        : '<span class="bi-badge bi-badge--ok">Dentro da meta</span>';
      return (
        '<tr>' +
          '<td><strong>' + r.parceiro + '</strong></td>' +
          '<td>' + r.tipo + '</td>' +
          '<td>' + r.concluidos + '</td>' +
          '<td>' + r.pctAuto + '%</td>' +
          '<td>' + r.slaMedio + 'd</td>' +
          '<td>' + r.metaDias + 'd</td>' +
          '<td>' + badge + '</td>' +
        '</tr>'
      );
    }).join('');

    isRenderingBi = true;
    try {
      host.innerHTML =
        '<section class="bi-v112-shell" data-bi-v112="1">' +
          '<div class="bi-v112-topbar">' +
            '<div>' +
              '<div class="bi-v112-eyebrow">INTELIGÊNCIA EXECUTIVA • SLA & AUTOMAÇÃO (v112)</div>' +
              '<h2 class="bi-v112-title">Visão Consolidada de SLA</h2>' +
            '</div>' +
            '<button type="button" class="bi-v112-toggle" id="btnToggleBiLegacy">Ver layout legado</button>' +
          '</div>' +
          '<div class="bi-kpi-grid">' +
            '<div class="bi-kpi"><span class="bi-kpi__label">SLA Médio Geral</span><strong class="bi-kpi__val">' + model.kpis.slaMedioGeral + 'd</strong></div>' +
            '<div class="bi-kpi"><span class="bi-kpi__label">Aderência ao SLA</span><strong class="bi-kpi__val">' + model.kpis.aderencia + '%</strong></div>' +
            '<div class="bi-kpi"><span class="bi-kpi__label">Concluídos</span><strong class="bi-kpi__val">' + model.kpis.totalConcluidos + '</strong></div>' +
            '<div class="bi-kpi"><span class="bi-kpi__label">% Automação</span><strong class="bi-kpi__val">' + model.kpis.pctAuto + '%</strong></div>' +
            '<div class="bi-kpi"><span class="bi-kpi__label">Parceiros fora da meta</span><strong class="bi-kpi__val">' + model.kpis.gargalos + '</strong></div>' +
          '</div>' +
          '<div class="bi-card">' +
            '<div class="bi-card__head"><h3>Matriz Consolidada (Externos + Internos sem duplicação)</h3></div>' +
            '<div class="bi-table-wrap">' +
              '<table class="bi-table">' +
                '<thead><tr><th>Parceiro</th><th>Tipo</th><th>Concluídos</th><th>% Auto</th><th>SLA Médio</th><th>Meta</th><th>Status</th></tr></thead>' +
                '<tbody>' + (trHtml || '<tr><td colspan="7">Aguardando dados da aba Visão.</td></tr>') + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
        '</section>';

      var btn = host.querySelector('#btnToggleBiLegacy');
      if (btn) {
        btn.addEventListener('click', function () {
          reportMode = 'legacy';
          if (legacyReportSnapshot) {
            host.innerHTML = legacyReportSnapshot + '<div style="margin-top:12px;"><button type="button" class="bi-v112-toggle" id="btnBackToBiV112">Voltar para BI Executivo (v112)</button></div>';
            var backBtn = host.querySelector('#btnBackToBiV112');
            if (backBtn) {
              backBtn.addEventListener('click', function () {
                reportMode = 'bi';
                renderBiIntoReportPane(host);
              });
            }
          }
        });
      }
    } finally {
      setTimeout(function () { isRenderingBi = false; }, 60);
    }
  }

  function installReportAutoHook() {
    var host = document.querySelector('#viewPaneReport');
    if (!host) return;

    renderBiIntoReportPane(host);

    if (host.__truckpagV112Observer) return;
    var observer = new MutationObserver(function () {
      if (reportMode !== 'bi' || isRenderingBi) return;
      if (!host.querySelector('[data-bi-v112="1"]')) {
        renderBiIntoReportPane(host);
      }
    });
    observer.observe(host, { childList: true, subtree: true });
    host.__truckpagV112Observer = observer;

    document.addEventListener('click', function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('button, a, [role="tab"]') : null;
      if (!t) return;
      if (/vis[aã]o/i.test(t.textContent || '')) {
        reportMode = 'bi';
        setTimeout(function () { renderBiIntoReportPane(host); }, 120);
      }
    }, true);
  }

  installHistoryAutoFix();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installReportAutoHook);
  } else {
    installReportAutoHook();
  }
  setTimeout(installReportAutoHook, 800);

  window.TruckPagV112 = {
    renderExecutiveBiView: function (sel, tickets) {
      var el = document.querySelector(sel || '#viewPaneReport');
      if (el) {
        reportMode = 'bi';
        renderBiIntoReportPane(el);
      }
      return buildBiModel(tickets || findTicketsArray(), []);
    }
  };
})();
