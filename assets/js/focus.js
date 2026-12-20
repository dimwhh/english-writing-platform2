/* ==========================================================================
   focus.js — "Sana Özel Ders": a personal lesson built from the user's own
   most frequent mistakes. Everything is rule-based and offline:
     • the rule explanation (grammar engine)
     • the user's own sentences, with the mistake marked and corrected
     • correct use in context, taken from the built-in sample essays
     • related lesson examples (with Turkish translations) and wrong/right pairs
     • practice: rewrite your own sentence (checked by the grammar engine) + mini test
   No AI, no API, no network.
   ========================================================================== */
(function () {
  'use strict';
  const S = EWP.store, L = EWP.learn, U = EWP.ui, D = EWP.data, G = EWP.grammar;
  const esc = U.esc, icon = U.icon;

  /* rule / category → Writing Guide lesson */
  const RULE_LESSON = {
    'sing-have-pp': 'g-present-perfect', 'perfect-past': 'g-present-perfect', 'pp-finished-time': 'g-present-perfect', 'since-present': 'g-present-perfect',
    'since-duration': 'g-present-perfect', 'have-years': 'g-present-perfect', 'past-time-present': 'g-past-simple', 'aux-past': 'g-past-simple',
    'be-base': 'g-present-continuous', 'if-will': 'g-conditionals', 'modal-to': 'g-modals', 'modal-inflected': 'g-modals', 'can-able': 'g-modals',
    'gerund-after': 'g-gerund-infinitive', 'infinitive-after': 'g-gerund-infinitive', 'look-forward': 'g-gerund-infinitive', 'want-that': 'g-gerund-infinitive',
    'more-short-adj': 'g-comparatives', 'double-comparative': 'g-comparatives', 'more-good': 'g-comparatives',
    'a-an-vowel': 'g-articles', 'an-consonant': 'g-articles', 'the-both': 'g-articles',
    'go-to-place': 'g-prepositions', 'go-to-home': 'g-prepositions', 'depend-of': 'g-prepositions', 'married-with': 'g-prepositions', 'discuss-about': 'g-prepositions',
    'interested-in': 'g-prepositions', 'responsible-for': 'g-prepositions', 'enter-to': 'g-prepositions', 'listen-to': 'g-prepositions', 'despite-of': 'g-prepositions',
    'people-who-has': 'g-relative', 'subject-repeat': 'a-coherence'
  };
  const CAT_LESSON = {
    agreement: 'g-present-simple', verb: 'g-present-simple', tense: 'g-past-simple', article: 'g-articles', countable: 'g-articles',
    preposition: 'g-prepositions', gerund: 'g-gerund-infinitive', modal: 'g-modals', comparative: 'g-comparatives',
    collocation: 'a-formal', expression: 'a-formal', register: 'a-formal', sentence: 'a-coherence', wordorder: 'a-coherence'
  };
  /* patterns that find CORRECT use of a structure in the built-in sample essays */
  const GOOD = {
    agreement: /\b(it|this|technology|everyone|he|she|the internet|society)\s+(has|does|is|makes|helps|allows|gives|provides|means|seems|becomes|needs|changes|costs)\b/i,
    perfect: /\b(have|has)\s+(been|become|changed|made|seen|grown|increased|improved|shown|reduced|led|given|lived|worked)\b/i,
    past: /\b(yesterday|last (week|month|year)|ago|in (19|20)\d\d)\b/i,
    continuous: /\b(am|is|are)\s+[a-z]+ing\b/i,
    article: /\ban\s+[aeiou][a-z]+/i,
    preposition: /\b(go|goes|went|depend|depends|interested|responsible|listen|married|arrive|arrived)\s+(to|on|in|for|at)\b/i,
    gerund: /\b(enjoy|avoid|suggest|consider|recommend|keep|stop|finish|spend time)\s+[a-z]+ing\b|\b(want|decide|plan|hope|need|expect|allow)\s+(?:[a-z]+\s+)?to\s+[a-z]+\b/i,
    modal: /\b(can|should|must|could|might|may|will)\s+(not\s+)?[a-z]+\b/i,
    comparative: /\b[a-z]+er than\b|\bmore [a-z]{5,} than\b|\bthe (most|best|biggest|easiest|largest)\b/i,
    conditional: /\bif\b[^.]{3,60}\b(will|would|can)\b/i,
    relative: /\b(who|which|that)\s+(has|have|is|are|was|were|helps|help|makes)\b/i,
    there: /\bthere (are|were) (many|several|some|a lot of|lots of)\b/i,
    countable: /\b(much|little) (time|money|information|advice|evidence|research|pollution|traffic)\b|\b(many|few) [a-z]+s\b/i,
    cohesion: /^(However|Moreover|Furthermore|In addition|Therefore|As a result|For example|For instance|On the other hand|In conclusion)\b/
  };
  const RULE_GOOD = {
    'third-base': 'agreement', 'third-have': 'agreement', 'third-dont': 'agreement', 'people-is': 'agreement', 'everyone-are': 'agreement', 'plural-subject-verb-s': 'agreement', 'news-is': 'agreement',
    'sing-have-pp': 'perfect', 'perfect-past': 'perfect', 'since-present': 'perfect', 'since-duration': 'perfect', 'have-years': 'perfect',
    'pp-finished-time': 'past', 'past-time-present': 'past', 'aux-past': 'past', 'be-base': 'continuous',
    'a-an-vowel': 'article', 'an-consonant': 'article', 'the-both': 'article',
    'gerund-after': 'gerund', 'infinitive-after': 'gerund', 'look-forward': 'gerund', 'want-that': 'gerund',
    'modal-to': 'modal', 'modal-inflected': 'modal', 'can-able': 'modal',
    'more-short-adj': 'comparative', 'double-comparative': 'comparative', 'more-good': 'comparative',
    'if-will': 'conditional', 'people-who-has': 'relative', 'there-is-plural': 'there', 'there-is-some-plural': 'there',
    'uncountable-plural': 'countable', 'much-plural': 'countable', 'comma-intro': 'cohesion'
  };
  const CAT_GOOD = { agreement: 'agreement', tense: 'perfect', article: 'article', preposition: 'preposition', gerund: 'gerund', modal: 'modal', comparative: 'comparative', countable: 'countable', verb: 'agreement' };

  /* common Turkish-learner topics used when there is not enough personal data yet */
  const STARTER = ['third-base', 'perfect-past', 'a-an-vowel', 'gerund-after', 'go-to-place', 'be-base'];

  /* ───────────── data ───────────── */
  function topics() {
    const st = L.errorStats();
    const resolved = (S.get('errors').resolved) || {};
    return st.rules.filter(r => G.info(r.ruleId))
      .map(r => Object.assign({}, r, { info: G.info(r.ruleId), resolvedAt: resolved[r.ruleId] || null, weight: r.count + r.docs * 2 + (r.sev === 'error' ? 1 : 0) }))
      .filter(r => !r.resolvedAt || r.lastAt.slice(0, 10) > r.resolvedAt)
      .sort((a, b) => b.weight - a.weight);
  }
  function lessonFor(ruleId, cat) {
    const id = RULE_LESSON[ruleId] || CAT_LESSON[cat];
    return id ? D.lessons.find(l => l.id === id) || null : null;
  }
  function splitSentences(text) {
    return String(text || '').replace(/\n+/g, ' ').match(/[^.!?]+[.!?]+/g) || [];
  }
  /* correct use in context from the built-in samples (user's level first, then higher) */
  function contextExamples(ruleId, cat, n) {
    const key = RULE_GOOD[ruleId] || CAT_GOOD[cat];
    const re = key && GOOD[key];
    if (!re) return [];
    const lvl = S.get('settings').level || 'B1';
    const order = lvl === 'C1' ? ['C1', 'B2'] : lvl === 'B2' ? ['B2', 'C1', 'B1'] : ['B1', 'B2'];
    const out = [], seenTopic = {};
    const pool = [];
    order.forEach(l => D.topics.forEach(t => { if (t.samples && t.samples[l]) pool.push([t, l]); }));
    // deterministic per day, so the page does not jump around on every visit
    const seed = S.today().split('-').reduce((a, x) => a + +x, 0) + ruleId.length;
    for (let k = 0; k < pool.length && out.length < n; k++) {
      const [t, l] = pool[(k * 7 + seed) % pool.length];
      if (seenTopic[t.id]) continue;
      const sent = splitSentences(t.samples[l]).map(s => s.trim()).find(s => s.length >= 30 && s.length <= 190 && re.test(s) && !G.check(s, {}).some(i => i.sev === 'error'));
      if (sent) { const m = sent.match(re); out.push({ s: sent, a: m.index, b: m.index + m[0].length, topic: t.title, level: l }); seenTopic[t.id] = 1; }
    }
    return out;
  }
  /* corrected version of a sentence from the user's text */
  function corrected(ex) {
    if (!ex.ctx || !ex.fix || ex.fix === '—') return null;
    const c = ex.ctx;
    if (c.s.slice(c.a, c.b) !== ex.text) return null;
    return c.s.slice(0, c.a) + ex.fix + c.s.slice(c.b);
  }
  function mark(s, a, b, cls) { return esc(s.slice(0, a)) + '<mark class="' + cls + '">' + esc(s.slice(a, b)) + '</mark>' + esc(s.slice(b)); }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function quizFor(ruleId, info, les, mine) {
    const qs = [];
    if (info.ex && info.ex.length >= 3) {
      const opts = shuffle([0, 1, 2]);
      const o = [info.ex[1], info.ex[0], info.ex[2]];
      qs.push({ q: 'Hangi cümle doğrudur?', o: opts.map(i => o[i]), a: opts.indexOf(0), e: info.tr });
    }
    // a question built from the user's own sentence
    const own = mine.map(x => ({ x: x, c: corrected(x) })).find(y => y.c && y.c !== y.x.ctx.s);
    if (own) {
      const opts = shuffle([0, 1]);
      const o = [own.c, own.x.ctx.s];
      qs.push({ q: 'Kendi yazından bir cümle: hangisi doğru?', o: opts.map(i => o[i]), a: opts.indexOf(0), e: info.tr });
    }
    if (les) shuffle(les.quiz.slice()).slice(0, 3).forEach(q => qs.push({ q: q.q, o: q.o, a: q.a, e: q.e }));
    return qs;
  }

  /* ───────────── view ───────────── */
  EWP.views.focus = {
    title: 'Sana Özel Ders',
    render(root, params) {
      const list = topics();
      const personal = list.length > 0;
      const chosenId = params.rule && G.info(params.rule) ? params.rule : personal ? list[0].ruleId : STARTER[0];
      const cur = list.find(t => t.ruleId === chosenId) || null;
      const info = G.info(chosenId);
      const les = lessonFor(chosenId, info.cat);
      const mine = cur ? cur.examples.filter(x => x.ctx) : [];
      const ctxEx = contextExamples(chosenId, info.cat, 3);
      const others = (personal ? list.map(t => ({ id: t.ruleId, title: t.info.title, n: t.count })) : STARTER.map(id => ({ id: id, title: G.info(id).title, n: null }))).slice(0, 6);
      const sp = U.speakBtn;

      root.innerHTML =
        '<div class="page-intro"><div><h1>Sana Özel Ders</h1><p>' + (personal
          ? 'Analiz ettiğin yazılarındaki hatalara göre hazırlandı. En sık takıldığın konudan başlıyoruz; kendi cümlelerinle, örneklerle ve bağlam içinde.'
          : 'Henüz analiz edilmiş yazın yok, bu yüzden Türk öğrencilerin en sık yaptığı hatalardan başlıyoruz. Yazılarını analiz ettikçe bu sayfa sana göre değişir.') + '</p></div></div>' +
        '<div class="focus-topics" role="tablist" aria-label="Konular">' + others.map(o => '<a role="tab" class="focus-chip' + (o.id === chosenId ? ' on' : '') + '" aria-selected="' + (o.id === chosenId) + '" href="#/focus?rule=' + encodeURIComponent(o.id) + '">' + esc(o.title) + (o.n ? ' <span class="n">' + o.n + '</span>' : '') + '</a>').join('') + '</div>' +

        '<div class="card focus-hero"><div class="row between"><div><span class="pill ' + (info.sev === 'error' ? 'bad' : 'warn') + '">' + esc(G.CATS[info.cat] || info.cat) + '</span>' +
        (cur ? ' <span class="pill">' + cur.docs + ' yazıda · ' + cur.count + ' kez</span>' : personal ? '' : ' <span class="pill">Genel başlangıç dersi</span>') + '</div>' +
        (les ? '<a class="btn btn-sm" href="#/guide?l=' + les.id + '">' + icon('book') + 'Tam ders: ' + esc(les.title) + '</a>' : '') + '</div>' +
        '<h2 style="margin:10px 0 6px">' + esc(info.title) + '</h2><p class="focus-rule">' + esc(info.tr) + '</p>' +
        (les ? '<ul class="bullets small">' + les.rules.slice(0, 4).map(r => '<li>' + esc(r) + '</li>').join('') + '</ul>' : '') + '</div>' +

        (mine.length ? '<div class="card"><h3>' + icon('pen') + ' Senin cümlelerin</h3><p class="small muted">Yazılarından alındı. Hatalı kısım kırmızı, düzeltilmiş hâli yeşil.</p>' +
          mine.slice(0, 4).map(x => { const c = corrected(x); return '<div class="ctx-pair"><div class="ctx wrong"><span class="lbl">✗ Senin yazdığın · ' + esc(x.title) + '</span>' + mark(x.ctx.s, x.ctx.a, x.ctx.b, 'bad') + '</div>' +
            (c ? '<div class="ctx right"><span class="lbl">✓ Doğrusu</span>' + mark(c, x.ctx.a, x.ctx.a + x.fix.length, 'good') + ' ' + sp(c) + '</div>' : '<div class="ctx right"><span class="lbl">İpucu</span>Bu cümle için otomatik düzeltme yok; yukarıdaki kurala göre yeniden yaz.</div>') + '</div>'; }).join('') + '</div>'
          : cur ? '<div class="notice info">' + icon('info') + '<div class="small">Bu hata eski bir analizden geliyor; cümlenin tamamı kaydedilmemiş. Yeni yazılarında bu hata çıkarsa cümlelerin burada görünecek.</div></div>' : '') +

        '<div class="grid grid-2">' +
        '<div class="card" style="margin-top:0"><h3>' + icon('lightbulb') + ' Yanlış → Doğru</h3>' +
        (info.ex && info.ex.length >= 2 ? '<div class="ex-pair"><div class="ex-box wrong"><span class="lbl">✗ Yanlış</span>' + esc(info.ex[0]) + '</div><div class="ex-box right"><span class="lbl">✓ Doğru</span>' + esc(info.ex[1]) + ' ' + sp(info.ex[1]) + '</div></div>' : '') +
        (les ? les.wrong.slice(0, 3).map(w => '<div class="ex-pair"><div class="ex-box wrong"><span class="lbl">✗ Yanlış</span>' + esc(w[0]) + '</div><div class="ex-box right"><span class="lbl">✓ Doğru</span>' + esc(w[1]) + ' ' + sp(w[1]) + '</div></div><p class="small muted" style="margin:2px 0 10px">' + esc(w[2]) + '</p>').join('') : '') + '</div>' +
        '<div class="card" style="margin-top:0"><h3>' + icon('book') + ' Örnek cümleler</h3>' +
        (les ? '<ul class="list">' + les.examples.map(e => '<li><div class="row" style="gap:6px;flex-wrap:nowrap;align-items:flex-start"><div style="flex:1"><b>' + esc(e[0]) + '</b><div class="small muted">' + esc(e[1]) + '</div></div>' + sp(e[0]) + '</div></li>').join('') + '</ul>' : '<p class="small muted">Bu konu için ayrı bir ders yok; kural açıklaması ve bağlam örnekleri yeterli.</p>') + '</div></div>' +

        (ctxEx.length ? '<div class="card"><h3>' + icon('file') + ' Bağlam içinde doğru kullanım</h3><p class="small muted">Platformdaki örnek essay’lerden: yapının gerçek bir paragrafta nasıl kullanıldığını gör.</p>' +
          ctxEx.map(c => '<div class="ctx-quote"><div>' + mark(c.s, c.a, c.b, 'good') + ' ' + sp(c.s) + '</div><div class="tiny muted">' + esc(c.topic) + ' · ' + c.level + ' örnek essay</div></div>').join('') + '</div>' : '') +

        '<div class="card"><h3>' + icon('edit') + ' Alıştırma: cümleyi düzelt</h3>' +
        '<p class="small muted">' + (mine.length ? 'Kendi cümleni düzelt. Kontrolü kural tabanlı motor yapar; aynı hata kalmadıysa geçersin.' : 'Aşağıdaki yanlış cümleyi düzelt. Kontrolü kural tabanlı motor yapar.') + '</p>' +
        '<label class="sr-only" for="fx-in">Düzeltilecek cümle</label><textarea id="fx-in" class="input" rows="3" data-fx>' + esc(mine.length ? mine[0].ctx.s : (info.ex && info.ex[0]) || '') + '</textarea>' +
        '<div class="row" style="margin-top:8px"><button class="btn btn-primary" data-fx-check>' + icon('check') + 'Kontrol et</button><button class="btn btn-ghost" data-fx-next>Başka cümle</button><button class="btn btn-ghost" data-fx-show>Cevabı göster</button></div><div data-fx-out aria-live="polite" style="margin-top:10px"></div></div>' +

        '<div class="card"><div class="card-head"><h3>' + icon('trophy') + ' Mini test</h3><span class="small muted">' + (mine.length ? 'Bir soru senin yazından' : 'Konu soruları') + '</span></div><div data-quiz></div></div>' +

        '<div class="card row between"><div><b>Bu konuyu öğrendin mi?</b><div class="small muted">İşaretlersen sonraki yazılarında bu hata tekrar etmedikçe listede gösterilmez.</div></div>' +
        '<div class="row"><a class="btn" href="#/paragraph">' + icon('paragraph') + 'Paragraf yazarak pratik yap</a>' + (cur ? '<button class="btn btn-primary" data-learned>' + icon('checkCircle') + 'Öğrendim</button>' : '') + '</div></div>';

      /* practice */
      const pool = (mine.length ? mine.map(x => ({ s: x.ctx.s, ans: corrected(x) })) : []).concat(
        (info.ex && info.ex.length >= 2 ? [{ s: info.ex[0], ans: info.ex[1] }] : []),
        les ? les.wrong.map(w => ({ s: w[0], ans: w[1], other: true })) : []);
      let pi = 0;
      const inp = root.querySelector('[data-fx]'), out = root.querySelector('[data-fx-out]');
      root.querySelector('[data-fx-check]').addEventListener('click', () => {
        const item = pool[pi] || { s: '', ans: null };
        const v = inp.value.trim();
        if (!v) { out.innerHTML = '<div class="notice warn">' + icon('alert') + '<div>Önce cümleyi yaz.</div></div>'; return; }
        if (v.replace(/\s+/g, ' ') === item.s.trim().replace(/\s+/g, ' ')) { out.innerHTML = '<div class="notice warn">' + icon('alert') + '<div>Cümle değişmedi. Hatalı kısmı bulup düzelt.</div></div>'; return; }
        const iss = G.check(v, {}).filter(i => i.sev === 'error');
        const same = iss.filter(i => i.ruleId === chosenId || (item.other && G.check(item.s, {}).some(j => j.ruleId === i.ruleId)));
        const ansOk = item.ans && v.toLowerCase().replace(/[^a-z' ]/g, '').replace(/\s+/g, ' ').trim() === item.ans.toLowerCase().replace(/[^a-z' ]/g, '').replace(/\s+/g, ' ').trim();
        if (same.length) {
          out.innerHTML = '<div class="notice bad">' + icon('x') + '<div><b>Hâlâ aynı hata var:</b> “' + esc(same[0].text) + '”' + (same[0].fix ? ' → “' + esc(same[0].fix) + '”' : '') + '<div class="small">' + esc(same[0].tr) + '</div></div></div>';
        } else {
          const xp = L.award('focus:' + chosenId + ':' + S.today() + ':' + pi, 5, 'Özel ders alıştırması', 'fix');
          out.innerHTML = '<div class="notice good">' + icon('check') + '<div><b>' + (ansOk ? 'Tam doğru!' : 'Güzel, bu hata artık yok.') + '</b>' + (xp ? ' +' + xp + ' XP' : '') +
            (!ansOk && item.ans ? '<div class="small">Örnek doğru cevap: “' + esc(item.ans) + '”</div>' : '') +
            (iss.length ? '<div class="small">Başka bir olası hata: “' + esc(iss[0].text) + '” → ' + esc(iss[0].fix || '') + '</div>' : '') + '</div></div>';
          EWP.app.refreshChrome();
        }
      });
      root.querySelector('[data-fx-next]').addEventListener('click', () => { if (!pool.length) return; pi = (pi + 1) % pool.length; inp.value = pool[pi].s; out.innerHTML = ''; inp.focus(); });
      root.querySelector('[data-fx-show]').addEventListener('click', () => {
        const item = pool[pi];
        out.innerHTML = item && item.ans ? '<div class="notice info">' + icon('info') + '<div><b>Doğru hâli:</b> ' + esc(item.ans) + ' ' + sp(item.ans) + '</div></div>' : '<div class="notice info">' + icon('info') + '<div>' + esc(info.tr) + '</div></div>';
      });

      /* quiz */
      const qs = quizFor(chosenId, info, les, mine);
      if (qs.length) EWP.centers.quizBlock(root.querySelector('[data-quiz]'), qs, {
        reshuffle: () => quizFor(chosenId, info, les, mine),
        onAnswer: (q, ok) => L.recordQuiz(chosenId, ok),
        onDone: (c, t) => { if (c === t) { const xp = L.award('focus-quiz:' + chosenId + ':' + S.today(), 10, 'Özel ders testi', 'fix'); if (xp) { U.toast('Özel ders testi tamamlandı! +' + xp + ' XP', 'good'); EWP.app.refreshChrome(); } } }
      });
      else root.querySelector('[data-quiz]').innerHTML = '<p class="small muted">Bu konu için test sorusu yok.</p>';

      const lb = root.querySelector('[data-learned]');
      if (lb) lb.addEventListener('click', () => {
        L.setResolved(chosenId, true);
        U.toast('“' + info.title + '” öğrenildi olarak işaretlendi. Tekrar edersen yeniden listelenecek.', 'good');
        location.hash = '#/focus';
      });
      return null;
    }
  };

  EWP.focus = { topics: topics, lessonFor: lessonFor, contextExamples: contextExamples };
})();
