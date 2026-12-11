<template>
  <div class="container member">
    <!-- Profile header -->
    <section class="card hero">
      <div class="hero-photo">
        <img v-if="photo && !photoFailed" :src="photo" :alt="name" @error="photoFailed = true" />
        <div v-else class="initials" aria-hidden="true">XL</div>
      </div>
      <div class="hero-text">
        <div class="top-line">
          <p class="eyebrow">VALUE Lab team</p>
          <router-link :to="teamPath" class="back-link">← All team members</router-link>
        </div>
        <h1>{{ name }} <span class="name-zh" lang="zh-Hans">{{ nameZh }}</span></h1>
        <p v-for="r in positions" :key="r.title" class="role"><strong>{{ r.title }}</strong>, {{ r.place }}</p>
        <p class="meta">{{ qualifications }} <span class="dot" aria-hidden="true"></span> {{ field }}</p>
        <p class="lead">{{ bio }}</p>
        <p class="contact">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
          <template v-for="(e, i) in emails" :key="e"><span v-if="i" class="sep" aria-hidden="true">·</span><a :href="'mailto:' + e">{{ e }}</a></template>
        </p>
        <ul class="profile-links">
          <li v-for="link in profiles" :key="link.label">
            <a :href="link.url" target="_blank" rel="noopener">{{ link.label }}</a>
          </li>
        </ul>
      </div>
    </section>

    <!-- Research interests -->
    <section class="card">
      <h2>Research interests</h2>
      <p class="section-lead">{{ interestsLead }}</p>
      <ul class="tick-list interests">
        <li v-for="item in interests" :key="item">{{ item }}</li>
      </ul>
    </section>

    <!-- Current roles and projects -->
    <div class="two-col">
      <section class="card">
        <h2>Current roles</h2>
        <ul class="role-list">
          <li v-for="r in positions" :key="r.title">
            <strong>{{ r.title }}</strong>
            <span>{{ r.place }}</span>
          </li>
        </ul>
        <h3>What he does</h3>
        <ul class="tick-list">
          <li v-for="duty in duties" :key="duty">{{ duty }}</li>
        </ul>
      </section>
      <section class="card">
        <h2>Projects managed</h2>
        <p class="section-lead">EuroQol Research Foundation grants he manages, led by Dr Cheng Ling Jie.</p>
        <ul class="project-list">
          <li v-for="p in projects" :key="p.title">
            <span v-if="p.name" class="tag">{{ p.name }}</span>
            <span class="project-title">{{ p.title }}</span>
          </li>
        </ul>
      </section>
    </div>

    <!-- Publications -->
    <section class="card">
      <div class="section-head">
        <h2>Publications</h2>
        <p class="hint">Publishes as Xun Li (Li, X. in bold)</p>
      </div>

      <h3>Published and accepted <span class="count">{{ publications.length }}</span></h3>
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
        <li v-for="t in oralPresentations" :key="t.title">
          <span class="authors"><template v-for="(part, i) in highlight(t.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span>. <span class="ref-title">{{ t.title }}.</span> <span class="meeting">{{ t.meeting }}.</span>
        </li>
      </ol>

      <h3>Posters <span class="count">{{ posterPresentations.length }}</span></h3>
      <ol class="refs">
        <li v-for="t in posterPresentations" :key="t.title">
          <span class="authors"><template v-for="(part, i) in highlight(t.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span>. <span class="ref-title">{{ t.title }}.</span> <span class="meeting">{{ t.meeting }}.</span>
        </li>
      </ol>
    </section>
  </div>
</template>

