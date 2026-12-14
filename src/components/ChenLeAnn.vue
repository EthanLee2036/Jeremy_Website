<template>
  <div class="container member">
    <!-- Profile header -->
    <section class="card hero">
      <div class="hero-photo">
        <img v-if="photo && !photoFailed" :src="photo" :alt="name" @error="photoFailed = true" />
        <div v-else class="initials" aria-hidden="true">{{ initials }}</div>
      </div>
      <div class="hero-text">
        <div class="top-line">
          <p class="eyebrow">VALUE Lab team</p>
          <router-link :to="teamPath" class="back-link">← All team members</router-link>
        </div>
        <h1>{{ name }} <span v-if="nameZh" class="name-zh" lang="zh-Hans">{{ nameZh }}</span></h1>
        <p v-for="r in positions" :key="r.title" class="role"><strong>{{ r.title }}</strong>, {{ r.place }}</p>
        <p class="meta">{{ qualifications }} <span class="dot" aria-hidden="true"></span> {{ field }}</p>
        <p class="lead">{{ bio }}</p>
        <p v-if="emails.length" class="contact">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
          <template v-for="(e, i) in emails" :key="e"><span v-if="i" class="sep" aria-hidden="true">·</span><a :href="'mailto:' + e">{{ e }}</a></template>
        </p>
        <ul v-if="profileLinks.length" class="profile-links">
          <li v-for="link in profileLinks" :key="link.label">
            <a :href="link.url" target="_blank" rel="noopener">{{ link.label }}</a>
          </li>
        </ul>
      </div>
    </section>

    <!-- Research areas -->
    <section class="card">
      <h2>Research areas</h2>
      <ul class="tick-list interests">
        <li v-for="item in interests" :key="item">{{ item }}</li>
      </ul>
    </section>

    <!-- Experience and education -->
    <div class="two-col">
      <section class="card">
        <h2>Experience</h2>
        <ul class="timeline">
          <li v-for="e in experience" :key="e.role + e.years">
            <span class="years">{{ e.years }}</span>
            <div>
              <strong>{{ e.role }}</strong>
              <span class="place">{{ e.place }}</span>
              <span v-if="e.note" class="note">{{ e.note }}</span>
            </div>
          </li>
        </ul>
      </section>
      <section class="card">
        <h2>Education</h2>
        <ul class="timeline">
          <li v-for="e in education" :key="e.degree">
            <span class="years">{{ e.years }}</span>
            <div>
              <strong>{{ e.degree }}</strong>
              <span class="place">{{ e.place }}</span>
              <span v-if="e.note" class="note">{{ e.note }}</span>
            </div>
          </li>
        </ul>
      </section>
    </div>

    <!-- Publications -->
    <section class="card">
      <div class="section-head">
        <h2>Publications</h2>
        <p class="hint">{{ authorName }} in bold</p>
      </div>
      <ol class="refs">
        <li v-for="p in publications" :key="p.title">
          <span class="authors"><template v-for="(part, i) in highlight(p.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span> ({{ p.year }}). <span class="ref-title">{{ stop(p.title) }}</span> <em>{{ p.journal }}</em><template v-if="p.details">, {{ p.details }}</template>.<template v-if="p.doi">{{ ' ' }}<a :href="p.doi" target="_blank" rel="noopener" class="doi">{{ p.doi.replace('https://', '') }}</a></template>
        </li>
      </ol>
    </section>

    <!-- Conference presentations -->
    <section class="card">
      <h2>Conference presentations</h2>

      <h3>Posters <span class="count">{{ posterPresentations.length }}</span></h3>
      <ol class="refs">
        <li v-for="t in posterPresentations" :key="t.title + t.meeting">
          <span class="authors"><template v-for="(part, i) in highlight(t.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span><template v-if="!t.authors.endsWith('.')">.</template> <span class="ref-title">{{ stop(t.title) }}</span> <span class="meeting">{{ t.meeting }}.</span>
        </li>
      </ol>
    </section>
  </div>
</template>

