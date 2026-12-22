const root = document.documentElement
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Theme toggle: cycles light/dark and remembers the choice.
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')
const current = () =>
  root.dataset.theme === 'auto' ? (prefersDark.matches ? 'dark' : 'light') : root.dataset.theme
document.querySelector('.theme-toggle')?.addEventListener('click', () => {
  const next = current() === 'dark' ? 'light' : 'dark'
  root.dataset.theme = next
  try { localStorage.setItem('theme', next) } catch (e) {}
})

// Navigation: collapse into a menu as soon as the links would wrap or overflow.
const header = document.querySelector('.site-header')
const toggle = document.querySelector('.nav-toggle')
const nav = document.getElementById('site-nav')
if (header && toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open))
    nav.classList.toggle('open', open)
    header.classList.toggle('menu-open', open)
  }
  const fit = () => {
    header.classList.remove('compact')
    const list = nav.querySelector('ul')
    const links = [...list.querySelectorAll('a')]
    const brand = header.querySelector('.brand')
    const oneLine = links.every((a) => a.offsetTop === links[0].offsetTop && a.getClientRects().length === 1) &&
      (!brand || brand.getClientRects().length === 1)
    const inner = header.querySelector('.header-inner')
    const overflow = inner.scrollWidth > inner.clientWidth + 1
    if (!oneLine || overflow) header.classList.add('compact')
    else setOpen(false)
  }
  new ResizeObserver(fit).observe(header)
  document.fonts?.ready.then(fit)
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'))
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false) })
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || toggle.getAttribute('aria-expanded') !== 'true') return
    const inNav = nav.contains(document.activeElement)
    setOpen(false)
    if (inNav) toggle.focus()
  })
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !header.contains(e.target)) setOpen(false)
  })

}

// Language menu: close it on Escape, on a click elsewhere, and when focus moves on.
const langMenu = document.querySelector('.lang-menu')
if (langMenu) {
  document.addEventListener('click', (e) => { if (!langMenu.contains(e.target)) langMenu.open = false })
  langMenu.addEventListener('focusout', (e) => { if (e.relatedTarget && !langMenu.contains(e.relatedTarget)) langMenu.open = false })
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !langMenu.open) return
    langMenu.open = false
    langMenu.querySelector('summary').focus()
  })
}

// Typing carousel for the summary lines.
const typed = document.querySelector('.typed')
if (typed && !reduceMotion) {
  let strings = []
  try { strings = JSON.parse(typed.dataset.strings) } catch (e) {}
  if (strings.length > 1) {
    let i = 0
    let n = strings[0].length
    let deleting = true
    let cycles = 0
    const tick = () => {
      const s = strings[i]
      if (cycles >= 2 && i === 0 && !deleting && n === s.length) { typed.textContent = s; return }
      typed.textContent = s.slice(0, n)
      let delay = deleting ? 25 : 55
      if (!deleting && n === s.length) { deleting = true; delay = 2200 }
      else if (deleting && n === 0) { deleting = false; i = (i + 1) % strings.length; if (i === 0) cycles++; delay = 350 }
      else n += deleting ? -1 : 1
      setTimeout(tick, delay)
    }
    setTimeout(tick, 4500)
  }
}

// Album lobby: each cover is unveiled once as it comes into view (the page's one scroll moment).
const reveals = document.querySelectorAll('.g-entry')
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) } })
  }, { threshold: 0.15 })
  reveals.forEach((el) => io.observe(el))
} else {
  reveals.forEach((el) => el.classList.add('visible'))
}

// Project filter on the home page.
document.querySelectorAll('[data-filter-group]').forEach((group) => {
  const items = document.querySelectorAll(group.dataset.filterGroup)
  group.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-filter]')
    if (!btn) return
    group.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
    const f = btn.dataset.filter
    items.forEach((el) => { el.hidden = f !== 'all' && !el.dataset.tags.split(' ').includes(f) })
  })
})

