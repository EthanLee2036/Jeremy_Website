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
        <ul v-if="profiles.length" class="profile-links">
          <li v-for="link in profiles" :key="link.label">
            <a :href="link.url" target="_blank" rel="noopener">{{ link.label }}</a>
          </li>
        </ul>
      </div>
    </section>

    <!-- Interests -->
    <section class="card">
      <h2>Interests</h2>
      <h3>Research</h3>
      <ul class="tick-list interests">
        <li v-for="item in researchInterests" :key="item">{{ item }}</li>
      </ul>
      <h3>Clinical</h3>
      <ul class="tick-list">
        <li v-for="item in clinicalInterests" :key="item">{{ item }}</li>
      </ul>
    </section>

    <!-- Clinical work and teaching -->
    <div class="two-col">
      <section class="card">
        <h2>Clinical work</h2>
        <p class="section-lead">{{ clinicalLead }}</p>
        <ul class="tick-list">
          <li v-for="item in clinicalWork" :key="item">{{ item }}</li>
        </ul>
      </section>
      <section class="card">
        <h2>Teaching and mentorship</h2>
        <ul class="tick-list">
          <li v-for="item in teaching" :key="item">{{ item }}</li>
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
  </div>
</template>

<script>
export default {
  name: 'YenKaiYoong',
  data() {
    return {
      // His photo, saved as public/img/yen-kai-yoong.jpg. If the file is missing, his initials show instead.
      photo: '/img/yen-kai-yoong.jpg',
      photoFailed: false,
      initials: 'KY',
      // Path of the Team page in the router.
      teamPath: '/team',
      name: 'YEN Kai Yoong',
      nameZh: '',
      positions: [
        { title: 'Research Collaborator', place: 'VALUE Lab' },
        { title: 'Senior Staff Nurse', place: 'Khoo Teck Puat Hospital, Singapore' }
      ],
      qualifications: 'BSN (Hons)',
      field: 'Digital health and psychosocial care',
      emails: ['ykaiyoong@gmail.com'],
      // Add ORCID, Google Scholar or LinkedIn here, e.g. { label: 'ORCID', url: 'https://orcid.org/...' }
      profiles: [],
      bio: 'Kai Yoong is a senior staff nurse at Khoo Teck Puat Hospital and a research collaborator in VALUE Lab. A 2023 nursing graduate of the National University of Singapore with Honours (Highest Distinction), Kai Yoong works across surgical and medical wards, takes charge of shifts, and teaches students and new nurses as a clinical preceptor and certified EPIC trainer. In research, Kai Yoong contributes to systematic reviews and meta-analyses on mental health and psychosocial care, with a focus on digital interventions for women and people with chronic illness.',
      researchInterests: [
        'Digital health interventions to improve psychosocial and mental health outcomes',
        'Evidence-based practice to improve quality of care and clinical decision-making',
        'Mental health and psychosocial support for vulnerable populations, such as women and people with chronic illness',
        'Using technology to make healthcare delivery more efficient'
      ],
      clinicalInterests: [
        'Acute care nursing, patient safety and holistic, patient-centred care that improves patient experience and outcomes'
      ],
      clinicalLead: 'Senior Staff Nurse at Khoo Teck Puat Hospital since August 2023.',
      clinicalWork: [
        'Delivers patient-centred care across surgical and medical wards',
        'Takes overall charge of the ward during shifts, overseeing operations and continuity of care',
        'Coordinates with multidisciplinary teams to put individualised treatment plans in place',
        'Helps onboard new staff, and serves as ward welfare representative and on the events committee'
      ],
      teaching: [
        'Certified EPIC trainer, running in-service sessions for newly joined nurses on the EPIC electronic medical records system',
        'Certified clinical preceptor for nursing students and newly joined staff, supporting their transition into practice',
        'Gives bedside teaching on clinical procedures, patient management and documentation',
        'Mentors junior staff through feedback and skills coaching'
      ],
      // Name as it appears in author lists, shown in bold
      authorName: 'Yen, K. Y.',
      publications: [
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
      ]
    }
  },
  mounted() {
    document.title = 'YEN Kai Yoong | VALUE Lab'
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
}
</style>
