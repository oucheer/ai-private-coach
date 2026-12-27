/* 企业家专属 AI 私人教练 · 全站交互与动效（无外部依赖，兼容 file:// 与静态服务器） */
(function () {
  'use strict';
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    requestAnimationFrame(function () { document.body.classList.add('is-loaded'); });

    /* 1. 页面转场（真实多页跳转） */
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href');
      if (!href || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (/^(https?:|mailto:|tel:|javascript:)/i.test(href)) return;
      if (href.charAt(0) === '#') return;
      if (href.indexOf('.html') === -1) return;
      e.preventDefault();
      if (prefersReduced) { window.location.href = href; return; }
      document.body.classList.add('is-leaving');
      setTimeout(function () { window.location.href = href; }, 230);
    });

    /* 2. 移动端导航 */
    var navToggle = document.querySelector('.nav-toggle');
    var siteNav = document.querySelector('.site-nav');
    if (navToggle && siteNav) {
      navToggle.addEventListener('click', function () {
        var open = siteNav.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      siteNav.addEventListener('click', function (e) {
        if (e.target.closest('a')) {
          siteNav.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }

    /* 3. 顶部进度条 / 吸顶阴影 / 回到顶部 */
    var header = document.querySelector('.site-header');
    var progressBar = document.querySelector('.scroll-progress');
    var backTop = document.querySelector('.back-to-top');
    var ringCircle = backTop ? backTop.querySelector('.ring circle:last-child') : null;
    var circumference = 132;
    if (ringCircle) {
      ringCircle.style.strokeDasharray = String(circumference);
      ringCircle.style.strokeDashoffset = String(circumference);
    }
    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var ratio = Math.min(1, y / max);
      if (progressBar) progressBar.style.width = (ratio * 100).toFixed(2) + '%';
      if (header) header.classList.toggle('is-scrolled', y > 16);
      if (backTop) {
        backTop.classList.toggle('is-visible', y > 480);
        if (ringCircle) ringCircle.style.strokeDashoffset = String(circumference * (1 - ratio));
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (backTop) {
      backTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      });
    }

    /* 4. 滚动显现动画 */
    var reveals = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window && !prefersReduced) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach(function (el) {
        if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + 'ms';
        io.observe(el);
      });
    } else {
      reveals.forEach(function (el) { el.classList.add('in-view'); });
    }

    /* 5. 数字滚动 */
    var counters = document.querySelectorAll('[data-count]');
    function animateCounter(el) {
      var target = parseFloat(el.getAttribute('data-count'));
      if (isNaN(target)) return;
      var prefix = el.getAttribute('data-prefix') || '';
      var suffix = el.getAttribute('data-suffix') || '';
      var comma = el.getAttribute('data-format') === 'comma';
      var dur = prefersReduced ? 0 : 1200;
      var start = null;
      function fmt(n) {
        var v = Math.round(n);
        return prefix + (comma ? v.toLocaleString('en-US') : String(v)) + suffix;
      }
      if (dur === 0) { el.textContent = fmt(target); return; }
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(target * eased);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (counters.length) {
      if ('IntersectionObserver' in window) {
        var cio = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { animateCounter(en.target); cio.unobserve(en.target); }
          });
        }, { threshold: 0.4 });
        counters.forEach(function (el) { cio.observe(el); });
      } else {
        counters.forEach(animateCounter);
      }
    }

    /* 6. 卡片追光与按钮涟漪 */
    document.querySelectorAll('.spotlight').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
    document.querySelectorAll('.btn, .delivery-row, .delivery-closure').forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (prefersReduced) return;
        var r = el.getBoundingClientRect();
        var s = document.createElement('span');
        var size = Math.max(r.width, r.height);
        s.className = 'ripple-wave';
        s.style.width = s.style.height = size + 'px';
        s.style.left = (e.clientX - r.left - size / 2) + 'px';
        s.style.top = (e.clientY - r.top - size / 2) + 'px';
        el.appendChild(s);
        setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 680);
      });
    });

    /* 7. 通用 Tabs（支持 hash 直达指定面板） */
    function activateTab(group, key) {
      group.querySelectorAll('[data-tab-btn]').forEach(function (btn) {
        var on = btn.getAttribute('data-tab-btn') === key;
        btn.classList.toggle('is-active', on);
        if (btn.hasAttribute('aria-selected')) btn.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      group.querySelectorAll('[data-tab-panel]').forEach(function (panel) {
        var on = panel.getAttribute('data-tab-panel') === key;
        panel.classList.toggle('is-active', on);
        panel.hidden = !on;
      });
    }
    var groups = document.querySelectorAll('[data-tabs]');
    groups.forEach(function (group) {
      group.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-tab-btn]');
        if (!btn || !group.contains(btn)) return;
        activateTab(group, btn.getAttribute('data-tab-btn'));
      });
      group.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var btns = Array.prototype.slice.call(group.querySelectorAll('[data-tab-btn]'));
        var idx = btns.indexOf(document.activeElement);
        if (idx === -1) return;
        e.preventDefault();
        var next = (idx + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length;
        btns[next].focus();
        activateTab(group, btns[next].getAttribute('data-tab-btn'));
      });
    });
    document.querySelectorAll('[data-open-tab]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var key = link.getAttribute('data-open-tab');
        var group = document.querySelector('[data-tabs]');
        if (group) {
          e.preventDefault();
          activateTab(group, key);
          var panel = group.querySelector('[data-tab-panel="' + key + '"]');
          if (panel) panel.scrollIntoView({ block: 'start', behavior: prefersReduced ? 'auto' : 'smooth' });
        }
      });
    });
    if (location.hash) {
      var hashKey = decodeURIComponent(location.hash.slice(1));
      groups.forEach(function (group) {
        var matchBtn = group.querySelector('[data-tab-btn="' + hashKey + '"]');
        var matchPanel = group.querySelector('[data-tab-panel="' + hashKey + '"]');
        if (matchBtn && matchPanel) {
          activateTab(group, hashKey);
          if (matchBtn.hasAttribute('data-scroll-hash')) {
            var targetEl = matchPanel.querySelector('[id="' + hashKey + '"]') || matchPanel;
            setTimeout(function () { targetEl.scrollIntoView({ block: 'start', behavior: prefersReduced ? 'auto' : 'smooth' }); }, 80);
          }
        }
      });
    }

    /* 8. Before / After 切换 */
    document.querySelectorAll('[data-ba-switch]').forEach(function (wrap) {
      var box = wrap.closest('.ba-box') || document;
      wrap.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-ba]');
        if (!btn) return;
        var key = btn.getAttribute('data-ba');
        wrap.querySelectorAll('[data-ba]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        box.querySelectorAll('[data-ba-panel]').forEach(function (p) {
          p.classList.toggle('is-active', p.getAttribute('data-ba-panel') === key);
        });
      });
    });

    /* 9. 列表筛选 */
    document.querySelectorAll('[data-filter-group]').forEach(function (group) {
      var targetSelector = group.getAttribute('data-filter-group');
      var container = document.querySelector(targetSelector);
      if (!container) return;
      var items = container.querySelectorAll('[data-cat]');
      group.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-filter]');
        if (!btn) return;
        var f = btn.getAttribute('data-filter');
        group.querySelectorAll('[data-filter]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        var visible = 0;
        items.forEach(function (it) {
          var cats = (it.getAttribute('data-cat') || '').split(/\s+/);
          var show = f === 'all' || cats.indexOf(f) !== -1;
          it.classList.toggle('is-hidden', !show);
          if (show) visible++;
        });
        var label = document.querySelector('[data-filter-count]');
        if (label) label.textContent = String(visible);
      });
    });

    /* 10. 勾选清单与进度条 */
    document.querySelectorAll('[data-checklist]').forEach(function (box) {
      var scope = box.parentElement || document;
      var boxes = box.querySelectorAll('input[type="checkbox"]');
      function update() {
        var done = 0;
        boxes.forEach(function (b) { if (b.checked) done++; });
        var pct = boxes.length ? Math.round(done / boxes.length * 100) : 0;
        scope.querySelectorAll('[data-check-fill]').forEach(function (bar) { bar.style.width = pct + '%'; });
        scope.querySelectorAll('[data-check-text]').forEach(function (t) { t.textContent = done + ' / ' + boxes.length + '（' + pct + '%）'; });
      }
      boxes.forEach(function (b) { b.addEventListener('change', update); });
      update();
    });

    /* 11. 一键复制 + Toast */
    function toast(msg) {
      var t = document.querySelector('.toast');
      if (!t) {
        t = document.createElement('div');
        t.className = 'toast';
        t.setAttribute('role', 'status');
        document.body.appendChild(t);
      }
      t.textContent = msg;
      t.classList.add('is-show');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(function () { t.classList.remove('is-show'); }, 2400);
    }
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy');
        var sel = btn.getAttribute('data-copy-target');
        if (sel) {
          var src = document.querySelector(sel);
          if (src) text = src.innerText;
        }
        if (!text) return;
        function ok() { toast(btn.getAttribute('data-copy-success') || '已复制，可直接粘贴使用'); }
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(ok).catch(function () { fallbackCopy(text, ok); });
        } else fallbackCopy(text, ok);
      });
    });
    function fallbackCopy(text, ok) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); ok(); } catch (err) { toast('请手动选中复制'); }
      document.body.removeChild(ta);
    }

    /* 12. 详情页目录高亮 */
    var tocLinks = document.querySelectorAll('.toc-list a[href^="#"]');
    if (tocLinks.length && 'IntersectionObserver' in window) {
      var map = {};
      tocLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
      var tio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            tocLinks.forEach(function (a) { a.classList.remove('is-active'); });
            if (map[en.target.id]) map[en.target.id].classList.add('is-active');
          }
        });
      }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });
      Object.keys(map).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) tio.observe(el);
      });
    }

    /* 13. 打印支持（自动展开折叠内容） */
    var printStates = [];
    window.addEventListener('beforeprint', function () {
      var ds = document.querySelectorAll('details');
      printStates = [];
      ds.forEach(function (d) { printStates.push(d.open); d.open = true; });
    });
    window.addEventListener('afterprint', function () {
      var ds = document.querySelectorAll('details');
      ds.forEach(function (d, i) { if (typeof printStates[i] !== 'undefined') d.open = printStates[i]; });
    });
    document.querySelectorAll('[data-print]').forEach(function (btn) {
      btn.addEventListener('click', function () { window.print(); });
    });

    /* 13.5 移动端表格卡片化标签 */
    document.querySelectorAll('.table-wrap table').forEach(function (table) {
      var heads = Array.prototype.map.call(table.querySelectorAll('thead th'), function (th) { return th.textContent.trim(); });
      var rows = Array.prototype.slice.call(table.querySelectorAll('tbody tr'));
      if (!heads.length || !rows.length) return;
      var ok = rows.every(function (tr) {
        var cells = tr.querySelectorAll('td');
        if (cells.length !== heads.length) return false;
        for (var i = 0; i < cells.length; i++) {
          if (cells[i].hasAttribute('colspan') && cells[i].getAttribute('colspan') !== '1') return false;
        }
        return true;
      });
      if (!ok) return;
      rows.forEach(function (tr) {
        tr.querySelectorAll('td').forEach(function (td, i) { td.setAttribute('data-label', heads[i]); });
      });
      table.classList.add('is-mobile-cards');
    });

    /* 14. 首页导航当前区块高亮 */
    var spyLinks = document.querySelectorAll('.site-nav a[data-spy]');
    if (spyLinks.length && 'IntersectionObserver' in window) {
      var sMap = {};
      spyLinks.forEach(function (a) {
        var id = a.getAttribute('href');
        if (id.charAt(0) === '#') sMap[id.slice(1)] = a;
      });
      var sio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && sMap[en.target.id]) {
            spyLinks.forEach(function (a) { a.classList.remove('is-active'); });
            sMap[en.target.id].classList.add('is-active');
          }
        });
      }, { rootMargin: '-25% 0px -60% 0px' });
      Object.keys(sMap).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) sio.observe(el);
      });
    }
  });
})();
