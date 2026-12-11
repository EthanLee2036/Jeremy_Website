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
        <li v-for="item in group.items" :key="item.date + item.title" class="news-item">
          <div class="news-meta">
            <span class="tag">{{ item.type }}</span>
            <span class="news-date">{{ item.dateLabel }}</span>
          </div>
          <div class="news-body">
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
            <component
              :is="isInternal(item.link) ? 'router-link' : 'a'"
              v-if="item.link"
              v-bind="linkAttrs(item.link)"
              class="news-link"
            >{{ item.linkLabel || 'Read more' }}</component>
          </div>
        </li>
      </ul>
    </section>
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
      selectedType: 'All'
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
    // Links to this site start with '/', so they stay in the same tab
    isInternal(link) {
      return typeof link === 'string' && link.startsWith('/')
    },
    linkAttrs(link) {
      return this.isInternal(link) ? { to: link } : { href: link, target: '_blank', rel: 'noopener' }
    }
  },
  mounted() {
    document.title = 'News | VALUE Lab'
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
  grid-template-columns: 170px minmax(0, 1fr);
  gap: 20px;
  padding: 18px 0;
  border-top: 1px solid #e6ebf1;
}

.news-item:first-child {
  border-top: none;
  padding-top: 8px;
}

.news-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  padding-top: 2px;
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

/* ---------- Responsive ---------- */
@media (max-width: 640px) {
  .card {
    padding: 24px 20px;
  }

  h1 {
    font-size: 1.75em;
  }

  .news-item {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .news-meta {
    flex-direction: row;
    align-items: center;
    gap: 10px;
  }
}
</style>
