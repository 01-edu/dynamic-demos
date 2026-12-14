{
  const root = document.documentElement;
  root.classList.add('js');
  const EN = /^en-/.test(location.pathname.split('/').pop() || '');
  const T = (f, e) => EN ? e : f;
  const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fr = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/«([^»]*)»/g, '<span class="fr">«$1»</span>');
  const store = {get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }};
  const dataEl = document.getElementById('data');
  const DATA = dataEl ? JSON.parse(dataEl.textContent) : null;
  const fade = (els, fill) => {
    els = els.filter(Boolean);
    if (calm || !els.length) { fill(); return; }
    const out = els.map(el => el.animate([{opacity: 1}, {opacity: 0, transform: 'translateY(4px)'}], {duration: 120, easing: 'ease-in', fill: 'forwards'}));
    Promise.all(out.map(a => a.finished)).then(() => {
      fill(); out.forEach(a => a.cancel());
      els.forEach(el => el.animate([{opacity: 0, transform: 'translateY(10px)'}, {opacity: 1, transform: 'none'}], {duration: 280, easing: 'cubic-bezier(.2,.7,.2,1)'}));
    });
  };

  // apparition en cascade
  document.querySelectorAll('main .card, .tile, .rail, .panel, .mpanel').forEach((el, i) => { el.classList.add('rise'); el.style.setProperty('--d', Math.min(i, 8) * 50 + 'ms'); });
  document.querySelectorAll('.daybar').forEach(b => [...b.children].forEach((c, i) => c.style.setProperty('--i', i)));

  // transition entre pages
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || calm || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
    const href = a.getAttribute('href');
    if (!/^[a-z0-9-]+\.html(#.*)?$/i.test(href)) return;
    const here = location.pathname.split('/').pop() || 'index.html';
    if (href.split('#')[0] === here) return;
    e.preventDefault(); document.body.classList.add('leaving');
    setTimeout(() => { location.href = href; }, 180);
  });
  window.addEventListener('pageshow', () => document.body.classList.remove('leaving'));
  const cur = document.querySelector('.top [aria-current]');
  if (cur && cur.parentElement) cur.parentElement.scrollLeft = Math.max(0, cur.offsetLeft - 60);

  // cases à cocher, gardées dans ce navigateur
  const bindChecks = scope => {
    const page = location.pathname.split('/').pop() || 'index';
    scope.querySelectorAll('input[type=checkbox]').forEach(box => {
      const k = 'g:' + page + ':' + (box.dataset.k || [...document.querySelectorAll('input[type=checkbox]')].indexOf(box));
      box.checked = store.get(k) === '1';
      box.addEventListener('change', () => store.set(k, box.checked ? '1' : '0'));
    });
  };

  // noms des rôles à Oujda
  const RN = EN ? [['B calls the owner. A tells the room what to do. The session lead is told at once', 'The team calls the owner and tells the room what to do. The whole 01Edu team is told at once'], ['B writes to the owner on the support channel.', 'The team writes to the owner on the support channel.'], ['B escalates now, to one owner. A keeps the room moving.', 'The team escalates now, to one owner, and keeps the room moving.'], ['B contacts that owner and nobody else.', 'One person of the team contacts that owner, nobody else.'], ['Animator A', 'The team'], ['Animator B', 'The team'], ['animator A', 'the team'], ['animator B', 'the team'], ['the project lead and the session lead', 'Oumaima'], ['Project lead and session lead', 'Oumaima'],
    ['the session lead', 'Oumaima'], ['The session lead', 'Oumaima'], ['Session lead', 'Oumaima'], ['session lead', 'Oumaima'],
    ['the project lead', 'Oumaima'], ['The project lead', 'Oumaima'], ['Project lead', 'Oumaima'], ['project lead', 'Oumaima'],
    ['the site IT contact', 'FBS'], ['Site IT contact', 'FBS'], ['site IT contact', 'FBS'], ['the IT contact', 'FBS'],
    ['the on-site contact', 'Mohamed or Jawad'], ['The on-site contact', 'Mohamed or Jawad'], ['On-site contact', 'Mohamed or Jawad'], ['on-site contact', 'Mohamed or Jawad']] :[["B appelle le responsable. A dit à la salle quoi faire. Le responsable de session est prévenu tout de suite", "L'équipe appelle le responsable de l'incident et dit à la salle quoi faire. Toute l'équipe 01Edu est prévenue tout de suite"], ["B écrit au responsable sur le canal de support.", "L'équipe écrit au responsable de l'incident sur le canal de support."], ["B escalade maintenant, à un seul responsable. A fait avancer la salle.", "L'équipe escalade maintenant, à un seul responsable, et fait avancer la salle."], ["B contacte ce responsable et personne d'autre.", "Une seule personne de l'équipe contacte ce responsable, personne d'autre."], ["à l'animateur B", "à l'équipe"], ["l'animateur A", "l'équipe"], ["l'animateur B", "l'équipe"], ["L'animateur A", "L'équipe"], ["L'animateur B", "L'équipe"], ['Animateur A', 'Équipe'], ['Animateur B', 'Équipe'], ['au chef de projet et au responsable de session', 'à Oumaima'], ['Chef de projet et responsable de session', 'Oumaima'],
    ['au responsable de session', 'à Oumaima'], ['du responsable de session', 'd’Oumaima'], ['le responsable de session', 'Oumaima'], ['Le responsable de session', 'Oumaima'],
    ['Responsable de session', 'Oumaima'], ['responsable de session', 'Oumaima'],
    ['au chef de projet', 'à Oumaima'], ['le chef de projet', 'Oumaima'], ['Le chef de projet', 'Oumaima'], ['Chef de projet', 'Oumaima'], ['chef de projet', 'Oumaima'],
    ['le contact informatique du site', 'FBS'], ['Contact informatique du site', 'FBS'], ['contact informatique du site', 'FBS'], ['le contact informatique', 'FBS'], ['Contact informatique', 'FBS'], ['contact informatique', 'FBS'],
    ['au contact sur place', 'à Mohamed ou Jawad'], ['le contact sur place', 'Mohamed ou Jawad'], ['Le contact sur place', 'Mohamed ou Jawad'], ['Contact sur place', 'Mohamed ou Jawad'], ['contact sur place', 'Mohamed ou Jawad']];
  const orig = new WeakMap();
  const rename = scope => {
    const w = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      if (n.parentElement && n.parentElement.closest('.site, script, .role h5')) continue;
      if (!orig.has(n)) orig.set(n, n.nodeValue);
      let v = orig.get(n);
      if (site === 'oujda') RN.forEach(([a, b]) => { v = v.split(a).join(b); });
      if (n.nodeValue !== v) n.nodeValue = v;
    }
  };
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(x => { if (x.nodeType === 1) rename(x); }))).observe(document.body, {childList: true, subtree: true});

  // langue
  document.querySelectorAll('.lang a').forEach(a => a.addEventListener('click', () => store.set('g:lang', a.dataset.lang)));
  if (!EN && (location.pathname.split('/').pop() || 'index.html') === 'index.html' && store.get('g:lang') === 'en' && !location.hash) { location.replace('en-home.html'); }

  // site : Oujda ou CERAN
  let site = store.get('g:site') || 'oujda';
  const listeners = [];
  const applySite = () => {
    document.querySelectorAll('.site button').forEach(b => b.classList.toggle('on', b.dataset.site === site));
    document.querySelectorAll('time[data-t]').forEach(t => { const v = site === 'ceran' ? t.dataset.tc : t.dataset.t; t.textContent = v || ''; });
    document.querySelectorAll('[data-site]').forEach(el => { if (el.tagName !== 'BUTTON') el.hidden = el.dataset.site !== site; });
    listeners.forEach(f => f());
    rename(document.body);
  };
  document.querySelectorAll('.site button').forEach(b => b.addEventListener('click', () => { site = b.dataset.site; store.set('g:site', site); applySite(); }));

  // flèche du parcours
  const arrow = document.getElementById('arrow');
  if (arrow && DATA && DATA.ms) {
    const nodes = document.getElementById('nodes'), panel = document.getElementById('mpanel'), q0 = document.getElementById('q0');
    const PH = {avant: 'var(--violet)', pendant: 'var(--green)', apres: 'var(--mute)'};
    const jOf = m => m.jo !== undefined ? (site === 'ceran' ? m.jc : m.jo) : m.j;
    const minJ = () => Math.min(...DATA.ms.map(m => jOf(m)));
    const pos = j => { const lo = minJ(); return j < 0 ? 4 + (j - lo) / (-1 - lo) * 50 : j <= 2 ? 62 + (j - 1) * 6 : 76 + (j - 3) / 13 * 21; };
        const lab = m => m.jl || T('J', 'D') + jOf(m);
    let sel = 'env';
    nodes.innerHTML = DATA.ms.map((m, i) => '<button type="button" class="node ' + (m.ph === 'pendant' ? 'ph-p' : m.ph === 'apres' ? 'ph-a' : '') + (m.id === 'mail' ? ' mail' : '') + '" style="--i:' + i + '" data-id="' + m.id + '"><span class="j"></span><span class="dot"></span><span class="t">' + esc(m.t) + '</span></button>').join('');
    const show = (id, anim) => {
      sel = id; const m = DATA.ms.find(x => x.id === id);
      nodes.querySelectorAll('.node').forEach(n => n.classList.toggle('on', n.dataset.id === id));
      const fill = () => {
        panel.style.setProperty('--mc', m.id === 'mail' ? 'var(--warm)' : PH[m.ph]);
        let h = '<div class="mh"><b>' + lab(m) + '</b><h3>' + esc(m.t) + '</h3><div class="whos">' + m.who.map(w => '<span class="whochip w-' + w + '">' + esc(DATA.who[w]) + '</span>').join('') + '</div></div>';
        if (m.id === 'env') h += '<p class="small2">' + (site === 'ceran' ? T('CERAN : à J-10. Tout est prêt avant les mails de J-7.', 'CERAN: at D-10. Everything is ready before the D-7 mails.') : T('Oujda : à J-7. Tout est prêt avant les mails de J-4.', 'Oujda: at D-7. Everything is ready before the D-4 mails.')) + '</p>';
        if (m.id === 'load') h += '<p class="small2">' + (site === 'ceran' ? T('CERAN : à J-8, avant le mail.', 'CERAN: at D-8, before the mail.') : T('Oujda : à J-4, le lendemain du mail. La quête 0 n\'a pas besoin des fichiers.', 'Oujda: at D-4, the day after the mail. Quest 0 does not need the files.')) + '</p>';
        if (m.id === 'mail') h += '<p class="small2">' + (site === 'ceran' ? T('CERAN : envoyés à J-7 depuis copilotpiscine@01edu.ai.', 'CERAN: sent at D-7 from copilotpiscine@01edu.ai.') : T('Oujda : envoyés à J-4 depuis copilotpiscine@01edu.ai.', 'Oujda: sent at D-4 from copilotpiscine@01edu.ai.')) + T(' Les comptes doivent exister avant l\'envoi.', ' The accounts must exist before sending.') + '</p>';
        h += '<ul class="tasks">' + m.tasks.map((t, i) => '<li class="w-' + t[0] + '"><label><input type="checkbox" data-k="' + m.id + '-' + i + '"><span><small>' + esc(DATA.who[t[0]]) + '</small>' + fr(t[1]) + '</span></label></li>').join('') + '</ul>';
        if (m.link) h += '<a class="golink" href="' + m.link + '">' + (m.ll ? esc(m.ll) : T('Ouvrir la page du ', 'Open the page of ') + esc(m.t.toLowerCase())) + ' →</a>';
        panel.innerHTML = h; bindChecks(panel);
      };
      anim ? fade([panel], fill) : fill();
    };
    const place = () => {
      const seen = {};
      DATA.ms.forEach(m => { const n = nodes.querySelector('[data-id="' + m.id + '"]'); const j = jOf(m); const off = (seen[j] || 0) * 4.5; seen[j] = (seen[j] || 0) + 1; n.style.left = (pos(j) + off) + '%'; n.querySelector('.j').textContent = seen[j] > 1 ? '' : lab(m); });
      const mj = jOf(DATA.ms.find(x => x.id === 'mail'));
      q0.style.left = pos(mj) + '%'; q0.style.width = (pos(-1) - pos(mj)) + '%';
      if (sel === 'mail' || sel === 'env' || sel === 'load') show(sel, true);
    };
    nodes.addEventListener('click', e => { const n = e.target.closest('.node'); if (n) show(n.dataset.id, true); });
    listeners.push(place); place(); show(sel, false);
  }

  // règles d'annonces de temps
  document.querySelectorAll('.ruler').forEach(r => {
    const bub = r.querySelector('.bubble.big');
    r.querySelectorAll('.tick').forEach(t => t.addEventListener('click', () => {
      r.querySelectorAll('.tick').forEach(x => x.classList.toggle('on', x === t));
      const x = t.offsetLeft + 16; bub.style.setProperty('--bx', Math.max(8, Math.min(x, r.clientWidth - 30)) + 'px');
      fade([bub], () => { bub.innerHTML = fr(t.dataset.say); });
    }));
    const f = r.querySelector('.tick.on'); if (f) bub.style.setProperty('--bx', (f.offsetLeft + 16) + 'px');
  });

  // bandes d'étapes
  document.querySelectorAll('.strip').forEach(s => {
    s.querySelectorAll('.seg').forEach(b => b.addEventListener('click', () => {
      s.querySelectorAll('.seg').forEach(x => x.classList.toggle('on', x === b));
      const old = s.querySelector('.sdet.on'), nw = s.querySelector('.sdet[data-k="' + b.dataset.k + '"]');
      if (old === nw) return;
      old.classList.remove('on'); nw.classList.add('on');
      if (!calm) nw.animate([{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'none'}], {duration: 260, easing: 'ease-out'});
    }));
  });

  // journées
  document.querySelectorAll('.dayview').forEach(v => {
    const items = DATA;
    const brief = v.querySelector('.brief'), panel = v.querySelector('.panel');
    const lis = [...v.querySelectorAll('.pick li')], cards = [...v.querySelectorAll('.card.mom')];
    const notes = v.querySelector('.notes');
    const KL = EN ? {p: 'Whole room', q: 'Quest', r: 'Audit, quiz or test', b: 'Break, setup'} : {p: 'Toute la salle', q: 'Quête', r: 'Audit, quiz ou test', b: 'Pause, installation'};
    const KC = {p: 'var(--violet)', q: 'var(--green)', r: 'var(--green)', b: 'var(--edge)'};
    let idx = -1, first = true;
    const render = (i, user) => {
      idx = i; const it = items[i];
      lis.forEach((l, j) => l.classList.toggle('on', j === i));
      if (notes) notes.classList.remove('on');
      const fill = () => {
        brief.style.setProperty('--b', KC[it.k]);
        const t = site === 'ceran' ? it.tc : it.t;
        let h = '<p class="chip">' + KL[it.k] + '</p><h3>' + esc(it.m) + '</h3><p class="when">' + esc(t) + (it.d ? ' · ' + esc(it.len) : '') + '</p>';
        if (it.a || it.b) h += '<div class="ab">' + (it.a ? '<div><b>' + (site === 'oujda' ? T('Voix', 'Voice') : 'A') + '</b>' + fr(it.a) + '</div>' : '') + (it.b ? '<div><b>' + (site === 'oujda' ? T('Bureau', 'Desk') : 'B') + '</b>' + fr(it.b) + '</div>' : '') + '</div>';
        brief.innerHTML = h;
        cards.forEach(c => c.classList.toggle('on', c.id === it.sec));
      };
      const shown = cards.find(c => c.classList.contains('on')), next = cards.find(c => c.id === it.sec);
      if (first) { fill(); first = false; } else fade([brief, shown !== next ? (shown || next) : null], fill);
      if (user && it.sec) { try { history.replaceState(null, '', '#' + it.sec); } catch (e) {} }
      if (user && window.innerWidth < 860) panel.scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: 'start'});
    };
    lis.forEach((l, i) => l.querySelector('button').addEventListener('click', () => render(i, true)));
    if (notes) notes.addEventListener('click', () => {
      lis.forEach(l => l.classList.remove('on')); notes.classList.add('on');
      fade([brief, cards.find(c => c.classList.contains('on'))], () => { brief.innerHTML = ''; cards.forEach(c => c.classList.toggle('on', c.id === notes.dataset.sec)); });
    });
    listeners.push(() => { if (idx >= 0 && items[idx].site && items[idx].site !== site) render(items.findIndex(x => x.sec), false); else if (idx >= 0) { first = true; render(idx, false); } });
    const hash = decodeURIComponent(location.hash.slice(1));
    let start = items.findIndex(it => hash && it.sec === hash);
    if (start < 0 && notes && hash === notes.dataset.sec) { first = false; notes.classList.add('on'); cards.forEach(c => c.classList.toggle('on', c.id === hash)); }
    else { if (start < 0) start = items.findIndex(it => it.sec); render(start, false); }
  });

  // recherche et filtres
  const filt = (inp, sel, chips) => {
    let cat = '';
    const run = () => {
      const q = (inp ? inp.value : '').trim().toLowerCase(); let n = 0;
      document.querySelectorAll(sel).forEach(el => { const ok = (!q || el.dataset.q.includes(q)) && (!cat || el.dataset.cat === cat); el.hidden = !ok; if (ok) n++; });
      const em = document.querySelector('.empty'); if (em) em.hidden = n > 0;
    };
    if (inp) inp.addEventListener('input', run);
    if (chips) chips.forEach(c => c.addEventListener('click', () => { cat = c.dataset.c; chips.forEach(x => x.classList.toggle('on', x === c)); run(); }));
  };
  filt(document.getElementById('q'), '.inc', [...document.querySelectorAll('.cchips button')]);
  const q2 = document.getElementById('q2');
  if (q2) filt(q2, '.gw, .bt', null);

  bindChecks(document);
  applySite();
}
{
  // exemple vivant du minuteur projeté
  const mini = document.querySelector('.screenv .mini');
  if (mini) {
    const b = mini.querySelector('b'), u = mini.querySelector('u'), sm = mini.querySelector('small');
    const steps = ['Étape 2 : A est au clavier.', 'Étape 3 : B est au clavier.', 'Étape 4 : A est au clavier.'];
    let left = 42 * 60 + 17, n = 1;
    u.style.animation = 'none';
    setInterval(() => {
      left = left > 0 ? left - 1 : 90 * 60;
      b.textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
      u.style.width = (left / 5400 * 100).toFixed(2) + '%';
      if (left % 8 === 0) { n = (n + 1) % steps.length; sm.textContent = steps[n]; if (sm.animate) sm.animate([{opacity: 0}, {opacity: 1}], {duration: 400}); }
    }, 1000);
  }
}