// Album lightbox: the photo grows out of its place on the page; arrows, swipe, Escape and a
// thumbnail strip move between photos, and selecting the photo zooms in to follow the pointer.
{
  const box = document.querySelector('.lightbox')
  const links = [...document.querySelectorAll('.photo-grid .photo, .jg .photo')]
  if (box && links.length && typeof box.showModal === 'function') {
    const img = box.querySelector('img')
    const cap = box.querySelector('figcaption')
    const strip = box.querySelector('.lb-strip')
    const thumbs = strip ? links.map((a, i) => {
      const b = document.createElement('button')
      b.type = 'button'
      b.tabIndex = -1
      const t = document.createElement('img')
      t.src = a.querySelector('img').currentSrc || a.querySelector('img').src
      t.alt = ''
      t.loading = 'lazy'
      b.append(t)
      b.addEventListener('click', (e) => { e.stopPropagation(); show(i) })
      strip.append(b)
      return b
    }) : []
    let at = 0
    const unzoom = () => box.classList.remove('zoomed')
    const show = (i) => {
      unzoom()
      at = (i + links.length) % links.length
      const a = links[at]
      const small = a.querySelector('img')
      // Show the already-loaded thumbnail at once, then swap in the full-size file.
      img.src = small.currentSrc || small.src
      const full = new Image()
      full.onload = () => { if (links[at] === a) img.src = a.dataset.full }
      full.src = a.dataset.full
      img.alt = small.alt
      cap.textContent = a.dataset.caption || ''
      const count = box.querySelector('.lb-count'); if (count) count.textContent = `${at + 1} / ${links.length}`
      thumbs.forEach((b, j) => b.setAttribute('aria-current', String(j === at)))
      if (thumbs[at]) thumbs[at].scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduceMotion ? 'auto' : 'smooth' })
      ;[at - 1, at + 1].forEach((j) => { const n = links[(j + links.length) % links.length]; if (n) new Image().src = n.dataset.full })
    }
    // Grow the photo from the rectangle it occupied on the page.
    const growFrom = (a) => {
      if (reduceMotion || !img.animate) return
      const from = a.getBoundingClientRect()
      requestAnimationFrame(() => {
        const to = img.getBoundingClientRect()
        if (!to.width || !from.width) return
        const dx = from.left + from.width / 2 - (to.left + to.width / 2)
        const dy = from.top + from.height / 2 - (to.top + to.height / 2)
        img.animate([
          { transform: `translate(${dx}px, ${dy}px) scale(${from.width / to.width})` },
          { transform: 'none' }
        ], { duration: 520, easing: 'cubic-bezier(.2, .8, .2, 1)' })
      })
    }
    links.forEach((a, i) => a.addEventListener('click', (e) => {
      e.preventDefault()
      if (a.dataset.dragged === '1') return
      show(i)
      box.showModal()
      growFrom(a)
    }))
    img.addEventListener('click', (e) => {
      e.stopPropagation()
      box.classList.toggle('zoomed')
      if (box.classList.contains('zoomed')) pan(e)
    })
    const pan = (e) => {
      const r = img.getBoundingClientRect()
      const base = box.classList.contains('zoomed') ? 2.2 : 1
      const w = r.width / base, h = r.height / base
      const left = r.left + (r.width - w) / 2, top = r.top + (r.height - h) / 2
      img.style.transformOrigin = `${Math.min(100, Math.max(0, ((e.clientX - left) / w) * 100))}% ${Math.min(100, Math.max(0, ((e.clientY - top) / h) * 100))}%`
    }
    img.addEventListener('pointermove', (e) => { if (box.classList.contains('zoomed')) pan(e) })
    box.querySelector('.lb-close').addEventListener('click', () => box.close())
    box.querySelector('.lb-prev').addEventListener('click', () => show(at - 1))
    box.querySelector('.lb-next').addEventListener('click', () => show(at + 1))
    box.addEventListener('click', (e) => { if (e.target === box || e.target.tagName === 'FIGURE') box.close() })
    box.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(at - 1)
      if (e.key === 'ArrowRight') show(at + 1)
    })
    let x0 = null
    box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX }, { passive: true })
    box.addEventListener('touchend', (e) => {
      if (x0 === null || box.classList.contains('zoomed')) return
      const dx = e.changedTouches[0].clientX - x0
      if (Math.abs(dx) > 40) show(at + (dx < 0 ? 1 : -1))
      x0 = null
    })
    box.addEventListener('close', () => { unzoom(); img.style.transformOrigin = ''; links[at].focus({ preventScroll: true }) })
  }
}

