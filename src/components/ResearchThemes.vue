// components/ResearchThemes.vue
<template>
  <div class="container research">
    <!-- Overview -->
    <section class="card intro">
      <p class="eyebrow">Research overview</p>
      <h1>Measuring and valuing health to inform equitable healthcare decisions</h1>
      <p class="lead">
        VALUE Lab studies how measurement, valuation and modelling choices shape estimates of health benefit,
        health inequality and resource allocation. The work rests on three methodological pillars and is applied
        in two areas aligned with NUS Nursing's research priorities: chronic illness and long-term care, and
        women's and children's health.
      </p>
      <ul class="jump-links" aria-label="Research pillars">
        <li v-for="pillar in pillars" :key="pillar.id">
          <a :href="'#' + pillar.id"><span>{{ pillar.number }}</span>{{ pillar.title }}</a>
        </li>
      </ul>
    </section>

    <!-- Pillars -->
    <section
      v-for="pillar in pillars"
      :key="pillar.id"
      :id="pillar.id"
      class="card pillar"
    >
      <header class="pillar-head">
        <span class="pillar-number">{{ pillar.number }}</span>
        <div>
          <p class="pillar-kicker">Research focus {{ pillar.index }}</p>
          <h2>{{ pillar.title }}</h2>
        </div>
      </header>

      <div class="pillar-body">
        <p class="pillar-description">{{ pillar.description }}</p>
        <p class="pillar-methods"><strong>Methods:</strong> {{ pillar.methods }}</p>

        <div class="pillar-lists">
          <div>
            <h3>Selected projects</h3>
            <ul class="item-list">
              <li v-for="project in pillar.projects" :key="project.title">
                <span class="item-title">{{ project.title }}</span>
                <span class="item-meta">{{ project.meta }}</span>
              </li>
            </ul>
          </div>
          <div>
            <h3>Selected publications</h3>
            <ul class="item-list">
              <li v-for="pub in pillar.publications" :key="pub.doi">
                <a class="item-title" :href="pub.doi" target="_blank" rel="noopener noreferrer">{{ pub.title }}</a>
                <span class="item-meta">{{ pub.journal }}, {{ pub.year }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Applied areas -->
    <section class="card applied">
      <h2>Where the work is applied</h2>
      <div class="applied-grid">
        <div v-for="area in appliedAreas" :key="area.title" class="applied-area">
          <h3>{{ area.title }}</h3>
          <p>{{ area.text }}</p>
        </div>
      </div>
      <p class="more-links">
        <router-link to="/publications">Browse all publications</router-link>
        <router-link to="/presentations">See presentations</router-link>
      </p>
    </section>
  </div>
</template>

<script>
export default {
  name: 'ResearchThemes',
  data() {
    return {
      pillars: [
        {
          id: 'measurement',
          index: 1,
          number: '01',
          title: 'Health measurement and patient-reported outcomes',
          description: "How well do instruments such as the EQ-5D, EQ-5D-Y and EQ-TIPS capture what matters to patients, and do scores mean the same thing across populations, ages and settings? This work tests the measurement properties of patient-reported outcome measures, examines how design choices such as recall periods and administration order shape responses, asks whether common measures understate health inequality, and builds population norms and minimally important differences that make scores easier to interpret.",
          methods: 'psychometrics, population health analysis and mixed methods',
          projects: [
            { title: 'Project RECALL: how recall periods affect measurement of health, wellbeing and quality of life', meta: '2026 · Principal Investigator · EuroQol Research Foundation' },
            { title: 'Project UNVEIL: socioeconomic gradients in EQ VAS, response heterogeneity and health inequality underestimation', meta: '2026 · Principal Investigator · EuroQol Research Foundation' },
            { title: 'Psychometric evaluation of EQ-TIPS and EQ-5D-Y in Malaysian children with autism spectrum disorder', meta: '2026 · Co-Principal Investigator · EuroQol Research Foundation' }
          ],
          publications: [
            { title: 'Administration-order effects in head-to-head comparisons of the EQ-5D-3L and EQ-5D-5L descriptive systems: evidence from a randomised general-population panel in Great Britain', journal: 'Quality of Life Research', year: 2026, doi: 'https://doi.org/10.1007/s11136-026-04419-1' },
            { title: 'Head-to-head comparisons of the distributional characteristics and measurement properties of the three-level and five-level versions of the EQ-5D-Y: a systematic review', journal: 'Value in Health', year: 2025, doi: 'https://doi.org/10.1016/j.jval.2025.03.020' },
            { title: 'Systematic review reveals that EQ-5D minimally important differences vary with treatment type and may decrease with increasing baseline score', journal: 'Journal of Clinical Epidemiology', year: 2024, doi: 'https://doi.org/10.1016/j.jclinepi.2024.111487' }
          ]
        },
        {
          id: 'valuation',
          index: 2,
          number: '02',
          title: 'Health-state preference valuation and health utilities',
          description: "Health utilities turn descriptions of health into the values behind quality-adjusted life years. This pillar studies how those values are elicited and modelled, and how valuation choices change the conclusions drawn from them. Current work includes value sets for the AP-7D in Singapore and Thailand, a comparison of value sets across multi-attribute utility instruments, and the first steps towards valuing young children's health with the EQ-TIPS.",
          methods: 'discrete choice experiments and time trade-off valuation',
          projects: [
            { title: 'Feasibility of the EQ-TIPS latent-scale discrete choice experiment in the UK and Singapore', meta: '2026 · Principal Investigator · EuroQol Research Foundation' },
            { title: 'Evaluating value sets for multi-attribute utility instruments', meta: '2025 · Principal Investigator · EuroQol Research Foundation' },
            { title: 'AP-7D value sets for Singapore and Thailand, with NUS Public Health, ACE, HITAP and C2H', meta: 'Ongoing · First author' }
          ],
          publications: [
            { title: 'Combining caregiving and multimorbidity utility decrements in economic evaluation: evidence of additivity from 67,178 adults across 15 countries', journal: 'PharmacoEconomics', year: 2026, doi: 'https://doi.org/10.1007/s40273-026-01688-z' },
            { title: 'Who prefers death to life in composite time trade-off interviews, and why? A mixed-methods study among Asians in Singapore', journal: 'The Patient', year: 2026, doi: 'https://doi.org/10.1007/s40271-025-00777-z' },
            { title: 'Developing an EQ-5D-5L value set for Singapore', journal: 'PharmacoEconomics', year: 2025, doi: 'https://doi.org/10.1007/s40273-025-01519-7' }
          ]
        },
        {
          id: 'economic-evaluation',
          index: 3,
          number: '03',
          title: 'Economic evaluation and health technology assessment',
          description: "The third pillar follows measurement and valuation through to decisions. It covers trial-based and model-based economic evaluation, systematic reviews of economic evidence, and the use of EQ-5D data in Singapore's health system, including work on embedding the EQ-5D into appropriate and value-based care and on what reference-case choices mean for the results health technology assessment relies on.",
          methods: 'cost-effectiveness analysis and decision-analytic modelling',
          projects: [
            { title: "Embedding EQ-5D into Singapore's Appropriate and Value-Based Care", meta: '2026 · Co-Principal Investigator · EuroQol Research Foundation' },
            { title: 'Healthier SG: enrolment and initial effectiveness from the target population perspective', meta: '2026 · Co-Investigator · NMRC, Singapore' },
            { title: 'AI-CRESTAL: multi-centre randomised controlled trial of smartphone-enabled cardiac rehabilitation', meta: '2026 · Co-Investigator · NMRC, Singapore' }
          ],
          publications: [
            { title: 'Economic evaluations of hypertension interventions in pregnancy lack standardization: results of a systematic review', journal: 'Value in Health', year: 2026, doi: 'https://doi.org/10.1016/j.jval.2026.06.025' },
            { title: 'EQ-5D population norms for England: comparing the UK and England EQ-5D-5L value sets, the former NICE reference-case mapping and the crosswalk', journal: 'Quality of Life Research', year: 2026, doi: 'https://doi.org/10.1007/s11136-026-04417-3' },
            { title: 'Patient decision support interventions for candidates considering elective surgeries: a systematic review and meta-analysis', journal: 'International Journal of Surgery', year: 2023, doi: 'https://doi.org/10.1097/JS9.0000000000000302' }
          ]
        }
      ],
      appliedAreas: [
        {
          title: 'Chronic illness and long-term care',
          text: 'Outcomes and recovery after spine and knee surgery, cardiac rehabilitation, primary care and population health programmes such as Healthier SG, with patient-reported outcomes used to support shared decision-making.'
        },
        {
          title: "Women's and children's health",
          text: 'Measuring health in infants, children and adolescents with the EQ-TIPS and EQ-5D-Y, including children with autism and in low-resource settings, and economic evidence for the care of hypertension in pregnancy.'
        }
      ]
    }
  }
}
</script>

<style scoped>
/* ---------- Page layout ---------- */
.container.research {
  width: min(1080px, calc(100% - 48px));
  max-width: none;
  margin: 16px auto 0;
  background: transparent;
  box-shadow: none;
  padding: 8px 0 24px;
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

/* ---------- Overview ---------- */
.eyebrow {
  margin: 0 0 10px;
  font-size: 0.8em;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #9a4a1c;
}

.intro h1 {
  margin: 0 0 14px;
  font-size: 2.1em;
  line-height: 1.2;
  font-weight: 800;
  color: var(--primary-blue);
  text-align: left;
}

.lead {
  margin: 0;
  font-size: 1.08em;
  line-height: 1.7;
  color: #3d4b5c;
}

.jump-links {
  list-style: none;
  margin: 22px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.jump-links a {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  height: 100%;
  box-sizing: border-box;
  min-height: 44px;
  padding: 12px 16px;
  line-height: 1.35;
  border-radius: 10px;
  background: #f1f4f8;
  color: var(--primary-blue);
  font-size: 0.92em;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s;
}

.jump-links a:hover {
  background: #e2e9f1;
}

.jump-links span {
  font-weight: 800;
  color: #9a4a1c;
}

/* ---------- Pillars ---------- */
.pillar {
  padding: 0;
  overflow: hidden;
  scroll-margin-top: 96px;
}

.pillar-head {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 22px 36px;
  background: var(--primary-blue);
  color: #ffffff;
}

.pillar-number {
  font-size: 2.2em;
  font-weight: 800;
  line-height: 1;
  color: #ffb27a;
}

.pillar-kicker {
  margin: 0 0 4px;
  font-size: 0.78em;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #c9d8e8;
}

.pillar-head h2 {
  margin: 0;
  padding: 0;
  border: none;
  font-size: 1.35em;
  line-height: 1.3;
  font-weight: 700;
  color: #ffffff;
}

.pillar-body {
  padding: 28px 36px 32px;
}

.pillar-description {
  margin: 0;
  line-height: 1.7;
  color: #3d4b5c;
}

.pillar-methods {
  margin: 12px 0 0;
  font-size: 0.95em;
  color: #4a5a6c;
}

.pillar-methods strong {
  color: #1b2a3a;
}

.pillar-lists {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #e6ebf1;
}

.pillar-lists h3,
.applied h3 {
  margin: 0 0 14px;
  font-size: 0.8em;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #5b6b7c;
}

.item-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.item-list li {
  display: flex;
  flex-direction: column;
  gap: 3px;
  line-height: 1.45;
}

.item-title {
  color: #1b2a3a;
  font-weight: 600;
  font-size: 0.97em;
}

a.item-title {
  color: var(--primary-blue);
  text-decoration: none;
}

a.item-title:hover {
  text-decoration: underline;
}

.item-meta {
  font-size: 0.86em;
  color: #5b6b7c;
}

/* ---------- Applied areas ---------- */
.applied h2 {
  margin: 0 0 18px;
  padding: 0;
  border: none;
  font-size: 1.25em;
  font-weight: 800;
  color: var(--primary-blue);
}

.applied-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.applied-area {
  padding: 20px 22px;
  border-radius: 12px;
  background: #f1f4f8;
}

.applied-area h3 {
  margin-bottom: 8px;
  color: #9a4a1c;
}

.applied-area p {
  margin: 0;
  line-height: 1.6;
  color: #3d4b5c;
}

.more-links {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin: 22px 0 0;
}

.more-links a {
  color: var(--primary-blue);
  font-weight: 700;
  text-decoration: none;
}

.more-links a::after {
  content: ' \2192';
}

.more-links a:hover {
  text-decoration: underline;
}

/* ---------- Responsive ---------- */
@media (max-width: 768px) {
  .card {
    padding: 22px;
  }

  .pillar {
    padding: 0;
  }

  .pillar-head {
    padding: 18px 22px;
    gap: 14px;
  }

  .pillar-body {
    padding: 22px;
  }

  .intro h1 {
    font-size: 1.6em;
  }

  .pillar-lists,
  .applied-grid,
  .jump-links {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
</style>
