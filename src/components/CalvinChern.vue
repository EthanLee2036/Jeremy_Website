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

    <!-- Current roles -->
    <section class="card">
      <h2>Current roles</h2>
      <ul class="awards">
        <li v-for="r in currentRoles" :key="r.title">
          <strong>{{ r.title }}</strong>
          <span>{{ r.detail }}</span>
        </li>
      </ul>
    </section>

    <!-- Experience, education and awards -->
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
        <h2 class="subhead">Awards</h2>
        <ul class="awards">
          <li v-for="a in awards" :key="a.title">
            <strong>{{ a.title }}</strong>
            <span>{{ a.detail }}</span>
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

      <h3>Oral presentations <span class="count">{{ oralPresentations.length }}</span></h3>
      <ol class="refs">
        <li v-for="t in oralPresentations" :key="t.title + t.meeting">
          <span class="authors"><template v-for="(part, i) in highlight(t.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span><template v-if="!t.authors.endsWith('.')">.</template> <span class="ref-title">{{ stop(t.title) }}</span> <span class="meeting">{{ t.meeting }}.</span>
        </li>
      </ol>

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
  name: 'CalvinChern',
  data() {
    return {
      // His photo, saved as public/img/calvin-chern.jpg. Until it is added, his initials show instead.
      photo: '/img/calvin-chern.jpg',
      photoFailed: false,
      initials: 'CC',
      // Path of the Team page in the router.
      teamPath: '/team',
      name: 'CHERN Wei Jie (Calvin)',
      nameZh: '',
      positions: [
        { title: 'Research Collaborator', place: 'VALUE Lab' },
        { title: 'Research Assistant', place: 'Alice Lee Centre for Nursing Studies, Yong Loo Lin School of Medicine, National University of Singapore' }
      ],
      qualifications: 'BSN (Hons), RN',
      field: 'Patient-reported outcomes and cardiovascular health',
      emails: ['calvinchern@nus.edu.sg'],
      // Profile buttons. A button only shows once its url is filled in.
      profiles: [
        { label: 'ORCID', url: 'https://orcid.org/0009-0001-5432-4305' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/cchernwj/' },
        { label: 'Google Scholar', url: 'https://scholar.google.com/citations?hl=en&user=DwHkLs8AAAAJ' }
      ],
      bio: 'Calvin is a Research Assistant and an incoming PhD student at the Alice Lee Centre for Nursing Studies, National University of Singapore. He is trained as a healthcare researcher, registered nurse and emergency medical technician, and is an award-winning designer. His research focuses on patient-reported outcome measures, cardiovascular health, chronic diseases and mHealth. For his PhD, Calvin manages HEALDI, a multimillion-dollar randomised controlled trial embedded within Project RESET, under the supervision of Professor Wang Wenru.',
      interests: [
        'Systematic reviews, umbrella reviews and meta-analyses',
        'Patient-reported outcome measures',
        'Cardiovascular health outcomes and chronic diseases',
        'Digital health and mHealth',
        'Economic evaluation'
      ],
      currentRoles: [
        {
          title: 'Research Assistant to Professor Wang Wenru',
          detail: 'Alice Lee Centre for Nursing Studies, National University of Singapore.'
        },
        {
          title: 'Project Manager, HEALDI',
          detail: 'Health Coach-Led Digital Lifestyle Intervention, a multimillion-dollar randomised controlled trial embedded within Project RESET Singapore, and his PhD project, supervised by Professor Wang Wenru.'
        },
        {
          title: 'Co-supervision and co-advising',
          detail: 'AY2026/2027: co-supervisor for 1 MSc (BSI) graduate student and co-advisor for 9 undergraduate students. AY2025/2026: co-advisor for 5 undergraduate students.'
        },
        {
          title: 'Peer reviewer',
          detail: 'Quality of Life Research, European Journal of Cardiovascular Nursing, BMC Geriatrics and BMC Musculoskeletal Disorders.'
        }
      ],
      experience: [
        { years: '2026–now', role: 'Research Assistant', place: 'Alice Lee Centre for Nursing Studies, National University of Singapore' },
        { years: '2025–2026', role: 'Freelance Researcher', place: 'Remote consultancy for a UK-based healthcare research consultancy firm' },
        { years: '2021–2025', role: 'Clinical Nursing Intern', place: 'SingHealth and National Healthcare Group hospitals' },
        { years: '2019–2021', role: 'Emergency Medical Technician', place: 'Republic of Singapore Air Force (RSAF)' }
      ],
      education: [
        { years: '2021–2025', degree: 'BSc (Hons) Nursing, Highest Distinction', place: 'Alice Lee Centre for Nursing Studies, National University of Singapore' },
        { years: '2016–2019', degree: 'Diploma in Games Design & Development, with Merit', place: 'Singapore Polytechnic' }
      ],
      awards: [
        { title: 'NUS Outstanding Undergraduate Researcher Prize (Individual Category), 2025', detail: 'National University of Singapore.' },
        { title: 'Commendation List and Clinical Practicum Commendation', detail: 'Commendation List AY2022/23, 2023/24 and 2024/25; Clinical Practicum Commendation AY2024/25, NUS Nursing.' },
        { title: 'DigiPen Silver Medal and Director\'s Honour Roll', detail: 'Director\'s Honour Roll 2016/17, 2017/18 and 2018/19, Singapore Polytechnic.' },
        { title: 'Crowbar Awards', detail: 'Silver Award, Digital/Innovation in Games; Finalist Award, Digital/Innovation in User Experience.' }
      ],
      // Name as it appears in author lists, shown in bold
      authorName: 'Chern, C. W. J.',
      publications: [
        {
          authors: 'Chern, C. W. J., Cheng, L. J., Chiang, G. S. W., Yap, S. Y., Giang, T. A., & Lau, S. T.',
          year: '2026',
          title: 'Effectiveness of physio-cognitive dual-task training on improving global cognition, health-related quality of life, and physical outcomes among older adults with neurocognitive disorders: An umbrella review',
          journal: 'Age and Ageing',
          details: '55(3), afag061',
          doi: 'https://doi.org/10.1093/ageing/afag061'
        },
        {
          authors: 'Li, X., Chern, C. W. J., Zhang, X., Vasan Thakumar, A., & Cheng, L. J., on behalf of the EQ-DAPHNIE Project Team',
          year: '2026',
          title: 'Brief depressive and anxiety symptom measures rank alongside comorbidity burden as predictors of health-related quality of life in 15 countries',
          journal: 'BMJ Mental Health',
          details: '29(1), e303070',
          doi: 'https://doi.org/10.1136/bmjment-2026-303070'
        },
        {
          authors: 'Li, X., Teo, A. Q. A., Tan, J. H. J., Chern, C. W. J., Wang, W., Luo, N., Hey, H. W. D., & Cheng, L. J.',
          year: '2026',
          title: 'Longitudinal discordance between functional recovery and patient satisfaction after lumbar spine surgery: A 2-year registry study',
          journal: 'The Spine Journal',
          details: 'Advance online publication',
          doi: 'https://doi.org/10.1016/j.spinee.2026.10.017'
        },
        {
          authors: 'Li, X., Chern, C. W. J., Teo, A. Q. A., Tan, J. H. J., Vasan Thakumar, A., Luo, N., Hey, H. W. D., & Cheng, L. J.',
          year: '2026',
          title: 'Factors associated with preoperative health-related quality of life in patients undergoing lumbar spine surgery: A multi-ethnic Asian cohort',
          journal: 'Quality of Life Research',
          details: '35(6), 144',
          doi: 'https://doi.org/10.1007/s11136-026-04257-1'
        },
        {
          authors: 'Yeow, Y. H., Lau, S. T., Li, X., Chern, C. W. J., Zhang, X., Teo, A. Q. A., Hey, H. W. D., & Cheng, L. J.',
          year: '2026',
          title: 'Preoperative health-related quality of life across four degenerative lumbar conditions in a multi-ethnic Southeast Asian surgical cohort: A cross-sectional SF-36 analysis',
          journal: 'Quality of Life Research',
          details: '35(9), 242',
          doi: 'https://doi.org/10.1007/s11136-026-04336-3'
        },
        {
          authors: 'Vasan Thakumar, A., Chua, E. S., Chern, C. W. J., Li, X., Goh, S. S. N., & Cheng, L. J.',
          year: '2026',
          title: 'Effectiveness of decision aids on decisional conflict and treatment or disease knowledge among women diagnosed with breast cancer: A systematic review and meta-analysis',
          journal: 'Journal of Cancer Survivorship',
          details: '',
          doi: 'https://doi.org/10.1007/s11764-026-02075-5'
        },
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
        }
      ],
      oralPresentations: [
        {
          authors: 'Chern, C. W. J., Cheng, L. J., Yeo, T. M., Li, X., Lim, J. Y., Chin, C. W. L., Foo, S. Y. R., & Wang, W.',
          title: 'Beyond the EQ-5D-5L descriptive system: Socioeconomic gradients in general health, mental health, and cognitive function among individuals at elevated ASCVD risk reporting 11111',
          meeting: '6th EuroQol Early Career Researcher (ECR) Meeting (online), 5–6 October 2026'
        },
        {
          authors: 'Yeow, Y. H., Lau, S. T., Chern, C. W. J., Zhang, X., & Cheng, L. J.',
          title: 'Health-related quality of life and associated factors among preoperative surgical patients with degenerative lumbar conditions: A cross-sectional study',
          meeting: '29th East Asian Forum of Nursing Scholars (EAFONS 2026), National University of Singapore, Singapore, 26–28 February 2026'
        }
      ],
      posterPresentations: [
        {
          authors: 'Cheng, L. J., Li, X., Chern, C. W. J., Teo, A. Q. A., Luo, N., & Hey, H. W. D.',
          title: 'Durability and discordance between functional outcomes and patient satisfaction after lumbar surgery: A 2-year registry study',
          meeting: '33rd ISOQOL Annual Conference, Prague, Czech Republic, 18–21 October 2026'
        },
        {
          authors: 'Yeo, T. M., Chen, E. S. E., Lye, C. T. J., Chern, C. W. J., Lin, W. Q., Foo, S. Y. R., Chin, C. W. L., & Wang, W.',
          title: 'Development and field testing of a health coach-led digital lifestyle intervention',
          meeting: 'NUHS Scientific and Innovation Summit 2026, Singapore, 1–2 April 2026'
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
    document.title = 'Calvin Chern | VALUE Lab'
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