// Hero name: split into letters so they can arrive one by one (see .ch in the CSS).
{
  const h1 = document.querySelector('.hero h1')
  const text = h1 && h1.firstChild
  if (text && text.nodeType === 3 && !reduceMotion) {
    const frag = document.createDocumentFragment()
    const label = text.textContent
    // Words stay unbroken and keep their spaces; each letter inside animates on its own.
    let i = 0
    label.split(/(\s+)/).forEach((part) => {
      if (!part) return
      if (/^\s+$/.test(part)) { frag.append(document.createTextNode(' ')); return }
      const w = document.createElement('span')
      w.className = 'word'; w.setAttribute('aria-hidden', 'true')
      ;[...part].forEach((c) => {
        const s = document.createElement('span')
        s.className = 'ch'; s.textContent = c; s.style.setProperty('--c', i++)
        w.append(s)
      })
      frag.append(w)
    })
    const sr = document.createElement('span')
    sr.className = 'visually-hidden'; sr.textContent = label
    sr.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap'
    frag.append(sr)
    text.replaceWith(frag)
  }
}

// Scroll-linked effects: the reading progress bar and the experience timeline's line.
{
  const lines = [...document.querySelectorAll('.timeline.draw-line')]
  const bar = document.querySelector('article.post') ? document.createElement('div') : null
  if (bar) { bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true'); document.body.append(bar) }
  let queued = false
  const update = () => {
    queued = false
    const max = document.documentElement.scrollHeight - innerHeight
    if (bar) bar.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0)
    if (reduceMotion) return
    const mark = innerHeight * 0.7
    lines.forEach((ol) => {
      const r = ol.getBoundingClientRect()
      ol.style.setProperty('--tl', Math.min(1, Math.max(0, (mark - r.top) / r.height)).toFixed(4))
      ol.querySelectorAll('.timeline-item').forEach((li) => li.classList.toggle('reached', li.getBoundingClientRect().top + 30 < mark))
    })
  }
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(update) } }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  update()
}

// Highlight the navigation link for the section currently being read.
{
  const links = [...document.querySelectorAll('.site-nav a[href*="#"]')]
  const targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean)
  if (document.body.classList.contains('is-home') && targets.length && 'IntersectionObserver' in window) {
    const visible = new Map()
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target.id, e.isIntersecting))
      const current = targets.find((t) => visible.get(t.id))
      links.forEach((a) => a.classList.toggle('is-active', !!current && a.hash === '#' + current.id))
    }, { rootMargin: '-45% 0px -50% 0px' })
    targets.forEach((t) => spy.observe(t))
  }
}

// ---------- Interactive motion (home page) ----------
if (!reduceMotion) {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

  // Focus stage: as the tall section scrolls under its pinned stage, themes stack in one by one.
  const focus = document.querySelector('[data-focus]')
  const focusItems = focus ? [...focus.querySelectorAll('.focus-item')] : []
  const focusDots = focus ? [...focus.querySelectorAll('.focus-dots li')] : []
  if (focus && focusItems.length) focus.classList.add('is-live')

  // Rows of tiles and the floating photos respond to scroll and pointer.
  const tiles = document.querySelector('[data-tiles]')
  const float = document.querySelector('[data-float]')
  const deck = document.querySelector('[data-deck]')

  let ticking = false
  const update = () => {
    ticking = false
    const vh = window.innerHeight
    if (focus && focusItems.length) {
      const r = focus.getBoundingClientRect()
      const p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1)
      const n = Math.min(focusItems.length, Math.floor(p * focusItems.length * 1.15 + 1))
      focusItems.forEach((li, i) => { li.classList.toggle('on', i < n); li.classList.toggle('current', i === n - 1) })
      focusDots.forEach((d, i) => d.classList.toggle('on', i < n))
    }
    if (tiles) {
      const r = tiles.getBoundingClientRect()
      tiles.style.setProperty('--sp', clamp((vh / 2 - (r.top + r.height / 2)) / vh, -1, 1).toFixed(3))
    }
    if (float) {
      const r = float.getBoundingClientRect()
      float.style.setProperty('--sy', clamp(((r.top + r.height / 2) - vh / 2) / vh, -1, 1).toFixed(3))
    }
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  update()

  // Pointer parallax on the tile field and the photo band.
  if (finePointer) {
    ;[tiles, float].forEach((el) => {
      if (!el) return
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
        el.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
      })
      el.addEventListener('pointerleave', () => { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0) })
    })

    // Cards carry a soft glow that follows the pointer.
    document.addEventListener('pointermove', (e) => {
      const c = e.target.closest && e.target.closest('.card')
      if (!c) return
      const r = c.getBoundingClientRect()
      c.style.setProperty('--gx', `${e.clientX - r.left}px`)
      c.style.setProperty('--gy', `${e.clientY - r.top}px`)
    }, { passive: true })

    // Hero buttons lean gently towards the pointer.
    document.querySelectorAll('.hero-links .btn').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect()
        b.style.setProperty('--bx', `${((e.clientX - r.left) / r.width - 0.5) * 10}px`)
        b.style.setProperty('--by', `${((e.clientY - r.top) / r.height - 0.5) * 8}px`)
      })
      b.addEventListener('pointerleave', () => { b.style.setProperty('--bx', '0px'); b.style.setProperty('--by', '0px') })
    })
  }

  // One-time entrances: the deck fans open, panels and photos arrive, content rises in.
  if ('IntersectionObserver' in window) {
    const once = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        e.target.classList.add(e.target === deck ? 'open' : 'in')
        once.unobserve(e.target)
      })
    }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' })
    ;[tiles, float, deck].forEach((el) => el && once.observe(el))

    const groups = ['.projects-grid .card', '.timeline-item', '.skills > div', '.section .cards:not(.projects-grid) > .card', '.pub']
    groups.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--rv', i % 3); once.observe(el) })
    })
    document.querySelectorAll('main .section-title').forEach((el) => { el.classList.add('rv'); once.observe(el) })
  } else {
    if (deck) deck.classList.add('open')
    ;[tiles, float].forEach((el) => el && el.classList.add('in'))
  }
}

