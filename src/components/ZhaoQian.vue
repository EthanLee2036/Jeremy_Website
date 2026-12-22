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

    <!-- Research interests -->
    <section class="card">
      <h2>Research interests</h2>
      <ul class="tick-list interests">
        <li v-for="item in interests" :key="item">{{ item }}</li>
      </ul>
    </section>

    <!-- PhD research and grants -->
    <div class="two-col">
      <section class="card">
        <h2>PhD research</h2>
        <p class="thesis-title">{{ phd.title }}</p>
        <ul class="awards">
          <li>
            <strong>Candidature</strong>
            <span>{{ phd.candidature }}</span>
          </li>
          <li>
            <strong>School</strong>
            <span>{{ phd.school }}</span>
          </li>
        </ul>
      </section>
      <section class="card">
        <h2>Research grants</h2>
        <ul class="awards">
          <li v-for="gr in grants" :key="gr.title">
            <strong>{{ gr.title }}</strong>
            <span>{{ gr.detail }}</span>
          </li>
        </ul>
      </section>
    </div>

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
  </div>
</template>

<script>
export default {
  name: 'ZhaoQian',
  data() {
    return {
      // Her photo, saved as public/img/zhao-qian.jpg. Until it is added, her initials show instead.
      photo: '/img/zhao-qian.jpg',
      photoFailed: false,
      initials: 'ZQ',
      // Path of the Team page in the router.
      teamPath: '/team',
      name: 'ZHAO Qian',
      nameZh: '',
      positions: [
        { title: 'PhD Student', place: 'Alice Lee Centre for Nursing Studies, Yong Loo Lin School of Medicine, National University of Singapore' },
        { title: 'Lecturer', place: 'School of Nursing, Anhui Medical University, China' }
      ],
      qualifications: 'MSN, BSN',
      field: 'Cardiovascular nursing and digital health',
      emails: ['e1554782@u.nus.edu'],
      // Profile buttons. A button only shows once its url is filled in, so paste the address between the quotes.
      profiles: [
        { label: 'ORCID', url: '' },
        { label: 'LinkedIn', url: '' },
        { label: 'Google Scholar', url: '' }
      ],
      bio: 'Qian is a PhD student at the Alice Lee Centre for Nursing Studies, National University of Singapore, and a Lecturer at the School of Nursing, Anhui Medical University, China. Her doctoral research develops and evaluates a nurse-led, WeChat-enabled home-based cardiac telerehabilitation programme for patients after acute myocardial infarction, to improve their self-management, engagement in rehabilitation and health outcomes. She is interested in bringing together behavioural science, digital technology and patient-centred care to build healthcare interventions that are accessible and sustainable.',
      interests: [
        'Cardiovascular nursing and cardiac rehabilitation',
        'Digital health',
        'Health behaviour change',
        'Chronic disease management',
        'Evidence-based nursing practice',
        'Maternal mental health'
      ],
      phd: {
        title: 'Development and Evaluation of a WeChat-Enabled Home-Based Cardiac Telerehabilitation Programme for Post-AMI Patients in China',
        candidature: 'August 2025 – December 2028 (expected)',
        school: 'Alice Lee Centre for Nursing Studies, Yong Loo Lin School of Medicine, National University of Singapore'
      },
      grants: [
        {
          title: 'Young Faculty Research Capacity Development Grant, 2026–2028',
          detail: 'Principal Investigator. Development and pilot evaluation of a WeChat-based digital home-based cardiac rehabilitation programme for patients with acute myocardial infarction. Anhui Medical University School of Nursing, RMB 50,000.'
        },
        {
          title: 'Anhui Provincial Scientific Research Preparation Program, Key Project, 2023–2024',
          detail: 'Principal Investigator. Intimate partner violence among rural women in Anhui Province and its socio-cultural factors, based on ecological model theory. RMB 40,000.'
        }
      ],
      experience: [
        {
          years: '2024–now',
          role: 'Lecturer',
          place: 'School of Nursing, Anhui Medical University, China',
          note: 'Teaching and Research Department of Obstetrics and Gynecology Nursing.'
        },
        {
          years: '2021–2024',
          role: 'Assistant Lecturer',
          place: 'School of Nursing, Anhui Medical University, China',
          note: 'Secretary of the Teaching and Research Department of Obstetrics and Gynecology Nursing (2021–2022).'
        },
        {
          years: '2022–2023',
          role: 'Program Officer (Canadian Affairs)',
          place: 'Division of American & Oceanian Affairs, China Scholarship Council (secondment)',
          note: 'Ran the launch, selection and admission of Canadian Affairs programmes, and guided CSC awardees studying abroad.'
        }
      ],
      education: [
        {
          years: '2025–now',
          degree: 'PhD (Nursing)',
          place: 'Alice Lee Centre for Nursing Studies, Yong Loo Lin School of Medicine, National University of Singapore',
          note: 'Expected completion December 2028.'
        },
        {
          years: '2018–2021',
          degree: 'Master of Science in Nursing',
          place: 'Xiang-Ya School of Nursing, Central South University, and School of Nursing, University of California, San Francisco',
          note: 'International Master Program between UCSF and Central South University.'
        },
        {
          years: '2019–2020',
          degree: 'Visiting Scholar',
          place: 'School of Nursing, Johns Hopkins University'
        },
        {
          years: '2013–2017',
          degree: 'Bachelor Degree in Nursing',
          place: 'School of Nursing, Anhui Medical University, China'
        }
      ],
      // Name as it appears in author lists, shown in bold
      authorName: 'Zhao, Q.',
      publications: [
        {
          authors: 'Zhao, Q., Tang, J., Tan, X., Huang, Y., Hua, N., Peng, J., Zeng, Y., He, Y., Cao, F., Ho, K. Y., & Sun, M.',
          year: '2026',
          title: 'Intimate partner violence among postpartum women in low-income developing rural areas: A cross-sectional study in China',
          journal: 'Journal of Interpersonal Violence',
          details: 'Advance online publication',
          doi: 'https://doi.org/10.1177/08862605261473530'
        },
        {
          authors: 'Huang, Y., Pase, M., Hua, N., Chen, Y., Xing, H., Chen, Z., Li, G., Tan, X., & Zhao, Q.',
          year: '2026',
          title: 'Compositional analysis of 24-h movement behavior and its associations with physical and mental health: A protocol for systematic review',
          journal: 'Systematic Reviews',
          details: '15(1), 156',
          doi: 'https://doi.org/10.1186/s13643-026-03165-2'
        },
        {
          authors: 'Qi, X., Zhao, Q., & Wang, W.',
          year: '2025',
          title: 'Severity of insomnia and stress perception as a chained mediator between perceived social support and somatic symptoms in Chinese\'s nurses',
          journal: 'Applied Nursing Research',
          details: '83, 151940',
          doi: 'https://doi.org/10.1016/j.apnr.2025.151940'
        },
        {
          authors: 'Sun, M., Cao, F., Peng, J., Tang, J., He, Y., Zeng, Y., Tan, X., & Zhao, Q.',
          year: '2024',
          title: 'Prevalence and risk factors of postpartum depression among women in low-income developing rural areas: A cross-sectional study in China',
          journal: 'Depression and Anxiety',
          details: '2024, 8841423',
          doi: 'https://doi.org/10.1155/2024/8841423'
        },
        {
          authors: 'Zhao, Q., Huang, Y., Sun, M., Li, Y., & Lommel, L. L.',
          year: '2022',
          title: 'Risk factors associated with intimate partner violence against Chinese women: A systematic review',
          journal: 'International Journal of Environmental Research and Public Health',
          details: '19(23), 16258',
          doi: 'https://doi.org/10.3390/ijerph192316258'
        },
        {
          authors: 'Huang, Y., Zhao, Q., Reynolds, N. R., Tang, S., Yan, F., Wang, Y., & Sun, M.',
          year: '2022',
          title: 'The experience of grandparenting young children',
          journal: 'Journal of Gerontological Social Work',
          details: '65(3), 305–319',
          doi: ''
        },
        {
          authors: 'Li, Y., Zhao, Q., Cross, W. M., Chen, J., Qin, C., & Sun, M.',
          year: '2020',
          title: 'Assessing the quality of mobile applications targeting postpartum depression in China',
          journal: 'International Journal of Mental Health Nursing',
          details: '29, 772–785',
          doi: 'https://doi.org/10.1111/inm.12713'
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
    document.title = 'Zhao Qian | VALUE Lab'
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

.thesis-title {
  margin: 0 0 14px;
  font-size: 1.05em;
  font-weight: 700;
  line-height: 1.45;
  color: var(--primary-blue, #154c79);
}
</style>
