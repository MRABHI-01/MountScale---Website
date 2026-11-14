/* =========================================================
   MountScale — Blog rendering
   Works on three pages:
     blog.html   → <body data-page="blog">   (listing)
     post.html   → <body data-page="post">   (single article)
     index.html  → any element with id="blogLatest" (3 latest posts)
   Posts come from blog-data.js (load it BEFORE this file).
   You normally never need to edit this file.
   ========================================================= */
(() => {
  const POSTS = (window.MS_BLOG_POSTS || []).slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const CATS = window.MS_BLOG_CATEGORIES || [...new Set(POSTS.map(p => p.category))];
  const PAGE_SIZE = 6;
  const page = document.body.dataset.page;

  /* ---------------- helpers ---------------- */
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmtDate = d => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
  const readTime = p => Math.max(1, Math.round(String(p.content || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200));
  const initials = n => String(n || 'MS').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const postUrl = p => `post.html?slug=${encodeURIComponent(p.slug)}`;
  const tone = cat => { const i = CATS.indexOf(cat); return i < 0 ? 0 : i % 5; };

  const ICONS = {
    'Sales Automation':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>',
    'AI & Voice':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8"/></svg>',
    'Post-Sales':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/></svg>',
    'Industry Insights':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M8 17v-4M13 17V9M18 17V5"/></svg>',
    'Growth Tips':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/></svg>',
    _default:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>'
  };
  const ARROW = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>';

  const cover = (p, size = 28) => {
    if (p.cover) return `<img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy">`;
    const icon = (ICONS[p.category] || ICONS._default).replace('<svg ', `<svg width="${size}" height="${size}" `);
    return `<div class="bl-art" data-tone="${tone(p.category)}" aria-hidden="true">
      <svg class="mtn" viewBox="0 0 400 160" preserveAspectRatio="none">
        <path d="M0 160V96l70-52 56 34 84-70 80 62 50-30 60 40v80z" fill="rgba(255,255,255,.13)"/>
        <path d="M0 160v-34l96-50 66 38 92-58 76 50 70-24v78z" fill="rgba(255,255,255,.2)"/>
      </svg>
      <span class="bl-art-icon">${icon}</span>
    </div>`;
  };

  const author = (p, withRole = true) => `
    <span class="bl-author"><span class="bl-avatar">${esc(initials(p.author?.name))}</span>
      <span><strong>${esc(p.author?.name || 'MountScale Team')}</strong>${withRole && p.author?.role ? `<em>${esc(p.author.role)}</em>` : ''}</span>
    </span>`;

  const card = p => `
    <a class="blog-card bl-anim" href="${postUrl(p)}">
      <div class="bl-cover${p.cover ? ' has-img' : ''}">${cover(p)}<span class="bl-cat bc-cat-float">${esc(p.category)}</span></div>
      <div class="bc-body">
        <div class="bl-meta"><span>${fmtDate(p.date)}</span><span class="sep"></span><span>${readTime(p)} min read</span></div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.excerpt)}</p>
        <div class="bc-foot">${author(p, false)}<span class="bl-read">Read ${ARROW}</span></div>
      </div>
    </a>`;

  /* reveal on scroll */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 })
    : null;
  const reveal = root => (root || document).querySelectorAll('.bl-anim:not(.in)').forEach((el, i) => {
    if (!io) return el.classList.add('in');
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    io.observe(el);
  });

  /* navbar (blog pages only — index.html has its own) */
  if (page === 'blog' || page === 'post') {
    const navbar = document.getElementById('navbar');
    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      navbar && navbar.classList.toggle('scrolled', y > 40);
      if (navbar) { if (y > lastY && y > 140) navbar.classList.add('hide'); else navbar.classList.remove('hide'); }
      lastY = y;
    }, { passive: true });
  }

  /* =======================================================
     LISTING PAGE
     ======================================================= */
  function initListing() {
    const featuredEl = document.getElementById('blogFeatured');
    const grid = document.getElementById('blogGrid');
    const empty = document.getElementById('blogEmpty');
    const more = document.getElementById('blogMore');
    const count = document.getElementById('blogCount');
    const filters = document.getElementById('blogFilters');
    const search = document.getElementById('blogSearch');
    const searchWrap = search.closest('.blog-search');
    const params = new URLSearchParams(location.search);

    let state = { cat: params.get('category') || 'All', q: '', shown: PAGE_SIZE };
    const featured = POSTS.find(p => p.featured) || POSTS[0];

    // category chips
    const usedCats = CATS.filter(c => POSTS.some(p => p.category === c));
    filters.innerHTML = ['All', ...usedCats].map(c => {
      const n = c === 'All' ? POSTS.length : POSTS.filter(p => p.category === c).length;
      return `<button type="button" class="bf-chip" data-cat="${esc(c)}">${esc(c)} <small>${n}</small></button>`;
    }).join('');

    function render() {
      const q = state.q.trim().toLowerCase();
      const filtering = state.cat !== 'All' || q;
      filters.querySelectorAll('.bf-chip').forEach(b => b.classList.toggle('is-active', b.dataset.cat === state.cat));

      // featured only shows on the default view
      if (featured && !filtering) {
        featuredEl.hidden = false;
        featuredEl.innerHTML = `
          <a class="blog-featured bl-anim" href="${postUrl(featured)}">
            <div class="bl-cover${featured.cover ? ' has-img' : ''}">${cover(featured, 40)}</div>
            <div class="bfe-body">
              <div class="bfe-top"><span class="bfe-flag">★ Featured</span><span class="bl-cat">${esc(featured.category)}</span></div>
              <h2>${esc(featured.title)}</h2>
              <p>${esc(featured.excerpt)}</p>
              <div class="bl-meta"><span>${fmtDate(featured.date)}</span><span class="sep"></span><span>${readTime(featured)} min read</span></div>
              <div class="bfe-foot">${author(featured)}<span class="bl-read">Read article ${ARROW}</span></div>
            </div>
          </a>`;
      } else { featuredEl.hidden = true; featuredEl.innerHTML = ''; }

      let list = POSTS.filter(p =>
        (state.cat === 'All' || p.category === state.cat) &&
        (!q || [p.title, p.excerpt, p.category, ...(p.tags || [])].join(' ').toLowerCase().includes(q))
      );
      if (!filtering && featured) list = list.filter(p => p !== featured);

      const total = list.length;
      count.textContent = filtering
        ? `${total} article${total === 1 ? '' : 's'} found`
        : `${total} article${total === 1 ? '' : 's'}`;
      document.getElementById('blogGridTitle').textContent =
        q ? 'Search results' : (state.cat === 'All' ? 'Latest articles' : state.cat);

      grid.innerHTML = list.slice(0, state.shown).map(card).join('');
      empty.classList.toggle('show', total === 0 && (filtering || !featured));
      grid.parentElement.querySelector('.blog-grid-head').style.display = total ? '' : 'none';
      more.hidden = total <= state.shown;
      reveal();
    }

    filters.addEventListener('click', e => {
      const b = e.target.closest('.bf-chip'); if (!b) return;
      state.cat = b.dataset.cat; state.shown = PAGE_SIZE;
      const url = new URL(location); state.cat === 'All' ? url.searchParams.delete('category') : url.searchParams.set('category', state.cat);
      history.replaceState(null, '', url);
      render();
    });
    let t;
    search.addEventListener('input', () => {
      searchWrap.classList.toggle('has-value', !!search.value);
      clearTimeout(t); t = setTimeout(() => { state.q = search.value; state.shown = PAGE_SIZE; render(); }, 160);
    });
    searchWrap.querySelector('.blog-search-clear').addEventListener('click', () => {
      search.value = ''; searchWrap.classList.remove('has-value'); state.q = ''; render(); search.focus();
    });
    document.getElementById('blogReset').addEventListener('click', () => {
      search.value = ''; searchWrap.classList.remove('has-value'); state = { cat:'All', q:'', shown:PAGE_SIZE };
      history.replaceState(null, '', location.pathname); render();
    });
    more.querySelector('button').addEventListener('click', () => { state.shown += PAGE_SIZE; render(); });

    render();
  }

  /* =======================================================
     ARTICLE PAGE
     ======================================================= */
  function initPost() {
    const slug = new URLSearchParams(location.search).get('slug');
    const post = POSTS.find(p => p.slug === slug);
    const main = document.getElementById('postMain');

    if (!post) {
      main.innerHTML = `<section class="post-missing">
        <span class="bl-kicker"><i></i>Blog</span>
        <h1 style="margin-top:20px">We couldn’t find that article</h1>
        <p>It may have been moved or the link is incorrect.</p>
        <a href="blog.html" class="btn-primary">Back to all articles ${ARROW}</a>
      </section>`;
      return;
    }

    document.title = post.seoTitle || `${post.title} — MountScale Blog`;
    const setMeta = (name, value) => {
      if (!value) return;
      let m = document.querySelector(`meta[name="${name}"]`);
      if (!m) { m = document.createElement('meta'); m.setAttribute('name', name); document.head.appendChild(m); }
      m.setAttribute('content', value);
    };
    setMeta('description', post.metaDescription || post.excerpt);
    setMeta('keywords', (post.keywords || []).join(', '));

    const shareUrl = encodeURIComponent(location.href);
    const shareTxt = encodeURIComponent(post.title);

    main.innerHTML = `
      <div class="post-progress" id="postProgress"></div>

      <section class="post-hero">
        <div class="blog-hero-glow"></div>
        <div class="post-hero-inner">
          <a href="blog.html" class="post-back"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M11 19l-7-7 7-7"/></svg>All articles</a>
          <a class="bl-cat" href="blog.html?category=${encodeURIComponent(post.category)}">${esc(post.category)}</a>
          <h1>${esc(post.title)}</h1>
          <p class="post-lead">${esc(post.subtitle || post.excerpt)}</p>
          <div class="post-meta">
            ${author(post)}
            <div class="bl-meta"><span>${fmtDate(post.date)}</span><span class="sep"></span><span>${readTime(post)} min read</span></div>
          </div>
        </div>
      </section>

      <div class="post-cover-wrap"><div class="post-cover bl-cover${post.cover ? ' has-img' : ''}">${cover(post, 44)}</div></div>

      <section class="post-body">
        <div class="post-layout">
          <article>
            <div class="post-content" id="postContent">${post.content}</div>
            ${post.tags?.length ? `<div class="post-tags">${post.tags.map(t => `<span>#${esc(t)}</span>`).join('')}</div>` : ''}
            <div class="post-author-box">
              <span class="bl-avatar">${esc(initials(post.author?.name))}</span>
              <div><small>Written by</small><strong>${esc(post.author?.name || 'MountScale Team')}</strong><span>${esc(post.author?.role || '')}</span></div>
            </div>
          </article>

          <aside class="post-aside">
            <div class="pa-card pa-toc" id="paToc" hidden><h4>On this page</h4><ul class="toc" id="toc"></ul></div>
            <div class="pa-card">
              <h4>Share this article</h4>
              <div class="share-row">
                <a href="https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}" target="_blank" rel="noopener" aria-label="Share on LinkedIn"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></a>
                <a href="https://x.com/intent/tweet?url=${shareUrl}&text=${shareTxt}" target="_blank" rel="noopener" aria-label="Share on X"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.39L6.48 22H3.36l7.24-8.28L2.94 2h6.4l4.42 5.84L18.9 2Zm-1.1 18h1.73L8.4 3.9H6.54L17.8 20Z"/></svg></a>
                <a href="https://wa.me/?text=${shareTxt}%20${shareUrl}" target="_blank" rel="noopener" aria-label="Share on WhatsApp"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/></svg></a>
                <button type="button" id="copyLink" aria-label="Copy link"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></button>
              </div>
            </div>
            <div class="pa-cta">
              <strong>See MountSAS in action</strong>
              <p>Automate follow-ups, track every deal and let your team focus on selling.</p>
              <a href="get-started.html">Book a demo ${ARROW}</a>
            </div>
          </aside>
        </div>
      </section>`;

    // Related posts (same category first)
    const related = [
      ...POSTS.filter(p => p !== post && p.category === post.category),
      ...POSTS.filter(p => p !== post && p.category !== post.category)
    ].slice(0, 3);
    if (related.length) {
      main.insertAdjacentHTML('beforeend', `
        <section class="post-related">
          <div class="section-inner">
            <div class="blog-grid-head"><h3>Keep reading</h3><a href="blog.html" class="bl-read">View all ${ARROW}</a></div>
            <div class="blog-grid">${related.map(card).join('')}</div>
          </div>
        </section>`);
    }

    // Table of contents from <h2>
    const content = document.getElementById('postContent');
    const heads = [...content.querySelectorAll('h2')];
    if (heads.length >= 2) {
      const toc = document.getElementById('toc');
      heads.forEach((h, i) => {
        if (!h.id) h.id = 'sec-' + (i + 1) + '-' + h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
        toc.insertAdjacentHTML('beforeend', `<li><a href="#${h.id}">${esc(h.textContent)}</a></li>`);
      });
      document.getElementById('paToc').hidden = false;
      const links = [...toc.querySelectorAll('a')];
      const spy = () => {
        let cur = heads[0].id;
        heads.forEach(h => { if (h.getBoundingClientRect().top < 160) cur = h.id; });
        links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + cur));
      };
      window.addEventListener('scroll', spy, { passive: true }); spy();
    }

    // Reading progress
    const bar = document.getElementById('postProgress');
    const prog = () => {
      const r = content.getBoundingClientRect();
      const total = content.offsetHeight - window.innerHeight * 0.6;
      const pct = Math.min(1, Math.max(0, (-r.top + 120) / Math.max(total, 1)));
      bar.style.width = (pct * 100) + '%';
    };
    window.addEventListener('scroll', prog, { passive: true }); prog();

    // Copy link
    document.getElementById('copyLink').addEventListener('click', e => {
      const btn = e.currentTarget;
      (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).catch(() => {}).finally(() => {
        btn.classList.add('copied'); setTimeout(() => btn.classList.remove('copied'), 1400);
      });
    });

    reveal();
  }

  /* =======================================================
     HOMEPAGE: latest 3 posts into #blogLatest
     ======================================================= */
  function initLatest(el) {
    el.innerHTML = POSTS.slice(0, 3).map(card).join('');
    reveal(el);
  }

  /* subscribe form (front-end only — connect to your email tool later) */
  function initSubscribe() {
    const form = document.getElementById('blogSubscribe');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const note = document.getElementById('blogSubscribeNote');
      const email = form.querySelector('input').value.trim();
      if (!/^\S+@\S+\.\S+$/.test(email)) { note.textContent = 'Please enter a valid email address.'; return; }
      note.textContent = 'Thanks! You’re on the list.';
      form.reset();
    });
  }

  if (page === 'blog') initListing();
  if (page === 'post') initPost();
  const latest = document.getElementById('blogLatest');
  if (latest) initLatest(latest);
  initSubscribe();
})();