// ---------- Album interaction ----------
{
  // Album index: the stream of prints shifts with the scroll.
  const stream = document.querySelector('[data-stream]')
  if (stream && !reduceMotion) {
    let tick = false
    const upd = () => {
      tick = false
      const r = stream.getBoundingClientRect()
      stream.style.setProperty('--sp', Math.max(-1, Math.min(1, (innerHeight / 2 - (r.top + r.height / 2)) / innerHeight)).toFixed(3))
    }
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd) } }, { passive: true })
    upd()
  }

  // Album page: three ways to look at the photos.
  const wall = document.querySelector('.ex-wall[data-mode]')
  const bar = document.querySelector('[data-viewbar]')
  if (wall && bar) {
    bar.hidden = false
    const list = wall.querySelector('.jg')
    const items = [...wall.querySelectorAll('.jg-item')]
    const hint = bar.querySelector('.ex-hint')
    const shuffleBtn = bar.querySelector('[data-shuffle]')
    let mode = 'wall'

    // Wall: prints rise in as they come into view.
    if (!reduceMotion && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -6% 0px' })
      items.forEach((li, i) => { li.classList.add('rv'); li.style.setProperty('--rv', i % 4); io.observe(li) })
    }

    // Table: scatter the prints in a loose grid with a little randomness.
    const scatter = () => {
      const W = list.clientWidth
      const cols = Math.max(2, Math.round(W / 300))
      const cell = W / cols
      let y = [...Array(cols)].map(() => 0)
      items.forEach((li) => {
        const ar = parseFloat(li.style.getPropertyValue('--ar')) || 1.4
        const w = Math.min(cell * 0.95, cell * (ar >= 1 ? 0.86 : 0.66)) * (0.88 + Math.random() * 0.2)
        const h = w / ar + 40
        const c = y.indexOf(Math.min(...y))
        const x = c * cell + (cell - w) / 2 + (Math.random() - 0.5) * cell * 0.3
        const top = y[c] + (Math.random() - 0.3) * 30
        y[c] += h * (W < 640 ? 0.96 : 0.86)
        li.style.setProperty('--w', `${w}px`)
        li.style.setProperty('--x', `${Math.max(0, Math.min(W - w, x))}px`)
        li.style.setProperty('--y', `${Math.max(0, top)}px`)
        li.style.setProperty('--r', `${((Math.random() - 0.5) * 14).toFixed(1)}deg`)
      })
      list.style.setProperty('--table-h', `${Math.max(...y) + 120}px`)
    }

    // Move between layouts by animating each print from where it was (FLIP).
    const flip = (change) => {
      const before = items.map((li) => li.getBoundingClientRect())
      change()
      if (reduceMotion) return
      items.forEach((li, i) => {
        const a = before[i], b = li.getBoundingClientRect()
        if (!b.width || !a.width) return
        if (b.bottom < -200 || b.top > innerHeight + 200) return
        li.animate([
          { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width})`, transformOrigin: '0 0' },
          { transform: 'none', transformOrigin: '0 0' }
        ], { duration: 750 + (i % 6) * 40, easing: 'cubic-bezier(.34, 1.3, .64, 1)' })
      })
    }

    const film = () => {
      const mid = innerWidth / 2
      items.forEach((li) => {
        const r = li.getBoundingClientRect()
        const d = Math.abs(r.left + r.width / 2 - mid) / (r.width * 0.9 + 1)
        li.style.setProperty('--f', Math.max(0, 1 - d).toFixed(3))
      })
    }
    list.addEventListener('scroll', () => { if (mode === 'film') requestAnimationFrame(film) }, { passive: true })

    const setMode = (m) => {
      if (m === mode) return
      const keep = wall.getBoundingClientRect().top
      flip(() => {
        mode = m
        wall.dataset.mode = m
        items.forEach((li) => { li.classList.add('in') })
        if (m === 'table') scatter()
        if (m !== 'table') items.forEach((li) => ['--w', '--x', '--y', '--r'].forEach((p) => li.style.removeProperty(p)))
        if (m === 'film') { list.scrollLeft = 0; film() }
      })
      // Keep the photos where the visitor was looking.
      scrollBy(0, wall.getBoundingClientRect().top - keep)
      bar.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === m)))
      hint.textContent = hint.dataset[`hint${m[0].toUpperCase()}${m.slice(1)}`] || ''
      shuffleBtn.hidden = m !== 'table'
    }
    bar.addEventListener('click', (e) => { const b = e.target.closest('[data-mode]'); if (b) setMode(b.dataset.mode) })
    shuffleBtn.addEventListener('click', () => flip(scatter))
    addEventListener('resize', () => { if (mode === 'table') scatter(); if (mode === 'film') film() })
    document.addEventListener('keydown', (e) => {
      if (mode !== 'film' || document.querySelector('.lightbox[open]')) return
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      const cur = items.reduce((best, li) => (parseFloat(li.style.getPropertyValue('--f')) > parseFloat(best.style.getPropertyValue('--f') || 0) ? li : best), items[0])
      const next = items[items.indexOf(cur) + (e.key === 'ArrowRight' ? 1 : -1)]
      if (next) next.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' })
    })

    // Dragging prints on the table; a drag never counts as a click.
    let drag = null
    let topZ = 10
    list.addEventListener('pointerdown', (e) => {
      if (mode !== 'table' || e.button !== 0) return
      const li = e.target.closest('.jg-item')
      if (!li) return
      drag = { li, x0: e.clientX, y0: e.clientY, x: parseFloat(li.style.getPropertyValue('--x')), y: parseFloat(li.style.getPropertyValue('--y')), moved: false }
      li.style.zIndex = ++topZ
    })
    list.addEventListener('pointermove', (e) => {
      if (!drag) return
      const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0
      if (!drag.moved && Math.hypot(dx, dy) < 6) return
      if (!drag.moved) drag.li.setPointerCapture(e.pointerId)
      drag.moved = true
      drag.li.classList.add('dragging')
      drag.li.style.setProperty('--x', `${drag.x + dx}px`)
      drag.li.style.setProperty('--y', `${Math.max(0, drag.y + dy)}px`)
    })
    const end = () => {
      if (!drag) return
      if (drag.moved) {
        const ph = drag.li.querySelector('.photo')
        ph.dataset.dragged = '1'
        setTimeout(() => { ph.dataset.dragged = '' }, 60)
        drag.li.style.setProperty('--r', `${((Math.random() - 0.5) * 10).toFixed(1)}deg`)
      }
      drag.li.classList.remove('dragging')
      drag = null
    }
    list.addEventListener('pointerup', end)
    list.addEventListener('pointercancel', end)
  }
}

// Record app download clicks as GA4 events (gtag exists only on production builds).
document.addEventListener('click', function (e) {
  var a = e.target && e.target.closest ? e.target.closest('a.app-download') : null;
  if (a && typeof window.gtag === 'function') {
    window.gtag('event', 'app_download', {
      app_file: a.getAttribute('data-app') || '',
      link_url: a.href
    });
  }
});