<script>
export default {
  name: 'EthanLi',
  data() {
    return {
      // His photo, saved as public/img/ethan-li.jpg. If the file is missing, his initials show instead.
      photo: '/img/ethan-li.jpg',
      photoFailed: false,
      // Path of the Team page in the router.
      teamPath: '/team',
      name: 'LI Xun (Ethan)',
      nameZh: '李迅',
      qualifications: 'MSc, BSc (Hons)',
      field: 'Health Economics and Outcomes Research',
      emails: ['ethan.datasci@outlook.com', 'ethan.datasci@visitor.nus.edu.sg'],
      profiles: [
        { label: 'ORCID', url: 'https://orcid.org/0009-0008-6135-508X' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/xun-ethan-li-127b3238a/' },
        { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=KfrqwZQAAAAJ&hl=en' }
      ],
      bio: 'Ethan analyses harmonised multinational survey data, including the EQ-DAPHNIE dataset of 67,178 adults in 15 countries, alongside clinical registry data. His work looks at how health and wellbeing are measured, which groups standard measures miss, and what shapes patient-reported outcomes. He also manages the lab\'s EuroQol-funded projects, including UNVEIL, RECALL and EQ-TIPS.',
      interestsLead: 'Using quantitative methods and evidence synthesis to inform health measurement and clinical decisions.',
      interests: [
        'Patient-reported outcomes and health-related quality of life (EQ-5D and EQ-HWB)',
        'Health inequalities, population norms and multinational population-health research',
        'Clinical prediction and applied machine learning',
        'Statistical modelling, clinical registry analysis and reproducible analytical workflows',
        'Systematic reviews, umbrella reviews and meta-analysis'
      ],
      positions: [
        { title: 'Data Scientist & Lab Manager', place: 'VALUE Lab' },
        { title: 'Consultant', place: 'Alice Lee Centre for Nursing Studies, Yong Loo Lin School of Medicine, National University of Singapore' }
      ],
      duties: [
        'Analyses harmonised international population-health data, including EQ-DAPHNIE (67,178 adults across 15 countries), and clinical datasets',
        'Develops reproducible statistical and machine-learning workflows, assessing performance with cross-validation, discrimination and calibration',
        'Contributes to systematic reviews, umbrella reviews and meta-analyses through protocol development, data extraction and quality assurance',
        'Coordinates EuroQol-funded projects, including UNVEIL, RECALL and EQ-TIPS',
        'Prepares manuscripts, conference abstracts, analytical reports and project presentations with multidisciplinary teams'
      ],
      projects: [
        {
          name: 'UNVEIL',
          title: 'Characterising and Explaining Socioeconomic Gradients in EQ VAS: A Multinational Analysis of Response Heterogeneity and Health Inequality Underestimation',
          year: '2026',
          funder: 'EuroQol Research Foundation'
        },
        {
          name: 'RECALL',
          title: 'A Mixed-Methods Systematic Review (with Critical Methodological Appraisal) of How Recall Periods Affect the Measurement of Health, Wellbeing and Quality of Life',
          year: '2026',
          funder: 'EuroQol Research Foundation'
        },
        {
          name: '',
          title: 'Psychometric Evaluation of EQ-TIPS and EQ-5D-Y in Malaysian Children with Autism Spectrum Disorder',
          year: '2026',
          funder: 'EuroQol Research Foundation'
        },
        {
          name: '',
          title: 'Psychometric Evaluation of the EQ-5D-Y-3L and EQ-5D-Y-5L in Vulnerable Child Populations: Implications for Assessing Health-Related Quality of Life',
          year: '2026',
          funder: 'EuroQol Research Foundation'
        },
        {
          name: '',
          title: 'Feasibility of the EQ-TIPS Latent Scale DCE: A Qualitative Study in the UK and Singapore',
          year: '2026',
          funder: 'EuroQol Research Foundation'
        }
      ],
      publications: [
        {
          authors: 'Li, X., Chern, C.W.J., Zhang, X., Vasan Thakumar, A., & Cheng, L.J., on behalf of the EQ-DAPHNIE Project Team.',
          year: '2026',
          title: 'Brief depressive and anxiety symptom measures rank alongside comorbidity burden as predictors of health-related quality of life in 15 countries',
          journal: 'BMJ Mental Health',
          details: '29(1), e303070',
          doi: 'https://doi.org/10.1136/bmjment-2026-303070'
        },
        {
          authors: 'Li, X., Teo, Q.A., Tan, J.H.J., Chern, C.W.J., Wang, W., Luo, N., Hey, H.W.D., & Cheng, L.J.',
          year: '2026',
          title: 'Longitudinal Discordance Between Functional Recovery and Patient Satisfaction After Lumbar Spine Surgery: A 2-Year Registry Study',
          journal: 'The Spine Journal',
          details: 'S1529-9430(26)00712-6. Advance online publication',
          doi: 'https://doi.org/10.1016/j.spinee.2026.10.017'
        },
        {
          authors: 'Li, X., Chern, C. W. J., Teo, A. Q. A., Tan, J. H. J., Vasan Thakumar, A., Luo, N., Hey, H. W. D., & Cheng, L.J.',
          year: '2026',
          title: 'Factors associated with preoperative health-related quality of life in patients undergoing lumbar spine surgery: a multi-ethnic Asian cohort',
          journal: 'Quality of Life Research',
          details: '35(6), 144',
          doi: 'https://doi.org/10.1007/s11136-026-04257-1'
        },
        {
          authors: 'Cheng, L.J., Vasan Thakumar, A., Secnik Boye, K., Kennedy-Martin, T., Slaap, B, Ludwig, K., Li, X., Zhang, X., & Herdman, M.',
          year: 'Accepted',
          title: 'Value sets accompanying preference-weighted generic measures of health-related quality of life: A systematic review of their availability and characteristics',
          journal: 'Value in Health',
          details: '',
          doi: ''
        },
        {
          authors: 'Cheng, L.J., Li, X., & Wang, W., on behalf of the EQ-DAPHNIE Project Team.',
          year: '2026',
          title: 'Combining caregiving and multimorbidity utility decrements in economic evaluation: evidence of additivity from 67,178 adults across 15 countries',
          journal: 'PharmacoEconomics',
          details: '',
          doi: 'https://doi.org/10.1007/s40273-026-01688-z'
        },
        {
          authors: 'Cheng, L.J., & Li, X.',
          year: '2026',
          title: 'Contemporary EQ-5D-5L Reference Values for Adults in Scotland: A Secondary Analysis of the SIPHER-HWMIC Survey',
          journal: 'Quality of Life Research',
          details: '',
          doi: 'https://doi.org/10.1007/s11136-026-04433-3'
        },
        {
          authors: 'Cheng, L.J., Li, X., & Vasan Thakumar, A.',
          year: '2026',
          title: 'EQ-5D population norms for England: comparing the UK and England EQ-5D-5L value sets, the former NICE reference-case mapping and the crosswalk',
          journal: 'Quality of Life Research',
          details: '35(11), 319',
          doi: 'https://doi.org/10.1007/s11136-026-04417-3'
        },
        {
          authors: 'Cheng, L.J., & Li, X.',
          year: '2026',
          title: 'Administration-order effects in head-to-head comparisons of the EQ-5D-3L and EQ-5D-5L descriptive systems: evidence from a randomised general-population panel in Great Britain',
          journal: 'Quality of Life Research',
          details: '35(11), 311',
          doi: 'https://doi.org/10.1007/s11136-026-04419-1'
        },
        {
          authors: 'Vasan Thakumar, A., Li, X., Shafie, A.A., & Cheng, L.J.',
          year: '2026',
          title: 'Population norms for the EQ-5D-3L and EQ-5D-5L in Peninsular Malaysia',
          journal: 'Quality of Life Research',
          details: '35(5), 122',
          doi: 'https://doi.org/10.1007/s11136-026-04231-x'
        },
        {
          authors: 'Teow, E.L., Zhang, X., Tan, W.L.B, Kong, C.H., Sivasubramanian, H., Li, X., Tan, M.K., Liau, Z.Q.G., Bansback, N., Luo, N., Tam, W.S.W., & Cheng, L.J.',
          year: '2026',
          title: 'WOMAC-Based Recovery After Total Knee Arthroplasty in a Multiethnic Asian Cohort: A 5-Year Registry-Based Study of Interval-Specific Predictors of Improvement',
          journal: 'Quality of Life Research',
          details: '35(6), 156',
          doi: 'https://doi.org/10.1007/s11136-026-04276-y'
        },
        {
          authors: 'Vasan Thakumar, A., Chua, E.S., Chern, C.W.J., Li, X., Goh, S.S.N., & Cheng, L.J.',
          year: '2026',
          title: 'Effectiveness of decision aids on decisional conflict and treatment or disease knowledge among women diagnosed with breast cancer: A systematic review and meta-analysis',
          journal: 'Journal of Cancer Survivorship',
          details: '',
          doi: 'https://doi.org/10.1007/s11764-026-02075-5'
        },
        {
          authors: 'Yeow, Y.H., Lau, S.T., Li, X., Chern, C.W.J., Zhang, X., Teo, A.Q.A., Hey, H.W.D., & Cheng, L.J.',
          year: '2026',
          title: 'Preoperative health-related quality of life across four degenerative lumbar conditions in a multi-ethnic Southeast Asian surgical cohort: a cross-sectional SF-36 analysis',
          journal: 'Quality of Life Research',
          details: '35(9), 242',
          doi: 'https://doi.org/10.1007/s11136-026-04336-3'
        }
      ],
      oralPresentations: [
        {
          authors: 'Li, X., Kausar, S.H., Vasan Thakumar, A. & Cheng, L.J., on behalf of the EQ-DAPHNIE Project Team',
          title: 'Data-driven EQ-HWB wellbeing phenotypes across nine countries',
          meeting: '43rd EuroQol Plenary Meeting, Lisbon, Portugal, 22–25 September 2026'
        },
        {
          authors: 'Cheng, L.J., Li, X., Bansback, N. & Luo, N., on behalf of the EQ-DAPHNIE Project Team',
          title: 'Do EQ-5D-5L population norms need updating after COVID-19? Evidence from Singapore and England',
          meeting: '43rd EuroQol Plenary Meeting, Lisbon, Portugal, 22–25 September 2026'
        },
        {
          authors: 'Vasan Thakumar, A., Li, X. & Cheng, L.J., on behalf of the EQ-DAPHNIE Project Team',
          title: 'Frame valence determines cross-country wellbeing conclusions: positively and negatively framed EQ-HWB measures yield opposing Japan-China contrasts that reverse with age',
          meeting: '43rd EuroQol Plenary Meeting, Lisbon, Portugal, 22–25 September 2026'
        },
        {
          authors: 'Cheng, L.J., Vasan Thakumar, A., Secnik Boye, K., Kennedy-Martin, T., Slaap, B., Ludwig, K., Li, X., Zhang, X. & Herdman, M',
          title: 'Value sets for AQoL, EQ-5D, HUI, QWB and SF-6D across Asian and Pacific regions: a systematic review of availability and methodological characteristics',
          meeting: '3rd EuroQol Asia Regional Meeting, Singapore, 2026'
        }
      ],
      posterPresentations: [
        {
          authors: 'Li, X. & Cheng, L.J., on behalf of the EQ-DAPHNIE Project Team',
          title: 'Cross-national VAS-EQ-5D discordance across 15 countries: Hofstede Uncertainty Avoidance is associated with systematic reporting differences',
          meeting: '43rd EuroQol Plenary Meeting, Lisbon, Portugal, 22–25 September 2026'
        },
        {
          authors: 'Li, X., Vasan Thakumar, A., Cheng, J.Y. & Cheng, L.J., on behalf of the EQ-DAPHNIE Project Team',
          title: 'Socioeconomic gradients in EQ-VAS persist within identical EQ-5D-5L health profiles: comparative evidence from Japan and China',
          meeting: '3rd EuroQol Asia Regional Meeting, Singapore, 2026'
        },
        {
          authors: 'Li, X., Teo, A., Vasan Thakumar, A., Luo, N., Hey, H.W.D. & Cheng, L.J',
          title: 'Factors Associated with Preoperative Health-Related Quality of Life in Patients Undergoing Surgery for Degenerative Lumbar Spine Conditions: A Cross-Sectional EQ-5D Study in a Multi-Ethnic Asian Population',
          meeting: 'ISPOR 2026, Philadelphia, PA, USA, 17–20 May 2026'
        },
        {
          authors: 'Cheng, L.J., Li, X., Chern, C.W.J., Teo, A.Q.A., Luo, N. & Hey, H.W.D',
          title: 'Durability and discordance between functional outcomes and patient satisfaction after lumbar surgery: a 2-year registry study',
          meeting: '33rd ISOQOL Annual Conference, Prague, Czech Republic, 18–21 October 2026'
        },
        {
          authors: 'Cheng, L.J., Vasan Thakumar, A., Li, X., Verstraete, J., Roudijk, B., Luo, N. & Rivero-Arias, O',
          title: 'Evaluating the feasibility of discrete choice experiments to value EQ-TIPS-5L health states in children aged 0–4 years: a qualitative study',
          meeting: '33rd ISOQOL Annual Conference, Prague, Czech Republic, 18–21 October 2026'
        },
        {
          authors: 'Cheng, L.J., Teo, A.Q.A., Li, X., Hey, H.W.D. & Luo, N',
          title: 'Perioperative patient-reported outcome data produce larger anchor-based minimally important differences than postoperative data',
          meeting: '33rd ISOQOL Annual Conference, Prague, Czech Republic, 18–21 October 2026'
        },
        {
          authors: 'Cheng, L.J., Li, X. & Vasan Thakumar, A., on behalf of the EQ-DAPHNIE Project Team',
          title: 'Upstream predictors of EQ-5D-5L utility across 15 countries in EQ-DAPHNIE',
          meeting: '43rd EuroQol Plenary Meeting, Lisbon, Portugal, 22–25 September 2026'
        },
        {
          authors: 'Vasan Thakumar, A., Li, X., Verstraete, J., Roudijk, B., Luo, N., Rivero-Arias, O. & Cheng, L.J',
          title: 'Feasible but cognitively complex: latent-scale discrete choice experiments for valuing EQ-TIPS-5L in children aged 0-4 years',
          meeting: '43rd EuroQol Plenary Meeting, Lisbon, Portugal, 22–25 September 2026'
        },
        {
          authors: 'Cheng, L.J., Li, X., Shou, Y., Subramaniam, M., Bansback, N. & Luo, N',
          title: 'Poorer population health and widening health inequalities in a multi-ethnic Asian population four years after COVID-19: a comparative cross-sectional study',
          meeting: '3rd EuroQol Asia Regional Meeting, Singapore, 2026'
        },
        {
          authors: 'Cheng, L.J., Li, X., Shou, Y., Subramaniam, M., Bansback, N. & Luo, N',
          title: 'Declining Population Health and Widening Health Inequalities: A Pre Post Pandemic Analysis in a Multi Ethnic Asian Population',
          meeting: 'ISPOR 2026, Philadelphia, PA, USA, 17–20 May 2026'
        },
        {
          authors: 'Cheng, L.J., Vasan Thakumar, A., Zhang, X., Li, X., Slaap, B., Kennedy-Martin, T., Secnik Boye, K. & Herdman, M',
          title: 'Value Sets for AQOL, EQ-5D, HUI, QWB and SF-6D: A Systematic Review of Their Availability and Characteristics',
          meeting: 'ISPOR 2026, Philadelphia, PA, USA, 17–20 May 2026'
        },
        {
          authors: 'Vasan Thakumar, A., Li, X., Kennedy-Martin, T., Zhang, X., Slaap, B., Herdman, M., Boye, K.S. & Cheng, L.J',
          title: 'A Methodological Review of Valuation Studies for the EQ-5D-5L: Evolving Practices and Lessons from the EQ-5D-3L',
          meeting: 'ISPOR 2026, Philadelphia, PA, USA, 17–20 May 2026'
        },
        {
          authors: 'Vasan Thakumar, A., Li, X. & Cheng, L.J',
          title: 'Modelling Health System Capacity and Measurement Dispersion to Explain Cross-National Variation in EQ-VT Utility Values',
          meeting: 'ISPOR 2026, Philadelphia, PA, USA, 17–20 May 2026'
        }
      ]
    }
  },
  mounted() {
    document.title = 'LI Xun (Ethan) 李迅 | VALUE Lab'
  },
  methods: {
    // Splits an author string so "Li, X." can be shown in bold without using v-html
    highlight(authors) {
      return authors
        .split(/(Li, X\.)/)
        .filter(text => text !== '')
        .map(text => ({ text, me: text === 'Li, X.' }))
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

.role-list {
  list-style: none;
  margin: 0 0 6px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.role-list strong {
  display: block;
  color: #1b2a3a;
}

.role-list span {
  display: block;
  font-size: 0.92em;
  line-height: 1.5;
  color: #4a5a6c;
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
  }
}
</style>