<script>
export default {
  name: 'ChenLeAnn',
  data() {
    return {
      // Her photo, saved as public/img/chen-le-ann.jpg. Until it is added, her initials show instead.
      photo: '/img/chen-le-ann.jpg',
      photoFailed: false,
      initials: 'LA',
      // Path of the Team page in the router.
      teamPath: '/team',
      name: 'CHEN Le Ann',
      nameZh: '',
      positions: [
        { title: 'Research Collaborator', place: 'VALUE Lab' },
        { title: 'Research Associate', place: 'Saw Swee Hock School of Public Health, National University of Singapore' }
      ],
      qualifications: 'MPH, BSc',
      field: 'Patient-reported outcome and experience measures',
      emails: ['leann.chen@u.nus.edu'],
      // Profile buttons. A button only shows once its url is filled in, so paste the address between the quotes.
      profiles: [
        { label: 'ORCID', url: 'https://orcid.org/0000-0001-9937-4149' },
        { label: 'LinkedIn', url: '' },
        { label: 'Google Scholar', url: '' }
      ],
      bio: 'Le Ann is a Research Associate at the Saw Swee Hock School of Public Health, National University of Singapore, where she has worked with Associate Professor Luo Nan since 2020. Her work is on patient-reported outcome and experience measures: developing and testing new instruments, designing and running surveys across diverse populations, and systematic reviews of the EQ-5D and other preference-weighted measures. She has also trained and led undergraduate students in research using these measures. Le Ann holds a Master of Public Health and a Bachelor of Science in Life Sciences from NUS.',
      interests: [
        'Measurement properties of the EQ‑5D, including the EQ‑5D‑Y and EQ‑TIPS for children',
        'Developing and testing patient-reported experience measures',
        'Systematic reviews and meta-analyses',
        'Qualitative research on health-related quality of life',
        'Survey design and data collection'
      ],
      experience: [
        {
          years: '2025–now',
          role: 'Research Associate',
          place: 'Saw Swee Hock School of Public Health, National University of Singapore (PI: Associate Professor Luo Nan)',
          note: 'Coordinates with clinicians, international collaborators (EuroQol) and institutional stakeholders to meet project milestones and compliance requirements, and supports the development of survey instruments and data collection procedures.'
        },
        {
          years: '2020–2025',
          role: 'Research Assistant',
          place: 'Saw Swee Hock School of Public Health, National University of Singapore (PI: Associate Professor Luo Nan)',
          note: 'Obtained ethics approvals, helped develop new measurement instruments, ran survey data collection in Qualtrics, trained and led undergraduate research students, and managed and analysed datasets in Stata.'
        }
      ],
      education: [
        {
          years: '2023–2025',
          degree: 'Master of Public Health',
          place: 'Saw Swee Hock School of Public Health, National University of Singapore',
          note: 'Advisor: Associate Professor Luo Nan.'
        },
        {
          years: '2016–2020',
          degree: 'Bachelor of Science (Life Sciences)',
          place: 'College of Humanities and Sciences, National University of Singapore'
        }
      ],
      // Name as it appears in author lists, shown in bold
      authorName: 'Chen, L. A.',
      publications: [
        {
          authors: 'Lee, J. J., Chen, L. A., Cheng, L. J., Bansback, N., Shabbir, A., & Luo, N.',
          year: '2026',
          title: 'Health-related quality of life of people with obesity who have and have not received metabolic bariatric surgery: A qualitative study in Singapore',
          journal: 'Quality of Life Research',
          details: '35(8), 194',
          doi: 'https://doi.org/10.1007/s11136-026-04288-8'
        },
        {
          authors: 'Cheng, L. J., Vasan Thakumar, A., Chen, L. A., Tan, R. L.-Y., Liao, M., & Luo, N.',
          year: '2026',
          title: 'Who prefers death to life in composite time trade-off interviews, and why? A mixed-methods study among Asians in Singapore',
          journal: 'The Patient - Patient-Centered Outcomes Research',
          details: '19(2), 255–267',
          doi: 'https://doi.org/10.1007/s40271-025-00777-z'
        },
        {
          authors: 'Shou, Y., Lee, J. J., Goh, L. H., Chen, C., Fong, N. P., Chen, L. A., Bjertnaes, O., Valderas, J. M., & Luo, N.',
          year: '2025',
          title: 'Development and preliminary testing of a patient reported experience measure for chronic disease patients in Singapore',
          journal: 'BMC Health Services Research',
          details: '25(1), 1424',
          doi: 'https://doi.org/10.1186/s12913-025-13581-0'
        },
        {
          authors: 'Cheng, L. J., Schieskow, S., Chen, L. A., Cheng, J. Y., Herdman, M., & Luo, N.',
          year: '2025',
          title: 'Head-to-head comparisons of the distributional characteristics and measurement properties of the 3-level and 5-level versions of the EQ-5D-Y: A systematic review',
          journal: 'Value in Health',
          details: '28(10), 1574–1586',
          doi: 'https://doi.org/10.1016/j.jval.2025.03.020'
        },
        {
          authors: 'Cheng, L. J., Luo, N., Chen, L. A., Cheng, J. Y., Liu, G. K. P., Wang, W., Hey, H. W. D., & Wu, V. X.',
          year: '2025',
          title: 'Patients and spine surgeons’ perspectives regarding decision-making and outcomes in lumbar surgery: An exploratory, qualitative study',
          journal: 'The Patient - Patient-Centered Outcomes Research',
          details: '18(2), 145–160',
          doi: 'https://doi.org/10.1007/s40271-024-00719-1'
        },
        {
          authors: 'Chua, A.-P., Cheng, L. J., Soh, Z. Y., Chen, L. A., & Luo, N.',
          year: '2025',
          title: 'Validity and responsiveness of EQ-5D in asthma: A systematic review and meta-analysis',
          journal: 'The Patient - Patient-Centered Outcomes Research',
          details: '18(1), 35–47',
          doi: 'https://doi.org/10.1007/s40271-024-00711-9'
        },
        {
          authors: 'Cheng, L. J., Chen, L. A., Cheng, J. Y., Herdman, M., & Luo, N.',
          year: '2024',
          title: 'Systematic review reveals that EQ-5D minimally important differences vary with treatment type and may decrease with increasing baseline score',
          journal: 'Journal of Clinical Epidemiology',
          details: '174, 111487',
          doi: 'https://doi.org/10.1016/j.jclinepi.2024.111487'
        },
        {
          authors: 'Lee-Yin Tan, R., Ng, Z. M., Chen, L. A., Herdman, M., & Luo, N.',
          year: '2024',
          title: 'Cross-cultural adaptation and content validation of the Singapore English version of EQ-5D-Y: A qualitative study',
          journal: 'Health and Quality of Life Outcomes',
          details: '22(1), 82',
          doi: 'https://doi.org/10.1186/s12955-024-02290-7'
        },
        {
          authors: 'Cheng, L. J., Pan, T., Chen, L. A., Cheng, J. Y., Mulhern, B., Devlin, N., & Luo, N.',
          year: '2024',
          title: 'The ceiling effects of EQ-5D-3L and 5L in general population health surveys: A systematic review and meta-analysis',
          journal: 'Value in Health',
          details: '27(7), 986–997',
          doi: 'https://doi.org/10.1016/j.jval.2024.02.018'
        },
        {
          authors: 'Cheng, L. J., Engel, L., Chen, L. A., Soh, S. Z. Y., Koh, G. C.-H., & Luo, N.',
          year: '2024',
          title: 'Using EQ-5D for proxy assessment of health-related quality of life in residential care facilities: A systematic review of feasibility and psychometric properties',
          journal: 'Journal of the American Medical Directors Association',
          details: '25(6), 104870',
          doi: 'https://doi.org/10.1016/j.jamda.2023.10.020'
        },
        {
          authors: 'Tan, R. L.-Y., Soh, S. Z. Y., Chen, L. A., Herdman, M., & Luo, N.',
          year: '2023',
          title: 'Psychometric properties of generic preference-weighted measures for children and adolescents: A systematic review',
          journal: 'PharmacoEconomics',
          details: '41(2), 155–174',
          doi: 'https://doi.org/10.1007/s40273-022-01205-y'
        }
      ],
      posterPresentations: [
        {
          authors: 'Chen, L. A., Ng, B. H. N., Seo, W. L., Yong, C., Yeo, D. Y. C., Yap, X. Y., Verstraete, J., Cheng, L. J., & Luo, N.',
          title: 'Measurement properties of the experimental EQ-TIPS (3L & 5L, EV3.0) in very young children with acute infections in Singapore',
          meeting: '3rd EuroQol Asia Regional Meeting 2026, Singapore, 9–10 June 2026'
        },
        {
          authors: 'Chen, L. A., Shou, Y. Y., Lim, Y. W., Quek, L. S., Valderas, J. M., & Luo, N.',
          title: 'Developing a patient-reported experience measure for Singapore’s healthcare system',
          meeting: 'Appropriate and Value-Based Care (AVBC) Conference 2025, Singapore, 16–17 October 2025'
        }
      ]
    }
  },
  computed: {
    // Only profiles with an address are shown
    profileLinks() {
      return this.profiles.filter(link => link.url)
    }
  },
  mounted() {
    document.title = 'Chen Le Ann | VALUE Lab'
  },
  methods: {
    // Adds a full stop after a title unless it already ends with one, or with a question mark
    stop(text) {
      return /[.?!]$/.test(text) ? text : text + '.'
    },
    // Splits an author string so the member's own name can be shown in bold without using v-html
    highlight(authors) {
      return authors
        .split(this.authorName)
        .flatMap((text, i) => (i ? [{ text: this.authorName, me: true }, { text, me: false }] : [{ text, me: false }]))
        .filter(part => part.text !== '')
    }
  }
}
</script>

