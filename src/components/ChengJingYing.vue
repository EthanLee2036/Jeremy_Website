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
        <li v-for="item in researchAreas" :key="item">{{ item }}</li>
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
          <span class="authors"><template v-for="(part, i) in highlight(p.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span> ({{ p.year }}). <span class="ref-title">{{ p.title }}.</span> <em>{{ p.journal }}</em><template v-if="p.details">, {{ p.details }}</template>.<template v-if="p.doi">{{ ' ' }}<a :href="p.doi" target="_blank" rel="noopener" class="doi">{{ p.doi.replace('https://', '') }}</a></template>
        </li>
      </ol>
    </section>

    <!-- Conference presentations -->
    <section class="card">
      <h2>Conference presentations</h2>

      <h3>Oral presentations <span class="count">{{ oralPresentations.length }}</span></h3>
      <ol class="refs">
        <li v-for="t in oralPresentations" :key="t.meeting">
          <span class="authors"><template v-for="(part, i) in highlight(t.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span><template v-if="!t.authors.endsWith('.')">.</template> <span class="ref-title">{{ t.title }}.</span> <span class="meeting">{{ t.meeting }}.</span><template v-if="t.award">{{ ' ' }}<span class="award">{{ t.award }}</span></template>
        </li>
      </ol>

      <h3>Posters <span class="count">{{ posterPresentations.length }}</span></h3>
      <ol class="refs">
        <li v-for="t in posterPresentations" :key="t.meeting">
          <span class="authors"><template v-for="(part, i) in highlight(t.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span><template v-if="!t.authors.endsWith('.')">.</template> <span class="ref-title">{{ t.title }}.</span> <span class="meeting">{{ t.meeting }}.</span>
        </li>
      </ol>
    </section>
  </div>
</template>

