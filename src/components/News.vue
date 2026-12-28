<template>
  <div class="container news">
    <!-- Heading and type filter -->
    <section class="card page-head">
      <p class="eyebrow">VALUE Lab</p>
      <h1>News</h1>
      <p class="lead">New papers, grants, talks, awards and people from the lab.</p>
      <div v-if="types.length > 2" class="filters" role="group" aria-label="Show news by type">
        <button
          v-for="t in types"
          :key="t"
          type="button"
          class="chip"
          :class="{ active: selectedType === t }"
          :aria-pressed="selectedType === t"
          @click="selectedType = t"
        >{{ t }}</button>
      </div>
    </section>

    <section v-if="!groupedNews.length" class="card">
      <p class="empty">No news of this type yet.</p>
    </section>

    <!-- One card for each year, newest first -->
    <section v-for="group in groupedNews" :key="group.year" class="card">
      <h2 class="year-heading">{{ group.year }}</h2>
      <ul class="news-list">
        <li v-for="item in group.items" :key="item.date + item.title" :id="itemId(item)" class="news-item" :class="{ 'has-image': hasImage(item), 'is-target': target === itemId(item) }">
          <div v-if="hasImage(item)" class="news-figure">
          <button
            type="button"
            class="news-thumb"
            :aria-label="'Open picture full size: ' + (item.imageAlt || item.title)"
            @click="openImage(item)"
          >
            <img
              :src="item.image"
              :alt="item.imageAlt || ''"
              :style="{ objectPosition: item.imagePosition || 'center' }"
              loading="lazy"
              @error="markBroken(item.image)"
            />
            <span class="zoom" aria-hidden="true">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5M11 8.5v5M8.5 11h5" /></svg>
            </span>
          </button>
          <p v-if="item.imageCredit" class="credit"><template v-for="(part, i) in creditParts(item)" :key="i"><a v-if="part.link" :href="item.imageCreditLink" target="_blank" rel="noopener">{{ part.text }}</a><template v-else>{{ part.text }}</template></template></p>
          </div>
          <div class="news-body">
            <div class="news-meta">
              <span class="tag">{{ item.type }}</span>
              <span class="news-date">{{ item.dateLabel }}</span>
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
            <component
              :is="isInternal(item.link) ? 'router-link' : 'a'"
              v-if="item.link"
              v-bind="linkAttrs(item.link)"
              class="news-link"
            >{{ item.linkLabel || 'Read more' }}</component>
            <div class="share">
              <span class="share-label">Share</span>
              <button v-if="nativeShare" type="button" class="share-btn" @click="shareNative(item)">Share…</button>
              <template v-else>
                <a class="share-btn" :href="linkedinUrl(item)" target="_blank" rel="noopener">LinkedIn</a>
                <a class="share-btn" :href="whatsappUrl(item)" target="_blank" rel="noopener">WhatsApp</a>
                <a class="share-btn" :href="emailUrl(item)">Email</a>
              </template>
              <button type="button" class="share-btn" @click="copyLink(item)">{{ copied === itemId(item) ? 'Link copied' : 'Copy link' }}</button>
            </div>
          </div>
        </li>
      </ul>
    </section>

    <!-- Full-size picture, opened from a thumbnail -->
    <teleport to="body">
      <div v-if="viewer" class="news-lightbox" role="dialog" aria-modal="true" :aria-label="viewer.imageAlt || viewer.title" @click.self="closeImage">
        <button ref="closeBtn" type="button" class="lightbox-close" aria-label="Close picture" @click="closeImage">×</button>
        <figure>
          <img :src="viewer.image" :alt="viewer.imageAlt || ''" />
          <figcaption>
            {{ viewer.title }}
            <span v-if="viewer.imageCredit" class="credit"><template v-for="(part, i) in creditParts(viewer)" :key="i"><a v-if="part.link" :href="viewer.imageCreditLink" target="_blank" rel="noopener">{{ part.text }}</a><template v-else>{{ part.text }}</template></template></span>
          </figcaption>
        </figure>
      </div>
    </teleport>
  </div>
</template>

<script>
import newsItems from '../data/news.js'

