/**
 * TruckPag BackOffice - Patch v111 (Frontend JS)
 * 1) Correção definitiva de expansão/recolhimento de linhas longas no histórico (sem truncar ao clicar)
 * 2) Arquitetura BI Executiva (4 camadas) para a aba Visão (#viewPaneReport) com fonte única de agregação
 */
(function () {
  'use strict';

  var expandedHistoryIds = new Set();

  function getHistoryEntryKey(entry, idx) {
    if (!entry) return 'idx_' + idx;
    return String(entry.id || entry.messageId || ((entry.timestamp || '') + '_' + (entry.autor || '') + '_' + idx));
  }

  function formatHistoryDisplayText(entry) {
    var raw = (entry && (entry.corpo || entry.body || entry.texto || entry.resumo || entry.summary)) || '';
    return String(raw).replace(/\r\n/g, '\n').trim();
  }

  function installHistoryExpansionFix() {
    if (document.__truckpagV111HistoryBound) return;
    document.__truckpagV111HistoryBound = true;

    document.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('[data-history-toggle], .history-toggle, .btn-ver-historico') : null;
      if (!btn) return;
      ev.preventDefault();
      ev.stopPropagation();

      var key = btn.getAttribute('data-history-key') || '';
      var container = btn.closest('[data-history-item], .history-item, .timeline-item, li, div');
      var bodyEl = container ? container.querySelector('[data-history-body], .history-body, .history-text, .timeline-body') : null;

      var isExpanded = key ? expandedHistoryIds.has(key) : (container && container.classList.contains('is-expanded'));
      if (isExpanded) {
        if (key) expandedHistoryIds.delete(key);
        if (container) container.classList.remove('is-expanded');
        if (bodyEl) bodyEl.classList.remove('is-expanded');
        btn.textContent = '▾ Ver';
        btn.setAttribute('aria-expanded', 'false');
      } else {
        if (key) expandedHistoryIds.add(key);
        if (container) container.classList.add('is-expanded');
        if (bodyEl) bodyEl.classList.add('is-expanded');
        btn.textContent = '▴ Recolher';
        btn.setAttribute('aria-expanded', 'true');
      }
    }, true);
  }

  function normalizePartnerType(partnerName) {
    var p = String(partnerName || '').toLowerCase();
    if (p.indexOf('financeiro') !== -1 || p.indexOf('t.i') !== -1 || p.indexOf('ti') !== -1 || p.indexOf('gest') !== -1) {
      return 'Interno';
    }
    return 'Externo';
  }

  function isAutoProceedingTicket(t) {
    var mode = String((t && (t.resolutionMode || t.resolution_mode || t.closingOrigin)) || '').toUpperCase();
    if (mode.indexOf('AUTO') !== -1 || mode.indexOf('PROCEDENTE') !== -1) return true;
    var hist = Array.isArray(t && t.historico) ? t.historico : [];
    return hist.some(function (h) {
      var txt = String((h && (h.resumo || h.corpo || h.autor)) || '').toLowerCase();
      return txt.indexOf('auto v111') !== -1 || txt.indexOf('encerrado automaticamente') !== -1;
    });
  }

  function buildBiViewModel(tickets, filters) {
    var list = Array.isArray(tickets) ? tickets : [];
    var f = filters || {};
    var tipoFilter = f.tipo || 'Todos';
    var parceiroFilter = f.parceiro || 'Todos';
    var produtoFilter = f.produto || 'Todos';

    var filtered = list.filter(function (t) {
      var partner = (t && (t.parceiro || t.terceiro || t.setor)) || 'Não informado';
      var tipo = normalizePartnerType(partner);
      var prod = (t && t.produto) || 'Geral';
      if (tipoFilter !== 'Todos' && tipo !== tipoFilter) return false;
      if (parceiroFilter !== 'Todos' && partner !== parceiroFilter) return false;
      if (produtoFilter !== 'Todos' && prod !== produtoFilter) return false;
      return true;
    });

    var concluidos = filtered.filter(function (t) {
      var st = String((t && t.status) || '').toLowerCase();
      return st.indexOf('conclu') !== -1 || st.indexOf('finaliz') !== -1 || st.indexOf('encerr') !== -1;
    });

    var autoCount = concluidos.filter(isAutoProceedingTicket).length;
    var slaValues = concluidos
      .map(function (t) { return Number(t.slaDias || t.diasResolucao || t.duracaoDias); })
      .filter(function (n) { return !isNaN(n) && n >= 0; });

    var slaMedio = slaValues.length
      ? (slaValues.reduce(function (a, b) { return a + b; }, 0) / slaValues.length)
      : 0;

    var dentroSlaCount = concluidos.filter(function (t) {
      var d = Number(t.slaDias || t.diasResolucao || t.duracaoDias);
      var meta = Number(t.slaOficialDias || t.slaMetaDias || 5);
      return !isNaN(d) && d <= meta;
    }).length;

    var aderenciaSla = concluidos.length ? Math.round((dentroSlaCount / concluidos.length) * 100) : 0;
    var pctAutomacao = concluidos.length ? Math.round((autoCount / concluidos.length) * 100) : 0;

    var atrasados = filtered.filter(function (t) {
      var st = String((t && t.status) || '').toLowerCase();
      var isDone = st.indexOf('conclu') !== -1 || st.indexOf('finaliz') !== -1 || st.indexOf('encerr') !== -1;
      return !isDone && Boolean(t && (t.atrasado || t.isOverdue));
    }).length;

    var byPartnerMap = {};
    filtered.forEach(function (t) {
      var partner = (t && (t.parceiro || t.terceiro || t.setor)) || 'Não informado';
      if (!byPartnerMap[partner]) {
        byPartnerMap[partner] = {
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
      var row = byPartnerMap[partner];
      row.total += 1;
      var st = String((t && t.status) || '').toLowerCase();
      var isDone = st.indexOf('conclu') !== -1 || st.indexOf('finaliz') !== -1 || st.indexOf('encerr') !== -1;
      if (isDone) {
        row.concluidos += 1;
        if (isAutoProceedingTicket(t)) row.autoConcluidos += 1;
        var d = Number(t.slaDias || t.diasResolucao || t.duracaoDias);
        if (!isNaN(d) && d >= 0) {
          row.slaSoma += d;
          row.slaQtd += 1;
        }
      }
    });

    var porParceiro = Object.keys(byPartnerMap).map(function (k) {
      var r = byPartnerMap[k];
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
    }).sort(function (a, b) { return b.desvioDias - a.desvioDias || b.total - a.total; });

    return {
      kpis: {
        slaMedio: +slaMedio.toFixed(1),
        aderenciaSla: aderenciaSla,
        volumeConcluido: concluidos.length,
        pctAutomacao: pctAutomacao,
        atrasados: atrasados
      },
      porParceiro: porParceiro,
      topOffenders: porParceiro.filter(function (p) { return p.desvioDias > 0; }).slice(0, 5)
    };
  }

  function renderExecutiveBiView(containerSelector, tickets, filters) {
    var host = document.querySelector(containerSelector || '#viewPaneReport');
    if (!host) return;
    var vm = buildBiViewModel(tickets, filters);

    var partnerRowsHtml = vm.porParceiro.map(function (p) {
      var statusBadge = p.desvioDias > 0
        ? '<span class="bi-badge bi-badge--warn">+' + p.desvioDias + 'd vs meta</span>'
        : '<span class="bi-badge bi-badge--ok">Dentro da meta</span>';
      return (
        '<tr>' +
          '<td><strong>' + p.parceiro + '</strong></td>' +
          '<td>' + p.tipo + '</td>' +
          '<td>' + p.concluidos + ' / ' + p.total + '</td>' +
          '<td>' + p.pctAuto + '%</td>' +
          '<td>' + p.slaMedio + 'd</td>' +
          '<td>' + p.metaDias + 'd</td>' +
          '<td>' + statusBadge + '</td>' +
        '</tr>'
      );
    }).join('');

    host.innerHTML =
      '<section class="bi-shell" aria-label="Visão Executiva de SLA">' +
        '<div class="bi-kpi-grid">' +
          '<div class="bi-kpi"><span class="bi-kpi__label">SLA Médio Geral</span><strong class="bi-kpi__val">' + vm.kpis.slaMedio + 'd</strong></div>' +
          '<div class="bi-kpi"><span class="bi-kpi__label">Aderência ao SLA</span><strong class="bi-kpi__val">' + vm.kpis.aderenciaSla + '%</strong></div>' +
          '<div class="bi-kpi"><span class="bi-kpi__label">Concluídos</span><strong class="bi-kpi__val">' + vm.kpis.volumeConcluido + '</strong></div>' +
          '<div class="bi-kpi"><span class="bi-kpi__label">% Automação</span><strong class="bi-kpi__val">' + vm.kpis.pctAutomacao + '%</strong></div>' +
          '<div class="bi-kpi"><span class="bi-kpi__label">Atrasados</span><strong class="bi-kpi__val">' + vm.kpis.atrasados + '</strong></div>' +
        '</div>' +
        '<div class="bi-card">' +
          '<div class="bi-card__head"><h3>Gargalos & Desempenho Consolidado por Parceiro</h3></div>' +
          '<div class="bi-table-wrap">' +
            '<table class="bi-table">' +
              '<thead><tr><th>Parceiro</th><th>Tipo</th><th>Concluídos</th><th>% Auto</th><th>SLA Médio</th><th>Meta</th><th>Status</th></tr></thead>' +
              '<tbody>' + (partnerRowsHtml || '<tr><td colspan="7">Sem dados para o filtro atual.</td></tr>') + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  installHistoryExpansionFix();

  window.TruckPagV111 = {
    getHistoryEntryKey: getHistoryEntryKey,
    formatHistoryDisplayText: formatHistoryDisplayText,
    buildBiViewModel: buildBiViewModel,
    renderExecutiveBiView: renderExecutiveBiView
  };
})();