<script>
export default {
  name: 'ChengJingYing',
  data() {
    return {
      // Her photo, saved as public/img/cheng-jing-ying.jpg. If the file is missing, her initials show instead.
      photo: '/img/cheng-jing-ying.jpg',
      photoFailed: false,
      initials: 'JY',
      // Path of the Team page in the router.
      teamPath: '/team',
      name: 'CHENG Jing Ying',
      nameZh: '',
      positions: [
        { title: 'Research Collaborator', place: 'VALUE Lab' },
        { title: 'Master of Public Health student', place: 'Saw Swee Hock School of Public Health, National University of Singapore' }
      ],
      qualifications: 'BSN (Hons)',
      field: 'Evidence synthesis and public health',
      emails: ['jingying.cheng00@nus.edu.sg'],
      // Profile buttons. A button only shows once its url is filled in, so paste the address between the quotes.
      profiles: [
        { label: 'ORCID', url: 'https://orcid.org/0000-0003-2598-9989' },
        { label: 'LinkedIn', url: '' },
        { label: 'Google Scholar', url: '' }
      ],
      bio: 'Jing Ying is a Master of Public Health student at the Saw Swee Hock School of Public Health, National University of Singapore, and a research collaborator in VALUE Lab. A 2023 nursing graduate of NUS with Honours (Highest Distinction), Jing Ying then spent nearly three years as a staff nurse in geriatric medicine at Khoo Teck Puat Hospital. Jing Ying started in research as an undergraduate research assistant at NUS Nursing and has since co-authored 13 peer-reviewed articles, mostly systematic reviews, meta-analyses and umbrella reviews on mental health, digital psychosocial care and the measurement of health outcomes with the EQ-5D.',
      researchAreas: [
        'Systematic reviews, meta-analyses and umbrella reviews to inform nursing and public health practice',
        'Measurement of health outcomes, including the EQ-5D in population and patient studies',
        'Mental health of perinatal women, family caregivers and surgical patients',
        'Digital and technology-delivered psychosocial interventions'
      ],
      experience: [
        { years: '2026–now', role: 'Research Assistant', place: 'Saw Swee Hock School of Public Health, National University of Singapore (PI: Associate Professor Luo Nan)' },
        { years: '2023–2026', role: 'Staff Nurse', place: 'Department of Geriatric Medicine (CAMIE and Geriatrics), Khoo Teck Puat Hospital, Singapore' },
        { years: '2020–2021', role: 'Research Assistant', place: 'Alice Lee Centre for Nursing Studies, National University of Singapore (PI: Associate Professor Lau Ying)' }
      ],
      education: [
        { years: '2026–now', degree: 'Master of Public Health (in progress)', place: 'Saw Swee Hock School of Public Health, National University of Singapore' },
        { years: '2019–2023', degree: 'Bachelor of Science (Nursing) (Honours with Highest Distinction)', place: 'Alice Lee Centre for Nursing Studies, Yong Loo Lin School of Medicine, National University of Singapore' }
      ],
      // Name as it appears in author lists, shown in bold
      authorName: 'Cheng, J. Y.',
      publications: [
        {
          authors: 'Cheng, L. J., Cheng, J. Y., Chern, C. W. J., Liew, H. M., Tay, S. P., Ja’affar, M. H., Wu, V. X., Wang, W., & He, H.-G.',
          year: '2025',
          title: 'Global prevalence of perioperative depressive symptoms among non-emergency surgical patients: An umbrella review of current evidence from systematic review and meta-analyses',
          journal: 'International Journal of Nursing Studies',
          details: '172, 105213',
          doi: 'https://doi.org/10.1016/j.ijnurstu.2025.105213'
        },
        {
          authors: 'Cheng, L. J., Lee, J. G. J., Chern, C. W. J., Cheng, J. Y., Vasan Thakumar, A., Luo, N., Koh, G. C. H., & Ng, Q. X.',
          year: '2025',
          title: 'Health-related quality of life among multiethnic public polyclinic users in Singapore and associated factors: A cross-sectional study',
          journal: 'Quality of Life Research',
          details: '34(11), 3133–3144',
          doi: 'https://doi.org/10.1007/s11136-025-04069-9'
        },
        {
          authors: 'Cheng, L. J., Schieskow, S., Chen, L. A., Cheng, J. Y., Herdman, M., & Luo, N.',
          year: '2025',
          title: 'Head-to-head comparisons of the distributional characteristics and measurement properties of the three-level and five-level versions of the EQ-5D-Y: A systematic review',
          journal: 'Value in Health',
          details: '28(10), 1574–1586',
          doi: 'https://doi.org/10.1016/j.jval.2025.03.020'
        },
        {
          authors: 'Cheng, L. J., Luo, N., Chen, L. A., Cheng, J. Y., Liu, G. P. L., Wang, W., Hey, H. W. D., & Wu, V. X.',
          year: '2025',
          title: 'Patients’ and spine surgeons’ perspectives regarding decision-making and outcomes in lumbar surgery: An exploratory, qualitative study',
          journal: 'The Patient: Patient-Centered Outcomes Research',
          details: '18(2), 145–160',
          doi: 'https://doi.org/10.1007/s40271-024-00719-1'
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
          authors: 'Cheng, L. J., Chen, L. A., Cheng, J. Y., Herdman, M., & Luo, N.',
          year: '2024',
          title: 'Systematic review reveals that EQ-5D minimally important differences vary with treatment type and may decrease with increasing baseline score',
          journal: 'Journal of Clinical Epidemiology',
          details: '174, 111487',
          doi: 'https://doi.org/10.1016/j.jclinepi.2024.111487'
        },
        {
          authors: 'Giang, T. A., Cheng, J. Y., Kwok, H. Y. F., Hay, G. M. S., Koh, J. E. J., Johandi, F., Liew, T. M., Tan, D. G. H., Yap, P. L. K., Wee, S. L., & Cheng, L. J.',
          year: '2024',
          title: 'Effectiveness of horticultural therapy in older adults without dementia: A systematic review and meta-analysis',
          journal: 'Journal of the American Medical Directors Association',
          details: '25(12), 105296',
          doi: 'https://doi.org/10.1016/j.jamda.2024.105296'
        },
        {
          authors: 'Cheng, J. Y., Nurul, S. B. M. S., Cheng, L. J., & He, H.-G.',
          year: '2024',
          title: 'Effectiveness of technology-delivered psychosocial interventions for family caregivers of patients with dementia: A systematic review, meta-analysis and meta-regression',
          journal: 'International Journal of Mental Health Nursing',
          details: '33(6), 1796–1816',
          doi: 'https://doi.org/10.1111/inm.13390'
        },
        {
          authors: 'Yen, K. Y., Cheng, J. Y., Li, J.-Q., Toh, Z. A., & He, H.-G.',
          year: '2024',
          title: 'The effectiveness of digital psychosocial interventions on psychological distress, depression, anxiety, and health-related quality of life in patients with gynaecological cancer: A systematic review and meta-analysis',
          journal: 'Supportive Care in Cancer',
          details: '32(4)',
          doi: 'https://doi.org/10.1007/s00520-024-08415-4'
        },
        {
          authors: 'Cheng, L. J., Cheng, J. Y., Yen, K. Y., Lau, S. T., & Lau, Y.',
          year: '2023',
          title: 'Global prevalence and factors related to intimate partner violence amongst people living with human immunodeficiency virus/acquired immunodeficiency syndrome: A systematic review, meta-analysis, and meta-regression',
          journal: 'Trauma, Violence, & Abuse',
          details: '24(4), 2466–2485',
          doi: 'https://doi.org/10.1177/15248380221097436'
        },
        {
          authors: 'Cheng, L. J., Ho, T., Cheng, J. Y., Lau, S. T., & Lau, Y.',
          year: '2022',
          title: 'The effect of universal voluntary HIV counseling and testing on epidemiological, behavioral, and psychosocial outcomes: An umbrella review of systematic reviews and meta-analyses',
          journal: 'International Journal of Nursing Studies',
          details: '130, 104234',
          doi: 'https://doi.org/10.1016/j.ijnurstu.2022.104234'
        },
        {
          authors: 'Lau, Y., Yen, K. Y., Wong, S. H., Cheng, J. Y., & Cheng, L. J.',
          year: '2022',
          title: 'Effect of digital cognitive behavioral therapy on psychological symptoms among perinatal women in high-income countries: A systematic review and meta-regression',
          journal: 'Journal of Psychiatric Research',
          details: '146, 234–248',
          doi: 'https://doi.org/10.1016/j.jpsychires.2021.11.012'
        },
        {
          authors: 'Lau, Y., Cheng, J. Y., Wong, S. H., Yen, K. Y., & Cheng, L. J.',
          year: '2021',
          title: 'Effectiveness of digital psychotherapeutic intervention among perinatal women: A systematic review and meta-analysis of randomized controlled trials',
          journal: 'World Journal of Psychiatry',
          details: '11(4), 133–152',
          doi: 'https://doi.org/10.5498/wjp.v11.i4.133'
        }
      ],
      oralPresentations: [
        {
          authors: 'Cheng, L. J., Feng, Y.-S., Cheng, J. Y., Chen, L. A., & Luo, N.',
          title: 'Exploring variability in EQ VAS scores: A systematic review and meta-regression of population health studies',
          meeting: 'ISPOR Europe 2025, Glasgow, United Kingdom, 9–12 November 2025'
        },
        {
          authors: 'Cheng, L. J., Feng, Y.-S., Cheng, J. Y., Chen, L. A., & Luo, N.',
          title: 'Exploring variability in EQ VAS scores: A systematic review and meta-regression of population health studies',
          meeting: '32nd ISOQOL Annual Conference, Milwaukee, Wisconsin, USA, 22–25 October 2025',
          award: 'New Investigator Oral Presentation Award finalist'
        },
        {
          authors: 'Cheng, L. J., Feng, Y.-S., Cheng, J. Y., Chen, L. A., & Luo, N.',
          title: 'Exploring variability in EQ VAS scores: A systematic review and meta-regression of population health studies',
          meeting: '2nd UK and Ireland EQ-5D Researchers Meeting, London, United Kingdom, 20 February 2025'
        },
        {
          authors: 'Cheng, L. J., Cheng, J. Y., Yen, K. Y., Lau, S. T., & Lau, Y.',
          title: 'Global prevalence and factors related to intimate partner violence amongst people living with HIV/AIDS: A systematic review, meta-analysis, and meta-regression',
          meeting: '2022 International Postgraduate Forum on Public Health, China, 7–8 January 2023',
          award: 'Third Prize'
        }
      ],
      posterPresentations: [
        {
          authors: 'Li, X., Vasan Thakumar, A., Cheng, J. Y., & Cheng, L. J., on behalf of the EQ-DAPHNIE Project Team',
          title: 'Socioeconomic gradients in EQ-VAS persist within identical EQ-5D-5L health profiles: Comparative evidence from Japan and China',
          meeting: '3rd EuroQol Asia Regional Meeting, Singapore, 9–10 June 2026'
        },
        {
          authors: 'Cheng, L. J., Chen, L. A., Cheng, J. Y., Herdman, M., & Luo, N.',
          title: 'Construct validity and test-retest reliability of the three-level and five-level versions of the EQ-5D-Y: A systematic review and meta-regression of head-to-head comparison studies',
          meeting: 'ISPOR Europe 2024, Barcelona, Spain, 17–20 November 2024'
        },
        {
          authors: 'Cheng, L. J., Yen, K. Y., Wong, S. H., Cheng, J. Y., & Lau, Y.',
          title: 'Effect of digital cognitive behavioural therapy on depressive, anxiety and stress symptoms in perinatal women: A systematic review and meta-regression',
          meeting: 'Singapore Health and Biomedical Congress 2021, Singapore, 7–8 October 2021'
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
    document.title = 'CHENG Jing Ying | VALUE Lab'
  },
  methods: {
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

.name-zh {
  margin-left: 6px;
  font-size: 0.72em;
  font-weight: 600;
  color: #4a5a6c;
}

.role {
  margin: 0 0 4px;
  font-size: 1em;
  line-height: 1.5;
  color: #3d4b5c;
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

.doi {
  color: var(--primary-blue, #154c79);
  overflow-wrap: anywhere;
}

.doi:hover {
  color: #9a4a1c;
}

/* ---------- Responsive ---------- */
/* ---------- Timeline ---------- */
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
  flex: 0 0 88px;
  white-space: nowrap;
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

/* ---------- Presentations ---------- */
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

.meeting {
  color: #4a5a6c;
}

.award {
  font-weight: 600;
  color: #9a4a1c;
}


@media (max-width: 860px) {
  .two-col,
  .tick-list.interests {
    grid-template-columns: 1fr;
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