// ---------- solutions ----------
{
  const tabs = [...document.querySelectorAll('.qtabs button')], panels = [...document.querySelectorAll('.qpanel')];
  if (tabs.length) {
    const show = (q, scroll) => {
      if (!panels.some(p => p.dataset.q === q)) q = 'cadrer-et-organiser';
      tabs.forEach(b => { const on = b.dataset.q === q; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
      panels.forEach(p => { p.hidden = p.dataset.q !== q; });
      try { localStorage.setItem('g:sol', q); } catch (e) {}
      if (scroll) document.querySelector('.qtabs').scrollIntoView({block: 'start'});
    };
    let first = (location.hash || '').slice(1), stepId = '';
    if (first && !panels.some(p => p.dataset.q === first)) { const el = document.getElementById(first); if (el) { stepId = first; first = el.closest('.qpanel').dataset.q; } }
    if (!first) { try { first = localStorage.getItem('g:sol') || ''; } catch (e) {} }
    show(first, false);
    if (stepId) { const el = document.getElementById(stepId); el.open = true; setTimeout(() => el.scrollIntoView({block: 'start'}), 50); }
    tabs.forEach(b => b.addEventListener('click', () => { show(b.dataset.q, true); history.replaceState(null, '', '#' + b.dataset.q); }));
    document.querySelectorAll('.tog').forEach(t => t.addEventListener('click', () => {
      const ds = [...t.closest('.qpanel').querySelectorAll('details.step')], open = !ds.every(d => d.open);
      ds.forEach(d => { d.open = open; }); t.textContent = open ? t.dataset.c : t.dataset.o;
    }));
    document.querySelectorAll('.cpy').forEach(b => b.addEventListener('click', e => {
      e.preventDefault();
      const bq = b.parentElement.cloneNode(true); bq.querySelector('.cpy').remove();
      const txt = bq.innerText.trim(), lab = b.textContent;
      const ok = () => { b.textContent = /^en-/.test(location.pathname.split('/').pop() || '') ? 'Copied' : 'Copié'; b.classList.add('done'); setTimeout(() => { b.textContent = lab; b.classList.remove('done'); }, 1400); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(ok, ok); else ok();
    }));
    const lb = document.getElementById('lbox'), li = lb.querySelector('img'), lp = lb.querySelector('p');
    const close = () => { lb.hidden = true; li.removeAttribute('src'); };
    document.querySelectorAll('.zoom').forEach(z => z.addEventListener('click', () => {
      li.src = z.dataset.src; li.alt = z.querySelector('img').alt; lp.textContent = li.alt; lb.hidden = false; lb.querySelector('.lx').focus();
    }));
    lb.addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) close(); });
  }
}