export default {
  name: 'News',
  data() {
    return {
      // The list itself is in src/data/news.js, shared with the Home page
      newsItems,
      selectedType: 'All',
      // The item whose picture is open full size, if any
      viewer: null,
      // Pictures that failed to load are hidden instead of showing a broken image
      broken: {},
      // Sharing: the item opened from a shared link, the item whose link was just copied,
      // and whether to show the phone's own share menu
      target: '',
      copied: '',
      nativeShare: false
    }
  },
  computed: {
    // Filter buttons appear only for types that have news, in this order
    types() {
      const order = ['Publication', 'Grant', 'Talk', 'Award', 'Team']
      return ['All', ...order.filter(t => this.newsItems.some(item => item.type === t))]
    },
    // Newest first, filtered by type, then split into years
    groupedNews() {
      const sorted = [...this.newsItems]
        .filter(item => this.selectedType === 'All' || item.type === this.selectedType)
        .sort((a, b) => b.date.localeCompare(a.date))
      const groups = []
      sorted.forEach(item => {
        const year = item.date.slice(0, 4)
        let group = groups[groups.length - 1]
        if (!group || group.year !== year) {
          group = { year, items: [] }
          groups.push(group)
        }
        group.items.push(item)
      })
      return groups
    }
  },
  methods: {
    // Each news item's own address, e.g. /news#2026-12-27-value-lab-year-end-retreat
    itemId(item) {
      return item.date + '-' + item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
    },
    itemUrl(item) {
      return window.location.origin + '/news#' + this.itemId(item)
    },
    linkedinUrl(item) {
      return 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(this.itemUrl(item))
    },
    whatsappUrl(item) {
      return 'https://wa.me/?text=' + encodeURIComponent(item.title + ' ' + this.itemUrl(item))
    },
    emailUrl(item) {
      return 'mailto:?subject=' + encodeURIComponent(item.title + ' | VALUE Lab') + '&body=' + encodeURIComponent(item.text + '\n\n' + this.itemUrl(item))
    },
    // On phones: the phone's own share menu (WhatsApp, WeChat, Telegram and so on)
    shareNative(item) {
      navigator.share({ title: item.title, text: item.title, url: this.itemUrl(item) }).catch(() => {})
    },
    copyLink(item) {
      const url = this.itemUrl(item)
      const done = () => {
        this.copied = this.itemId(item)
        clearTimeout(this.copyTimer)
        this.copyTimer = setTimeout(() => { this.copied = '' }, 2000)
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done).catch(() => this.copyFallback(url, done))
      } else {
        this.copyFallback(url, done)
      }
    },
    copyFallback(url, done) {
      const box = document.createElement('textarea')
      box.value = url
      box.setAttribute('readonly', '')
      box.style.position = 'fixed'
      box.style.opacity = '0'
      document.body.appendChild(box)
      box.select()
      try { if (document.execCommand('copy')) done() } catch (e) { /* copying is not available here */ }
      document.body.removeChild(box)
    },
    // Opened from a shared link: scroll to that item and highlight it for a moment
    showTarget() {
      const id = decodeURIComponent(window.location.hash.slice(1))
      const el = id && document.getElementById(id)
      if (!el) return
      el.scrollIntoView({ block: 'center' })
      this.target = id
      clearTimeout(this.targetTimer)
      this.targetTimer = setTimeout(() => { this.target = '' }, 2500)
    },
    // Splits a picture credit so only the words in imageCreditLinkText become the link.
    // With no imageCreditLinkText the whole credit is the link; with no imageCreditLink there is no link.
    creditParts(item) {
      const text = item.imageCredit || ''
      if (!item.imageCreditLink) return [{ text, link: false }]
      const word = item.imageCreditLinkText
      const at = word ? text.indexOf(word) : -1
      if (at < 0) return [{ text, link: true }]
      return [
        { text: text.slice(0, at), link: false },
        { text: word, link: true },
        { text: text.slice(at + word.length), link: false }
      ].filter(part => part.text)
    },
    // Links to this site start with '/', so they stay in the same tab
    isInternal(link) {
      return typeof link === 'string' && link.startsWith('/')
    },
    linkAttrs(link) {
      return this.isInternal(link) ? { to: link } : { href: link, target: '_blank', rel: 'noopener' }
    },
    hasImage(item) {
      return !!item.image && !this.broken[item.image]
    },
    markBroken(src) {
      this.broken = { ...this.broken, [src]: true }
    },
    openImage(item) {
      this.lastFocus = document.activeElement
      this.viewer = item
      document.body.style.overflow = 'hidden'
      this.$nextTick(() => this.$refs.closeBtn && this.$refs.closeBtn.focus())
    },
    closeImage() {
      this.viewer = null
      document.body.style.overflow = ''
      if (this.lastFocus && this.lastFocus.focus) this.lastFocus.focus()
    },
    onKey(e) {
      if (e.key === 'Escape' && this.viewer) this.closeImage()
    }
  },
  mounted() {
    document.title = 'News | VALUE Lab'
    window.addEventListener('keydown', this.onKey)
    this.nativeShare = !!navigator.share && window.matchMedia('(pointer: coarse)').matches
    setTimeout(this.showTarget, 200)
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onKey)
    document.body.style.overflow = ''
    clearTimeout(this.copyTimer)
    clearTimeout(this.targetTimer)
  }
}
</script>

