// Material 3 Expressive structure layer for Snake 3D.
// Adds the expressive hero shape, search bar clear action, filter chips,
// button group and split PLAY button without changing game logic.
// Icons are hand drawn in code. No AI graphics, no emoji icons.
(function () {
  var card = document.querySelector('#overlay .card');
  if (!card) return;

  var h1 = card.querySelector('h1');
  if (h1 && !card.querySelector('.m3e-hero')) {
    var hero = document.createElement('div');
    hero.className = 'm3e-hero';
    hero.innerHTML =
      '<div class="m3e-shape" aria-hidden="true">' +
      '<svg viewBox="0 0 64 64" role="img">' +
      '<path d="M14 42 Q10 24 28 18 Q34 8 46 14 Q58 20 52 32 Q58 44 46 50 Q34 58 24 50 Q14 52 14 42Z" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="44" cy="24" r="3.5" fill="currentColor"/>' +
      '<path d="M20 44 Q30 38 38 44" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M50 18 L58 12 M52 24 L60 24" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>' +
      '</svg></div><div class="m3e-hero-text"></div>';
    card.insertBefore(hero, h1);
    var text = hero.querySelector('.m3e-hero-text');
    h1.textContent = 'Snake 3D';
    text.appendChild(h1);
    var sub = document.createElement('div');
    sub.className = 'm3e-subtitle';
    sub.textContent = 'Antler & Paw Labs';
    text.appendChild(sub);
  }

  var search = document.getElementById('modesearch');
  if (search && !search.parentElement.classList.contains('m3e-search')) {
    search.placeholder = 'Search handcrafted modes';
    search.setAttribute('aria-label', 'Search handcrafted modes');
    var wrap = document.createElement('div');
    wrap.className = 'm3e-search';
    search.parentElement.insertBefore(wrap, search);
    wrap.appendChild(search);
    var clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'm3e-clear';
    clear.textContent = '×';
    clear.setAttribute('aria-label', 'Clear search');
    clear.addEventListener('click', function () {
      search.value = '';
      search.dispatchEvent(new Event('input', { bubbles: true }));
      search.focus();
    });
    wrap.appendChild(clear);

    var filter = document.getElementById('browsefilter');
    if (filter) {
      var chips = document.createElement('div');
      chips.className = 'm3e-chips';
      chips.setAttribute('role', 'group');
      chips.setAttribute('aria-label', 'Browse filter chips');
      Array.prototype.forEach.call(filter.options, function (opt) {
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'm3e-chip';
        chip.dataset.value = opt.value;
        chip.textContent = opt.textContent.replace(/^[^\w]+/, '').trim();
        chip.setAttribute('aria-pressed', filter.value === opt.value ? 'true' : 'false');
        chip.addEventListener('click', function () {
          filter.value = opt.value;
          filter.dispatchEvent(new Event('change', { bubbles: true }));
          syncChips();
        });
        chips.appendChild(chip);
      });
      wrap.insertAdjacentElement('afterend', chips);
      function syncChips() {
        chips.querySelectorAll('.m3e-chip').forEach(function (chip) {
          chip.setAttribute('aria-pressed', filter.value === chip.dataset.value ? 'true' : 'false');
        });
      }
      filter.addEventListener('change', syncChips);
    }
  }

  var inf = document.getElementById('infinfo');
  var random = document.getElementById('infbtn');
  var motd = document.getElementById('motdbtn');
  if (inf && random && motd && !inf.querySelector('.m3e-group')) {
    var group = document.createElement('div');
    group.className = 'm3e-group';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Mode shortcuts button group');
    inf.appendChild(group);
    random.textContent = 'Random mode';
    motd.textContent = 'Mode of the Day';
    group.appendChild(random);
    group.appendChild(motd);
  }

  var start = document.getElementById('start');
  if (start && !start.parentElement.classList.contains('m3e-split')) {
    var split = document.createElement('div');
    split.className = 'm3e-split';
    start.parentElement.insertBefore(split, start);
    split.appendChild(start);
    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'm3e-split-toggle';
    toggle.textContent = '⌄';
    toggle.setAttribute('aria-label', 'More play options');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (!open && random) random.focus();
      if (!open && inf) inf.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    split.appendChild(toggle);
  }

  // Section headings give the long menu sheet an emphasis hierarchy:
  // hero, search, stats, PLAY, modes, then quieter grouped sections.
  function sectionHeading(before, text) {
    if (!before || before.previousElementSibling &&
        before.previousElementSibling.classList.contains('m3e-section')) return;
    var h = document.createElement('h2');
    h.className = 'm3e-section';
    h.textContent = text;
    before.parentElement.insertBefore(h, before);
  }
  sectionHeading(card.querySelector('.metarow'), 'More ways to play');
  sectionHeading(card.querySelector('.settings'), 'Settings');

  // Settings: native selects are fake M3E as the only choice UI, so each
  // select gets a segmented chip group in front of it. The select stays
  // in the DOM (game logic and saved settings keep working untouched),
  // chips write through it and fire the same change event.
  var segGroups = [];
  function buildSeg(select) {
    var label = select.closest('label');
    if (!label) return;
    var seg = label.querySelector('.m3e-seg');
    var signature = Array.prototype.map.call(select.options, function (o) {
      return o.value;
    }).join('|');
    if (!seg) {
      seg = document.createElement('div');
      seg.className = 'm3e-seg';
      seg.setAttribute('role', 'radiogroup');
      label.appendChild(seg);
      select.classList.add('m3e-native-hidden');
      select.setAttribute('aria-hidden', 'true');
      select.tabIndex = -1;
      segGroups.push({ select: select, seg: seg, signature: '' });
    }
    var entry = segGroups.filter(function (g) { return g.select === select; })[0];
    if (entry.signature === signature && seg.children.length) return;
    entry.signature = signature;
    seg.setAttribute('aria-label',
      (label.childNodes[0] && label.childNodes[0].textContent || select.id).trim());
    seg.innerHTML = '';
    Array.prototype.forEach.call(select.options, function (opt) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'm3e-seg-chip';
      chip.dataset.value = opt.value;
      chip.setAttribute('role', 'radio');
      chip.textContent = opt.textContent.replace(/^[^\w]+/, '').trim() || opt.value;
      chip.addEventListener('click', function () {
        if (select.value !== opt.value) {
          select.value = opt.value;
          select.dispatchEvent(new Event('change', { bubbles: true }));
        }
        syncSegs();
      });
      seg.appendChild(chip);
    });
  }
  function syncSegs() {
    segGroups.forEach(function (g) {
      g.seg.querySelectorAll('.m3e-seg-chip').forEach(function (chip) {
        var on = chip.dataset.value === g.select.value;
        if (chip.getAttribute('aria-checked') !== String(on)) {
          chip.setAttribute('aria-checked', String(on));
          chip.setAttribute('aria-pressed', String(on));
        }
      });
    });
    // Toggle settings show state by shape and color, not text alone.
    ['ghostbtn', 'hapticsbtn'].forEach(function (id) {
      var b = document.getElementById(id);
      if (!b) return;
      var on = /(: on|włącz|\+)$/.test(b.textContent.trim());
      if (b.getAttribute('aria-pressed') !== String(on)) {
        b.setAttribute('aria-pressed', String(on));
      }
      b.classList.add('m3e-toggle');
    });
    var dpad = document.getElementById('dpadbtn');
    if (dpad) dpad.classList.add('m3e-toggle');
  }
  document.querySelectorAll('.settings select').forEach(buildSeg);
  syncSegs();
  // Skin and theme options are filled by the game module after this
  // script runs, and syncSettingsUI sets values without events, so a
  // light poll keeps chips honest without touching game logic.
  setInterval(function () {
    document.querySelectorAll('.settings select').forEach(buildSeg);
    syncSegs();
  }, 700);

  // Morphing loading indicator: cookie shape springs while the 3D
  // engine boots, then leaves. Reduced motion is honored in CSS.
  if (!window.__gameBooted && !document.getElementById('m3e-loading')) {
    var loading = document.createElement('div');
    loading.id = 'm3e-loading';
    loading.setAttribute('role', 'status');
    loading.innerHTML = '<div class="m3e-loading-shape" aria-hidden="true"></div>' +
      '<div class="m3e-loading-text">Loading Snake 3D</div>';
    document.body.appendChild(loading);
    var loadingTimer = setInterval(function () {
      if (window.__gameBooted || document.getElementById('booterror')) {
        clearInterval(loadingTimer);
        loading.classList.add('done');
        setTimeout(function () { loading.remove(); }, 350);
      }
    }, 150);
    setTimeout(function () { clearInterval(loadingTimer); loading.remove(); }, 13000);
  }

  // Strip leading emoji used as icons from static controls. Mode names
  // generated later keep their text, selection is shown by shape and check.
  document.querySelectorAll('#controls button, #pause button, .metarow button, #modepager button')
    .forEach(function (button) {
      button.textContent = button.textContent.replace(/^[^\w▶↻◀]+/, '').trim();
    });
  function stripModeIcons(root) {
    root.querySelectorAll('.modes button, #pause button, #controls button, ' +
      '#beatmapbox button, .settings button').forEach(function (button) {
      if (button.classList.contains('m3e-seg-chip')) return;
      var clean = button.textContent.replace(/^[^\w]+/, '').trim();
      if (clean && clean !== button.textContent) button.textContent = clean;
    });
    root.querySelectorAll('.settings label, #beatmapbox summary').forEach(function (el) {
      var node = el.childNodes[0];
      if (node && node.nodeType === 3) {
        var clean = node.textContent.replace(/^[^\w]+/, '');
        if (clean && clean !== node.textContent) node.textContent = clean;
      }
    });
  }
  stripModeIcons(document);
  new MutationObserver(function () { stripModeIcons(document); })
    .observe(document.body, { childList: true, subtree: true, characterData: true });

  var pauseTitle = document.querySelector('#pause h1');
  if (pauseTitle) pauseTitle.textContent = 'Paused';
})();
