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

// Album lightbox: click a photo to view it large; arrows, swipe and Escape work too.
{
  const box = document.querySelector('.lightbox')
  const links = [...document.querySelectorAll('.photo-grid .photo, .jg .photo')]
  if (box && links.length && typeof box.showModal === 'function') {
    const img = box.querySelector('img')
    const cap = box.querySelector('figcaption')
    let at = 0
    const show = (i) => {
      at = (i + links.length) % links.length
      const a = links[at]
      img.src = a.dataset.full
      img.alt = a.querySelector('img').alt
      cap.textContent = a.dataset.caption || ''
      const count = box.querySelector('.lb-count'); if (count) count.textContent = `${at + 1} / ${links.length}`
      // Warm up the neighbours so paging feels instant.
      ;[at - 1, at + 1].forEach((j) => { const n = links[(j + links.length) % links.length]; if (n) new Image().src = n.dataset.full })
    }
    links.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); show(i); box.showModal() }))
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
      if (x0 === null) return
      const dx = e.changedTouches[0].clientX - x0
      if (Math.abs(dx) > 40) show(at + (dx < 0 ? 1 : -1))
      x0 = null
    })
    box.addEventListener('close', () => links[at].focus())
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