<style scoped>
/* ---------- Page layout: same 1080px width and cards as the other pages ---------- */
.container.news {
  width: min(1080px, calc(100% - 48px));
  max-width: none;
  box-sizing: border-box;
  padding: 0 0 24px;
  background: transparent;
  box-shadow: none;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.card {
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 1px 3px rgba(21, 76, 121, 0.08), 0 4px 16px rgba(21, 76, 121, 0.06);
  padding: 32px 36px;
}

.eyebrow {
  margin: 0 0 8px;
  font-size: 0.8em;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #9a4a1c;
}

h1 {
  margin: 0 0 8px;
  font-size: 2.1em;
  line-height: 1.2;
  font-weight: 800;
  color: var(--primary-blue, #154c79);
  text-align: left;
}

.lead {
  margin: 0;
  color: #4a5a6c;
}

/* ---------- Type filter ---------- */
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

.chip {
  min-height: 36px;
  padding: 0 14px;
  border: 1.5px solid #dfe5ec;
  border-radius: 999px;
  background: #f8fafc;
  font: inherit;
  font-size: 0.9em;
  font-weight: 600;
  color: var(--primary-blue, #154c79);
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s, color 0.2s;
}

.chip:hover {
  border-color: var(--primary-blue, #154c79);
}

.chip.active {
  background: var(--primary-blue, #154c79);
  border-color: var(--primary-blue, #154c79);
  color: #ffffff;
}

/* ---------- List ---------- */
.year-heading {
  margin: 0 0 8px;
  padding: 0;
  border: none;
  font-size: 1.25em;
  font-weight: 800;
  color: var(--primary-blue, #154c79);
}

.news-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.news-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
  padding: 22px 0;
  border-top: 1px solid #e6ebf1;
}

.news-item.has-image {
  grid-template-columns: 240px minmax(0, 1fr);
}

/* ---------- Picture thumbnail ---------- */
.news-thumb {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  padding: 0;
  border: none;
  border-radius: 12px;
  overflow: hidden;
  background: #e8eef5;
  cursor: zoom-in;
  align-self: start;
}

.news-thumb img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.news-thumb:hover img,
.news-thumb:focus-visible img {
  transform: scale(1.04);
}

.news-thumb:focus-visible {
  outline: 3px solid var(--primary-orange, #ffb700);
  outline-offset: 2px;
}

.zoom {
  position: absolute;
  right: 8px;
  bottom: 8px;
  width: 30px;
  height: 30px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
}

.zoom svg {
  width: 17px;
  height: 17px;
  fill: none;
  stroke: var(--primary-blue, #154c79);
  stroke-width: 2.2;
  stroke-linecap: round;
}

.news-item:first-child {
  border-top: none;
  padding-top: 8px;
}

.news-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 8px;
}

.tag {
  padding: 1px 8px;
  border-radius: 6px;
  background: #fdf0e6;
  color: #9a4a1c;
  font-size: 0.78em;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.news-date {
  font-size: 0.88em;
  font-weight: 600;
  color: #5b6b7d;
}

.news-body h3 {
  margin: 0 0 6px;
  font-size: 1.05em;
  line-height: 1.4;
  font-weight: 700;
  color: #1b2a3a;
}

.news-body p {
  margin: 0;
  line-height: 1.65;
  color: #3d4b5c;
}

.news-link {
  display: inline-block;
  margin-top: 8px;
  font-size: 0.92em;
  font-weight: 700;
  color: var(--primary-blue, #154c79);
  text-decoration: none;
}

.news-link::after {
  content: ' \2192';
}

.news-link:hover {
  text-decoration: underline;
}

.empty {
  margin: 0;
  color: #4a5a6c;
}

/* ---------- Full-size picture ---------- */
.news-lightbox {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 56px 24px 24px;
  background: rgba(10, 22, 38, 0.88);
  cursor: zoom-out;
}

.news-lightbox figure {
  margin: 0;
  max-width: min(1400px, 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  cursor: default;
}

.news-lightbox img {
  display: block;
  max-width: 100%;
  max-height: calc(100vh - 140px);
  border-radius: 10px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.45);
}

.news-lightbox figcaption {
  color: #e8eef5;
  font-size: 0.95em;
  text-align: center;
}

.lightbox-close {
  position: absolute;
  top: 14px;
  right: 18px;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
}

.lightbox-close:hover,
.lightbox-close:focus-visible {
  background: rgba(255, 255, 255, 0.28);
}

/* ---------- Responsive ---------- */
@media (max-width: 640px) {
  .card {
    padding: 24px 20px;
  }

  h1 {
    font-size: 1.75em;
  }

  .news-item,
  .news-item.has-image {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}
  /* ---------- Picture credit ---------- */
.news-figure {
  align-self: start;
  min-width: 0;
}

.credit {
  margin: 6px 2px 0;
  font-size: 0.76em;
  line-height: 1.4;
  color: #6a7889;
}

.credit a {
  color: inherit;
  text-decoration: underline;
}

.news-lightbox figcaption .credit {
  display: block;
  margin-top: 4px;
  color: #b9c6d6;
}

/* ---------- Sharing ---------- */
.share {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
}

.share-label {
  margin-right: 2px;
  font-size: 0.8em;
  font-weight: 600;
  color: #5f6d7e;
}

.share-btn {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: 0 12px;
  border: 1px solid #d6dee8;
  border-radius: 999px;
  background: #ffffff;
  color: #154c79;
  font: inherit;
  font-size: 0.8em;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
}

.share-btn:hover,
.share-btn:focus-visible {
  border-color: #154c79;
  background: #f1f5fa;
}

@media (pointer: coarse) {
  .share-btn {
    min-height: 40px;
    padding: 0 16px;
  }
}

.news-item.is-target {
  background: #fff6e0;
  box-shadow: 0 0 0 12px #fff6e0;
  border-radius: 6px;
}
</style>
