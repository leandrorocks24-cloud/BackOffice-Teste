(function () {
  'use strict';

  var reportMode = 'bi'; // 'bi' | 'legacy'
  var isRenderingBi = false;
  var expandedKeys = new Set();

  function hideLegacySiblings(host, activeShell) {
    Array.prototype.forEach.call(host.children || [], function (child) {
      if (child !== activeShell) {
        child.setAttribute('data-v112-hidden', '1');
        child.style.setProperty('display', 'none', 'important');
      }
    });
  }

  function restoreLegacySiblings(host) {
    Array.prototype.forEach.call(host.querySelectorAll('[data-v112-hidden="1"]'), function (child) {
      child.removeAttribute('data-v112-hidden');
      child.style.removeProperty('display');
    });
  }

  function findHistoryBody(item, btn) {
    var selectors = [
      '[data-history-body]',
      '.history-body',
      '.history-text',
      '.timeline-body',
      '.msg-body',
      '.chat-body',
      'pre',
      'p'
    ];
    for (var i = 0; i < selectors.length; i++) {
      var el = item.querySelector(selectors[i]);
      if (el && el !== btn && !el.contains(btn)) return el;
    }
    var divs = item.querySelectorAll('div, span');
    var best = null;
    var bestLen = 0;
    for (var j = 0; j < divs.length; j++) {
      var d = divs[j];
      if (d === btn || d.contains(btn) || d.querySelector('button')) continue;
      var len = (d.textContent || '').trim().length;
      if (len > bestLen) {
        bestLen = len;
        best = d;
      }
    }
    return best;
  }

  function installHistoryFix() {
    if (document.__truckpagV112FixV2) return;
    document.__truckpagV112FixV2 = true;

    document.addEventListener('click', function (ev) {
      var target = ev.target && ev.target.closest ? ev.target.closest('button, a, [role="button"]') : null;
      if (!target) return;

      var txt = (target.textContent || '').trim();
      var isToggle =
        target.hasAttribute('data-history-toggle') ||
        target.classList.contains('history-toggle') ||
        target.classList.contains('btn-ver-historico') ||
        /^(▾|▼)?\s*ver$/i.test(txt) ||
        /^(▴|▲)?\s*recolher$/i.test(txt);

      if (!isToggle) return;

      var item =
        target.closest('[data-history-item], .history-item, .timeline-item, .chat-item, .msg-item, li') ||
        target.parentElement;
      if (!item) return;

      ev.preventDefault();
      ev.stopPropagation();

      var key = target.getAttribute('data-history-key') || item.getAttribute('data-history-key') || txt + '_' + item.offsetTop;
      var body = findHistoryBody(item, target);
      var shouldExpand = !item.classList.contains('is-expanded');

      if (shouldExpand) {
        expandedKeys.add(key);
        item.classList.add('is-expanded');
        item.style.setProperty('max-height', 'none', 'important');
        item.style.setProperty('overflow', 'visible', 'important');
        item.style.setProperty('height', 'auto', 'important');
        if (body) {
          body.classList.add('is-expanded');
          body.style.setProperty('display', 'block', 'important');
          body.style.setProperty('-webkit-line-clamp', 'unset', 'important');
          body.style.setProperty('max-height', 'none', 'important');
          body.style.setProperty('overflow', 'visible', 'important');
          body.style.setProperty('text-overflow', 'clip', 'important');
          body.style.setProperty('white-space', 'pre-wrap', 'important');
          body.style.setProperty('word-break', 'break-word', 'important');
        }
        target.textContent = '▴ Recolher';
        target.setAttribute('aria-expanded', 'true');
      } else {
        expandedKeys.delete(key);
        item.classList.remove('is-expanded');
        item.style.removeProperty('max-height');
        item.style.removeProperty('overflow');
        item.style.removeProperty('height');
        if (body) {
          body.classList.remove('is-expanded');
          body.style.removeProperty('display');
          body.style.removeProperty('-webkit-line-clamp');
          body.style.removeProperty('max-height');
          body.style.removeProperty('overflow');
          body.style.removeProperty('text-overflow');
          body.style.removeProperty('white-space');
          body.style.removeProperty('word-break');
        }
        target.textContent = '▾ Ver';
        target.setAttribute('aria-expanded', 'false');
      }
    }, true);
  }

  function renderBiClean(host) {
    if (!host || isRenderingBi || reportMode === 'legacy') return;
    isRenderingBi = true;

    try {
      var shell = host.querySelector(':scope > [data-bi-v112="1"]');
      if (!shell) {
        shell = document.createElement('section');
        shell.className = 'bi-v112-shell';
        shell.setAttribute('data-bi-v112', '1');
        shell.innerHTML =
          '<div class="bi-v112-topbar">' +
            '<div>' +
              '<div class="bi-v112-eyebrow">INTELIGÊNCIA EXECUTIVA • SLA & AUTOMAÇÃO</div>' +
              '<h2 class="bi-v112-title">Visão Consolidada de SLA</h2>' +
            '</div>' +
            '<button type="button" class="bi-v112-toggle" id="btnToggleBiLegacy">Ver layout legado</button>' +
          '</div>' +
          '<div class="bi-kpi-grid" id="biV112Kpis"></div>' +
          '<div class="bi-card">' +
            '<div class="bi-card__head"><h3>Matriz Consolidada (sem duplicação)</h3></div>' +
            '<div class="bi-table-wrap">' +
              '<table class="bi-table">' +
                '<thead><tr><th>Parceiro</th><th>Tipo</th><th>Concluídos</th><th>% Auto</th><th>SLA Médio</th><th>Meta</th><th>Status</th></tr></thead>' +
                '<tbody id="biV112Rows"></tbody>' +
              '</table>' +
            '</div>' +
          '</div>';
        host.insertBefore(shell, host.firstChild);

        var btn = shell.querySelector('#btnToggleBiLegacy');
        if (btn) {
          btn.addEventListener('click', function () {
            reportMode = 'legacy';
            shell.style.setProperty('display', 'none', 'important');
            restoreLegacySiblings(host);
          });
        }
      } else {
        shell.style.removeProperty('display');
      }

      hideLegacySiblings(host, shell);

      var tickets = Array.isArray(window.demandas) ? window.demandas : (Array.isArray(window.tickets) ? window.tickets : []);
      var map = {};
      tickets.forEach(function (t) {
        var p = (t && (t.parceiro || t.terceiro || t.setor)) || 'Não informado';
        if (!map[p]) {
          map[p] = { parceiro: p, tipo: /financeiro|t\.i|ti|cadastro|control/i.test(p) ? 'Interno' : 'Externo', total: 0, done: 0, auto: 0, slaSum: 0, slaN: 0, meta: Number(t.slaOficialDias || 5) };
        }
        var r = map[p];
        r.total++;
        var st = String((t && t.status) || '').toLowerCase();
        if (/conclu|finaliz|encerr/.test(st)) {
          r.done++;
          if (/auto|procedente/i.test(String(t.resolutionMode || t.closingOrigin || ''))) r.auto++;
          var d = Number(t.slaDias || t.diasResolucao || t.duracaoDias);
          if (!isNaN(d) && d >= 0) { r.slaSum += d; r.slaN++; }
        }
      });

      var rows = Object.keys(map).map(function (k) {
        var r = map[k];
        var avg = r.slaN ? +(r.slaSum / r.slaN).toFixed(1) : 0;
        return { parceiro: r.parceiro, tipo: r.tipo, done: r.done, pctAuto: r.done ? Math.round((r.auto / r.done) * 100) : 0, avg: avg, meta: r.meta, dev: +(avg - r.meta).toFixed(1) };
      });

      var totalDone = rows.reduce(function (a, r) { return a + r.done; }, 0);
      var totalAuto = rows.reduce(function (a, r) { return a + Math.round((r.pctAuto / 100) * r.done); }, 0);
      var avgGeral = totalDone ? +(rows.reduce(function (a, r) { return a + r.avg * r.done; }, 0) / totalDone).toFixed(1) : 0;
      var gargalos = rows.filter(function (r) { return r.dev > 0; }).length;

      var kpisEl = shell.querySelector('#biV112Kpis');
      if (kpisEl) {
        kpisEl.innerHTML =
          '<div class="bi-kpi"><span class="bi-kpi__label">SLA Médio Geral</span><strong class="bi-kpi__val">' + avgGeral + 'd</strong></div>' +
          '<div class="bi-kpi"><span class="bi-kpi__label">Concluídos</span><strong class="bi-kpi__val">' + totalDone + '</strong></div>' +
          '<div class="bi-kpi"><span class="bi-kpi__label">% Automação</span><strong class="bi-kpi__val">' + (totalDone ? Math.round((totalAuto / totalDone) * 100) : 0) + '%</strong></div>' +
          '<div class="bi-kpi"><span class="bi-kpi__label">Fora da meta</span><strong class="bi-kpi__val">' + gargalos + '</strong></div>';
      }

      var rowsEl = shell.querySelector('#biV112Rows');
      if (rowsEl) {
        rowsEl.innerHTML = rows.length
          ? rows.map(function (r) {
              var badge = r.dev > 0
                ? '<span class="bi-badge bi-badge--warn">+' + r.dev + 'd vs meta</span>'
                : '<span class="bi-badge bi-badge--ok">Dentro da meta</span>';
              return '<tr><td><strong>' + r.parceiro + '</strong></td><td>' + r.tipo + '</td><td>' + r.done + '</td><td>' + r.pctAuto + '%</td><td>' + r.avg + 'd</td><td>' + r.meta + 'd</td><td>' + badge + '</td></tr>';
            }).join('')
          : '<tr><td colspan="7">Sem registros carregados no escopo global para esta visão.</td></tr>';
      }
    } finally {
      setTimeout(function () { isRenderingBi = false; }, 80);
    }
  }

  function initHook() {
    var host = document.querySelector('#viewPaneReport');
    if (!host) return;
    renderBiClean(host);

    if (!host.__v112Obs) {
      var obs = new MutationObserver(function () {
        if (reportMode === 'bi' && !isRenderingBi) renderBiClean(host);
      });
      obs.observe(host, { childList: true });
      host.__v112Obs = obs;
    }
  }

  installHistoryFix();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHook);
  } else {
    initHook();
  }
  setInterval(function () {
    var host = document.querySelector('#viewPaneReport');
    if (host && reportMode === 'bi' && !host.querySelector(':scope > [data-bi-v112="1"]')) {
      renderBiClean(host);
    }
  }, 1000);
})();