<style scoped>
/* ---------- Page layout ---------- */
.container.member {
  width: min(1080px, calc(100% - 48px));
  max-width: none;
  box-sizing: border-box;
  background: transparent;
  box-shadow: none;
  padding: 0 0 24px;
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

.two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

h2 {
  margin: 0 0 14px;
  padding: 0;
  border: none;
  font-size: 1.25em;
  font-weight: 800;
  color: var(--primary-blue, #154c79);
  text-align: left;
}

h3 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 22px 0 10px;
  font-size: 0.82em;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #9a4a1c;
}

h2 + h3 {
  margin-top: 4px;
}

.count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 20px;
  padding: 0 6px;
  border-radius: 10px;
  background: #f1f4f8;
  font-size: 0.95em;
  letter-spacing: 0;
  color: var(--primary-blue, #154c79);
}

.section-lead {
  margin: 0 0 12px;
  line-height: 1.6;
  color: #3d4b5c;
}

/* ---------- Profile header ---------- */
.hero {
  display: flex;
  gap: 32px;
  align-items: flex-start;
}

.hero-photo {
  flex: 0 0 168px;
}

.hero-photo img,
.initials {
  width: 168px;
  height: 168px;
  border-radius: 14px;
  object-fit: cover;
  object-position: center top;
  display: block;
}

.initials {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--primary-blue, #154c79) 0%, #0f3a5e 100%);
  color: #ffffff;
  font-size: 3em;
  font-weight: 800;
  letter-spacing: 0.04em;
}

.hero-text {
  flex: 1;
  min-width: 0;
}

.top-line {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin: 0 0 8px;
}

.back-link {
  font-size: 0.85em;
  font-weight: 600;
  color: var(--primary-blue, #154c79);
  text-decoration: none;
  white-space: nowrap;
}

.back-link:hover {
  color: #9a4a1c;
}

.eyebrow {
  margin: 0;
  font-size: 0.8em;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #9a4a1c;
}

.hero h1 {
  margin: 0 0 6px;
  font-size: 2.1em;
  line-height: 1.2;
  font-weight: 800;
  color: var(--primary-blue, #154c79);
  text-align: left;
}

.role {
  margin: 0 0 4px;
  font-size: 1em;
  line-height: 1.5;
  color: #3d4b5c;
}

.role-note {
  display: inline-block;
  margin-left: 8px;
  padding: 0 8px;
  border-radius: 6px;
  background: #fdf0e6;
  color: #9a4a1c;
  font-size: 0.82em;
  font-weight: 700;
  line-height: 1.7;
  max-width: 100%;
}

.timeline .role-note {
  margin: 4px 0 0;
  line-height: 1.5;
  padding: 2px 8px;
}

.role strong {
  font-weight: 700;
  color: #1b2a3a;
}

.role + .meta {
  margin-top: 8px;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 0 0 16px;
  font-size: 0.92em;
  color: #4a5a6c;
}

.dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #b6c2cf;
}

.lead {
  margin: 0;
  font-size: 1.02em;
  line-height: 1.7;
  color: #3d4b5c;
  text-align: justify;
  hyphens: auto;
}

.contact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  margin: 18px 0 0;
  font-size: 0.95em;
}

.contact svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: #9a4a1c;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.contact a {
  color: var(--primary-blue, #154c79);
  font-weight: 600;
  text-decoration: none;
}

.contact a:hover {
  text-decoration: underline;
}

.sep {
  color: #b6c2cf;
}

.profile-links {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.profile-links a {
  display: inline-flex;
  align-items: center;
  min-height: 38px;
  padding: 0 12px;
  border-radius: 10px;
  background: #f1f4f8;
  color: var(--primary-blue, #154c79);
  font-size: 0.88em;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s;
}

.profile-links a:hover {
  background: #e2e9f1;
}

/* ---------- Lists ---------- */
.tick-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.tick-list.interests {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px 32px;
}

.tick-list li {
  position: relative;
  padding-left: 20px;
  line-height: 1.55;
  color: #1b2a3a;
}

.tick-list li::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 0.6em;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--primary-orange, #e8833a);
}

.timeline {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.timeline li {
  display: flex;
  gap: 16px;
}

.timeline .years {
  flex: 0 0 112px;
  font-size: 0.88em;
  font-weight: 700;
  color: #9a4a1c;
  padding-top: 2px;
}

.timeline strong {
  display: block;
  color: #1b2a3a;
  line-height: 1.4;
}

.timeline .place {
  display: block;
  font-size: 0.92em;
  line-height: 1.5;
  color: #4a5a6c;
}

.project-meta {
  display: block;
  margin-top: 2px;
  font-size: 0.85em;
  font-weight: 600;
  color: #9a4a1c;
}

.project-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.project-list li {
  padding: 12px 0;
  border-top: 1px solid #e8edf2;
  line-height: 1.5;
  color: #1b2a3a;
}

.project-list li:first-child {
  border-top: none;
  padding-top: 0;
}

.project-list.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 32px;
}

.project-list.grid li {
  padding: 12px 0;
  border-top: 1px solid #e8edf2;
}

.project-list.grid li:nth-child(-n + 2) {
  border-top: none;
  padding-top: 0;
}

.tag {
  display: inline-block;
  margin-right: 8px;
  padding: 1px 8px;
  border-radius: 6px;
  background: #fdf0e6;
  color: #9a4a1c;
  font-size: 0.78em;
  font-weight: 700;
  letter-spacing: 0.04em;
  vertical-align: 1px;
}

.project-title {
  font-size: 0.95em;
}

/* ---------- References ---------- */
.section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.hint {
  margin: 0 0 14px;
  font-size: 0.85em;
  color: #6a7889;
}

.refs {
  margin: 0;
  padding-left: 1.6em;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.refs li {
  padding-left: 4px;
  font-size: 0.94em;
  line-height: 1.6;
  color: #3d4b5c;
}

.refs li::marker {
  color: #8a97a6;
  font-size: 0.92em;
}

.refs strong {
  color: #1b2a3a;
}

.ref-title {
  color: #1b2a3a;
  font-weight: 500;
}

.meeting {
  color: #4a5a6c;
}

.doi {
  color: var(--primary-blue, #154c79);
  overflow-wrap: anywhere;
}

.doi:hover {
  color: #9a4a1c;
}

/* ---------- Responsive ---------- */
.awards {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.awards strong {
  display: block;
  color: #1b2a3a;
  line-height: 1.4;
}

.awards span {
  display: block;
  font-size: 0.92em;
  line-height: 1.5;
  color: #4a5a6c;
}

.subhead {
  margin-top: 28px;
}

.name-zh {
  margin-left: 6px;
  font-size: 0.72em;
  font-weight: 600;
  color: #4a5a6c;
}

.timeline .note {
  display: block;
  margin-top: 2px;
  font-size: 0.88em;
  line-height: 1.5;
  color: #5b6b7d;
}

.title-zh {
  color: #4a5a6c;
}

.award {
  font-weight: 600;
  color: #9a4a1c;
}


@media (max-width: 860px) {
  .two-col,
  .tick-list.interests,
  .project-list.grid {
    grid-template-columns: 1fr;
  }

  .project-list.grid li:nth-child(2) {
    border-top: 1px solid #e8edf2;
    padding-top: 12px;
  }
}

@media (max-width: 640px) {
  .card {
    padding: 24px 20px;
  }

  .hero {
    flex-direction: column;
    gap: 20px;
  }

  .hero-photo {
    flex-basis: auto;
  }

  .hero-photo img,
  .initials {
    width: 120px;
    height: 120px;
  }

  .initials {
    font-size: 2.2em;
  }

  .hero h1 {
    font-size: 1.75em;
  }

  .lead {
    text-align: left;
    hyphens: manual;
  }

  .timeline .years {
    flex-basis: 84px;
  }
}
</style>
