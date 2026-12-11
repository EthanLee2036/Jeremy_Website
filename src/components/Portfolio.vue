<template>
  <div class="container portfolio">
    <!-- Introduction -->
    <section class="card page-head">
      <p class="eyebrow">Research outputs</p>
      <h1>Portfolio Overview</h1>
      <p class="lead">
        Welcome to the VALUE Lab portfolio. Here you can explore our research outputs,
        including peer-reviewed publications, conference presentations, and ongoing projects
        that showcase our commitment to advancing health economics and outcomes research.
      </p>
    </section>

    <!-- Publications and presentations -->
    <div class="portfolio-grid">
      <section v-for="item in portfolioItems" :key="item.title" class="card portfolio-card">
        <span class="card-icon" aria-hidden="true">{{ item.icon }}</span>
        <h2>{{ item.title }}</h2>
        <p class="card-text">{{ item.description }}</p>
        <p class="stat"><strong>{{ item.count }}</strong> {{ item.label }}</p>
        <router-link :to="item.link" class="card-button">View {{ item.title }}</router-link>
      </section>
    </div>

    <!-- Research impact -->
    <section class="card">
      <h2>Research Impact</h2>
      <div class="metrics">
        <div v-for="metric in researchMetrics" :key="metric.label" class="metric">
          <span class="metric-value">{{ metric.value }}</span>
          <span class="metric-label">{{ metric.label }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Portfolio',
  data() {
    return {
      portfolioItems: [
        {
          title: 'Publications',
          description: 'Peer-reviewed articles in high-impact journals focusing on health economics and outcomes research.',
          icon: '📄',
          count: '60+',
          label: 'peer-reviewed articles',
          link: '/publications'
        },
        {
          title: 'Presentations',
          description: 'Conference presentations, invited talks, and poster sessions at international venues.',
          icon: '🎤',
          count: '50+',
          label: 'presentations',
          link: '/presentations'
        }
      ],
      researchMetrics: [
        { value: 'SGD 1.14M+', label: 'Research Funding Secured' },
        { value: '60+', label: 'Peer-Reviewed Publications' },
        { value: '3', label: 'Professional Organizations' },
        { value: '10+', label: 'Countries Presented In' }
      ]
    }
  },
  mounted() {
    document.title = 'Portfolio | VALUE Lab'
  }
}
</script>

<style scoped>
/* ---------- Page layout: same 1080px width and cards as the Home, Research Themes and Team pages ---------- */
.container.portfolio {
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
  margin: 0 0 12px;
  font-size: 2.1em;
  line-height: 1.2;
  font-weight: 800;
  color: var(--primary-blue, #154c79);
  text-align: left;
}

h2 {
  margin: 0 0 16px;
  padding: 0;
  border: none;
  font-size: 1.25em;
  font-weight: 800;
  color: var(--primary-blue, #154c79);
  text-align: left;
}

.lead {
  margin: 0;
  font-size: 1.05em;
  line-height: 1.7;
  color: #3d4b5c;
}

/* ---------- Publications and presentations ---------- */
.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.portfolio-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.card-icon {
  font-size: 2em;
  line-height: 1;
  margin-bottom: 14px;
}

.portfolio-card h2 {
  margin-bottom: 8px;
}

.card-text {
  margin: 0 0 16px;
  line-height: 1.6;
  color: #3d4b5c;
}

.stat {
  margin: auto 0 20px;
  color: #4a5a6c;
}

.stat strong {
  margin-right: 4px;
  font-size: 1.6em;
  font-weight: 800;
  color: #9a4a1c;
}

.card-button {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 22px;
  border-radius: 999px;
  background: var(--primary-blue, #154c79);
  color: #ffffff;
  font-size: 0.95em;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.2s;
}

.card-button:hover {
  background: #0e3557;
  color: #ffffff;
}

/* ---------- Metrics ---------- */
.metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.metric {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 18px 20px;
  border-radius: 12px;
  background: #f4f7fb;
}

.metric-value {
  font-size: 1.7em;
  font-weight: 800;
  line-height: 1.2;
  color: var(--primary-blue, #154c79);
}

.metric-label {
  font-size: 0.92em;
  line-height: 1.4;
  color: #4a5a6c;
}

/* ---------- Responsive ---------- */
@media (max-width: 860px) {
  .metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .card {
    padding: 24px 20px;
  }

  h1 {
    font-size: 1.75em;
  }

  .portfolio-grid {
    grid-template-columns: 1fr;
  }
}
</style>