// ---------- admin checklist ----------
{
  const boxes = [...document.querySelectorAll('.ai input[data-k]')];
  if (boxes.length) {
    const st = {get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { v ? localStorage.setItem(k, '1') : localStorage.removeItem(k); } catch (e) {} }};
    const site = () => st.get('g:site') || 'oujda';
    const count = () => {
      let all = 0;
      document.querySelectorAll('.aph').forEach(p => {
        const bs = [...p.querySelectorAll('input[data-k]')], n = bs.filter(b => b.checked).length; all += n;
        p.querySelector('.acount b').textContent = n; p.querySelector('.abar i').style.width = (n / bs.length * 100) + '%';
        p.classList.toggle('full', n === bs.length);
      });
      document.getElementById('aall').textContent = all;
      document.querySelector('.aall .abar i').style.width = (all / boxes.length * 100) + '%';
    };
    const load = () => { const s = site(); boxes.forEach(b => { b.checked = !!st.get('adm:' + s + ':' + b.dataset.k); b.closest('.ai').classList.toggle('on', b.checked); }); count(); };
    boxes.forEach(b => b.addEventListener('change', () => { st.set('adm:' + site() + ':' + b.dataset.k, b.checked); b.closest('.ai').classList.toggle('on', b.checked); count(); }));
    document.getElementById('areset').addEventListener('click', () => { const s = site(); boxes.forEach(b => st.set('adm:' + s + ':' + b.dataset.k, false)); load(); });
    document.querySelectorAll('.site button').forEach(b => b.addEventListener('click', () => setTimeout(load, 0)));
    load();
  }
}

// ---------- mails page: copy a mail's text ----------
document.querySelectorAll('button[data-copy]').forEach(btn => {
  const body = document.getElementById(btn.dataset.copy); if (!body) return;
  const text = () => {
    const out = [];
    [...body.children].forEach(el => {
      const t = el.tagName;
      if (t === 'UL') out.push([...el.children].map(li => '- ' + li.innerText.trim()).join('\n'), '');
      else if (t === 'OL') out.push([...el.children].map((li, i) => (i + 1) + '. ' + li.innerText.trim()).join('\n'), '');
      else if (t === 'H4') out.push(el.innerText.trim().toUpperCase());
      else out.push(el.innerText.trim(), '');
    });
    return out.join('\n').trim();
  };
  const label = btn.textContent;
  const say = s => { btn.textContent = s; setTimeout(() => { btn.textContent = label; }, 2200); };
  btn.addEventListener('click', async () => {
    const s = text();
    try { await navigator.clipboard.writeText(s); say(btn.dataset.ok); }
    catch (e) {
      try {
        const ta = document.createElement('textarea'); ta.value = s; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove();
        say(ok ? btn.dataset.ok : btn.dataset.ko);
      } catch (e2) { say(btn.dataset.ko); }
    }
  });
});
