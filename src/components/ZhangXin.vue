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

    <!-- Expertise -->
    <section class="card">
      <h2>Areas of expertise</h2>
      <ul class="tick-list interests">
        <li v-for="item in expertise" :key="item">{{ item }}</li>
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

    <!-- Memberships and awards -->
    <section class="card">
      <h2>Memberships and awards</h2>
      <ul class="tick-list interests">
        <li v-for="item in memberships" :key="item">{{ item }}</li>
      </ul>
    </section>

    <!-- Grants and projects -->
    <section class="card">
      <h2>Research grants and projects</h2>
      <ul class="project-list grid">
        <li v-for="g in grants" :key="g.title">
          <span class="tag">{{ g.role }}</span>
          <span class="project-title">{{ g.title }}</span>
          <span class="project-meta">{{ g.funder }} · {{ g.years }}</span>
        </li>
      </ul>
    </section>

    <!-- Publications -->
    <section class="card">
      <div class="section-head">
        <h2>Publications</h2>
        <p class="hint">{{ authorName }} in bold</p>
      </div>

      <h3>Journal articles <span class="count">{{ publications.length }}</span></h3>
      <ol class="refs">
        <li v-for="p in publications" :key="p.title">
          <span class="authors"><template v-for="(part, i) in highlight(p.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span> ({{ p.year }}). <span class="ref-title">{{ stop(p.title) }}</span> <em>{{ p.journal }}</em><template v-if="p.details">, {{ p.details }}</template>.<template v-if="p.doi">{{ ' ' }}<a :href="p.doi" target="_blank" rel="noopener" class="doi">{{ p.doi.replace('https://', '') }}</a></template>
        </li>
      </ol>

      <h3>Articles in Chinese <span class="count">{{ chinesePublications.length }}</span></h3>
      <ol class="refs">
        <li v-for="p in chinesePublications" :key="p.title">
          <span class="authors"><template v-for="(part, i) in highlight(p.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span> ({{ p.year }}). <span class="ref-title">{{ p.title }}</span> <span class="title-zh" lang="zh-Hans">[{{ p.titleZh }}].</span> <em>{{ p.journal }}</em><template v-if="p.details">, {{ p.details }}</template>.
        </li>
      </ol>
    </section>

    <!-- Conference presentations -->
    <section class="card">
      <h2>Conference presentations</h2>

      <h3>Oral presentations <span class="count">{{ oralPresentations.length }}</span></h3>
      <ol class="refs">
        <li v-for="t in oralPresentations" :key="t.title + t.meeting">
          <span class="authors"><template v-for="(part, i) in highlight(t.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span><template v-if="!t.authors.endsWith('.')">.</template> <span class="ref-title">{{ stop(t.title) }}</span> <span class="meeting">{{ t.meeting }}.</span><template v-if="t.award">{{ ' ' }}<span class="award">{{ t.award }}</span></template>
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
  name: 'ZhangXin',
  data() {
    return {
      // Her photo, saved as public/img/zhang-xin.jpg. If the file is missing, her initials show instead.
      photo: '/img/zhang-xin.jpg',
      photoFailed: false,
      initials: 'XZ',
      // Path of the Team page in the router.
      teamPath: '/team',
      name: 'ZHANG Xin',
      nameZh: '张欣',
      positions: [
        { title: 'Health Outcomes Specialist', place: 'VALUE Lab' },
        { title: 'Research Fellow', place: 'Saw Swee Hock School of Public Health, National University of Singapore' }
      ],
      qualifications: 'PhD, MSc, BSc (Hons)',
      field: 'Health Economics and Outcomes Research',
      emails: ['xinzhang@nus.edu.sg'],
      // Profile buttons. A button only shows once its url is filled in, so paste the address between the quotes.
      profiles: [
        { label: 'NUS profile', url: 'https://sph.nus.edu.sg/faculty-directory/zhang-xin/' },
        { label: 'ORCID', url: 'https://orcid.org/0000-0002-7678-4468' },
        { label: 'LinkedIn', url: '' },
        { label: 'Google Scholar', url: '' }
      ],
      bio: 'Xin is a member of VALUE Lab and a Postdoctoral Research Fellow at the Saw Swee Hock School of Public Health, National University of Singapore. Her research focuses on the development, validation and application of preference-based health and wellbeing outcome measures in clinical and HTA settings. Her expertise spans the use of mixed methods to develop new measures, psychometric validation, valuation techniques, estimation of minimally important differences, and analysis of longitudinal clinical registry data. She has led and managed research projects funded by the EuroQol Research Foundation and the National Medical Research Council (NMRC) of Singapore.',
      expertise: [
        'Developing new preference-based health and wellbeing outcome measures with mixed methods',
        'Psychometric validation of patient-reported outcome measures',
        'Health state valuation techniques',
        'Estimating minimally important differences',
        'Analysis of longitudinal clinical registry data',
        'Applying outcome measures in clinical and HTA settings'
      ],
      experience: [
        { years: '2024–now', role: 'Postdoctoral Research Fellow', place: 'Saw Swee Hock School of Public Health, National University of Singapore' },
        { years: '2018–2019', role: 'Clinical Nursing Practice', place: 'Renmin Hospital of Peking University, Beijing, China', note: 'During her master’s training' },
        { years: '2015–2016', role: 'Clinical Nursing Practice', place: 'Jiangsu Hospital of Chinese Medicine, Nanjing, China', note: 'During her bachelor’s training' }
      ],
      education: [
        {
          years: '2019–2024',
          degree: 'PhD, Health Economics and Outcomes Research',
          place: 'University Medical Center Groningen, University of Groningen, Netherlands',
          note: 'Thesis on CS-Base, a new generic preference-based health outcome measure'
        },
        { years: '2016–2019', degree: 'MSc, Nursing (Honoured Graduate)', place: 'School of Nursing, Peking University, China' },
        { years: '2011–2016', degree: 'BSc, Nursing (Honoured Graduate)', place: 'School of Nursing, Nanjing University of Chinese Medicine, China' }
      ],
      memberships: [
        'Member, PROMIS Health Organization (2025–2026)',
        'Member, EuroQol PhD Network (2022–2024)',
        'Member, Nursing Branch of the China Association of Gerontology and Geriatrics (2019–2023)',
        'Scholarship Award, 11th Annual PROMIS International Conference (2025)',
        'Outstanding Thesis Award, annual meeting of the Nursing Branch of the China Association of Gerontology and Geriatrics (2019)'
      ],
      grants: [
        {
          role: 'PI',
          title: 'Transitioning between the EQ-5D-Y-5L and EQ-5D-5L in Chinese adolescents aged 12–18 years with atopic dermatitis or mental health problems',
          funder: 'EuroQol Research Foundation',
          years: '2026–2028'
        },
        {
          role: 'PI',
          title: 'Assessing validity, test-retest reliability and responsiveness of the EQ-5D-5L with bolt-ons in patients with atopic dermatitis in China: A mixed-methods study',
          funder: 'EuroQol Research Foundation',
          years: '2025–2027'
        },
        {
          role: 'Project Manager',
          title: 'Using patient-reported outcome measures to improve the use of elective orthopaedic surgeries: Development and evaluation of a treatment decision support intervention for patients with knee osteoarthritis',
          funder: 'National Medical Research Council (NMRC) HPHSR Clinician Scientist Award (Senior Investigator)',
          years: '2024–2027'
        },
        {
          role: 'Co-I',
          title: 'Minimally important difference estimation for generic (EQ-5D-5L, PROMIS-10) and cancer-specific (EORTC QLQ-C30 and FACT-G) patient-reported outcome measures in gastrointestinal cancer',
          funder: 'Renji Hospital, Shanghai',
          years: '2025–2027'
        },
        {
          role: 'Co-I',
          title: 'A head-to-head comparison of construct validity and responsiveness between the EQ-5D-5L and EQ-HWB-9 in gastrointestinal cancer patients undergoing anticancer treatment',
          funder: 'EuroQol Research Foundation',
          years: '2025–2026'
        },
        {
          role: 'Project Manager',
          title: 'A systematic review of EQ-5D-5L validation studies',
          funder: 'EuroQol Research Foundation',
          years: '2024–2026'
        },
        {
          role: 'Collaborator',
          title: 'Evaluating value sets for multi-attribute utility instruments: A comprehensive analysis',
          funder: 'EuroQol Research Foundation',
          years: '2025–2026'
        },
        {
          role: 'Collaborator',
          title: 'Decision-analytic models to assess the cost-effectiveness of infant and neonatal interventions: An umbrella review',
          funder: 'NUS Overseas Postdoctoral Fellowship',
          years: '2025–2026'
        }
      ],
      // Name as it appears in author lists, shown in bold
      authorName: 'Zhang, X.',
      publications: [
        {
          authors: 'Zhang, X., Ji, M., Wang, L., & Luo, N.',
          year: '2026',
          title: 'Are preference-based cancer-specific measures more sensitive than generic measures? A comparison of EQ-5D-5L, SF-6Dv2, FACT-8D and QLU-C10D in gastrointestinal cancer',
          journal: 'Value in Health',
          details: '29(11), 2084–2092',
          doi: 'https://doi.org/10.1016/j.jval.2026.06.009'
        },
        {
          authors: 'Zhang, X., Cheng, L. J., Zhou, T., Luo, N., & Ji, M.',
          year: '2026',
          title: 'Construct validity and responsiveness of the EQ-HWB-9 in patients with gastric, pancreatic, and colorectal cancer',
          journal: 'Health and Quality of Life Outcomes',
          details: '',
          doi: 'https://doi.org/10.1186/s12955-026-02620-x'
        },
        {
          authors: 'Cheng, L. J., Vasan Thakumar, A., Secnik Boye, K., Kennedy-Martin, T., Slaap, B., Ludwig, K., Li, X., Zhang, X., & Herdman, M.',
          year: '2026',
          title: 'Value sets accompanying preference-weighted generic measures of health-related quality of life: A systematic review of their availability and characteristics',
          journal: 'Value in Health',
          details: 'Advance online publication',
          doi: 'https://doi.org/10.1016/j.jval.2026.11.005'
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
          authors: 'Teow, E. L., Zhang, X., Tan, W. L. B., Kong, C. H., Sivasubramanian, H., Li, X., Tan, M. K., Liau, Z. Q. G., Bansback, N., Luo, N., Tam, W. S. W., & Cheng, L. J.',
          year: '2026',
          title: 'WOMAC-based recovery after total knee arthroplasty in a multiethnic Asian cohort: A 5-year registry-based study of interval-specific predictors of improvement',
          journal: 'Quality of Life Research',
          details: '35(6), 156',
          doi: 'https://doi.org/10.1007/s11136-026-04276-y'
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
          authors: 'Zhang, X., Vermeulen, K. M., Veeger, N. J. G. M., Jabrayilov, R., & Krabbe, P. F. M.',
          year: '2024',
          title: 'Generating utilities for the Château-Santé Base: A novel, generic, and patient-centered health-outcome measure',
          journal: 'Value in Health',
          details: '27(10), 1426–1435',
          doi: 'https://doi.org/10.1016/j.jval.2024.06.013'
        },
        {
          authors: 'Zhang, X., Vermeulen, K. M., & Krabbe, P. F. M.',
          year: '2024',
          title: 'Different frameworks, similar results? Head-to-head comparison of the generic preference-based health-outcome measures CS-Base and EQ-5D-5L',
          journal: 'Applied Health Economics and Health Policy',
          details: '22(2), 227–242',
          doi: 'https://doi.org/10.1007/s40258-023-00837-1'
        },
        {
          authors: 'Zhang, X., & Krabbe, P. F. M.',
          year: '2023',
          title: 'From simple to even simpler, but not too simple: A head-to-head comparison of the Better-Worse and Drop-Down methods for measuring patient health status',
          journal: 'BMC Medical Research Methodology',
          details: '23(1), 299',
          doi: 'https://doi.org/10.1186/s12874-023-02119-9'
        },
        {
          authors: 'Zhang, X., Vermeulen, K. M., & Krabbe, P. F. M.',
          year: '2023',
          title: 'Health status of US patients with one or more health conditions: Using a novel electronic PROM producing single metric measures',
          journal: 'Medical Care',
          details: '61(11), 765–771',
          doi: 'https://doi.org/10.1097/MLR.0000000000001919'
        },
        {
          authors: 'Ties, D., Singh, T. K., Zhang, X., van Veghel, D., Schalkers, I., Groot, H. E., Krabbe, P. F. M., & van der Harst, P.',
          year: '2022',
          title: 'What really matters: A patient-centered instrument to evaluate health-related quality of life in cardiovascular disease',
          journal: 'European Heart Journal: Quality of Care and Clinical Outcomes',
          details: '8(7), 722–729',
          doi: 'https://doi.org/10.1093/ehjqcco/qcab079'
        }
      ],
      chinesePublications: [
        {
          authors: 'Tian, J., Liu, Y., Zhang, S., Wang, W., Gongye, H., & Zhang, X.',
          year: '2019',
          title: 'Translation and reliability and validity testing of the Chinese version of the interRAI Home Care',
          titleZh: '家庭护理评估量表的汉化和信效度检验',
          journal: 'Chinese Journal of Nursing',
          details: '54(2), 199–205'
        },
        {
          authors: 'Zhang, X., Tian, J., Gongye, H., He, F., Liu, Y., Zhang, S., Xie, H., Guo, G., & Pei, X.',
          year: '2018',
          title: 'The current status and related factors of dysphagia among community-dwelling older adults',
          titleZh: '社区老人吞咽障碍发生现状及影响因素分析',
          journal: 'Chinese Journal of Modern Nursing',
          details: '24(26), 3117–3123'
        },
        {
          authors: 'Gongye, H., Tian, J., Zhang, X., Lu, Y., Li, X., & Li, L.',
          year: '2018',
          title: 'Research progress on the application of computer cognitive training in older adults',
          titleZh: '计算机认知训练在老年群体中的应用研究进展',
          journal: 'Journal of Nursing Science',
          details: '33(12)'
        },
        {
          authors: 'Gongye, H., Liu, Y., Tian, J., Zhang, X., Tang, J., & Chen, J.',
          year: '2017',
          title: 'Intervention effect of cognitive training on community-dwelling older adults with cognitive impairment: A community participatory action research',
          titleZh: '认知训练对社区认知功能衰退老年人的干预效果研究：一项社区参与式行动研究',
          journal: 'Acta Neuropharmacologica',
          details: '(3), 51–52'
        },
        {
          authors: 'Zhang, X., Wang, D., Chen, L., & Zhang, H.',
          year: '2016',
          title: 'The level and influencing factors of undergraduate nursing students’ positive willingness for nursing practice',
          titleZh: '护理专业本科生从事护理工作积极意愿及影响因素研究',
          journal: 'Chinese Journal of Nursing Education',
          details: '13(7), 528–532'
        },
        {
          authors: 'Zhang, X., Yue, R., Lu, K., & Zhang, H.',
          year: '2015',
          title: 'Application of positive psychology in nursing: A literature review',
          titleZh: '积极心理学在护理领域的应用进展',
          journal: 'Chinese Journal of Nursing Education',
          details: '12(9), 712–714'
        }
      ],
      oralPresentations: [
        {
          authors: 'Cheng, L. J., Vasan Thakumar, A., Secnik Boye, K., Kennedy-Martin, T., Slaap, B., Ludwig, K., Li, X., Zhang, X., & Herdman, M.',
          title: 'Value sets for AQoL, EQ-5D, HUI, QWB and SF-6D across Asian and Pacific regions: A systematic review of availability and methodological characteristics',
          meeting: '3rd EuroQol Asia Regional Meeting, Singapore, 9–10 June 2026'
        },
        {
          authors: 'Yeow, Y. H., Lau, S. T., Chern, C. W. J., Zhang, X., & Cheng, L. J.',
          title: 'Health-related quality of life and associated factors among preoperative surgical patients with degenerative lumbar conditions: A cross-sectional study',
          meeting: '29th East Asian Forum of Nursing Scholars (EAFONS 2026), Singapore, 26–28 February 2026'
        },
        {
          authors: 'Vasan Thakumar, A., Kennedy-Martin, T., Zhang, X., Slaap, B., Herdman, M., & Cheng, L. J.',
          title: 'How far have we come with EQ-5D-5L value sets? A systematic review and lessons learnt from general population and patient valuation studies',
          meeting: '42nd EuroQol Plenary Meeting, Vienna, Austria, 23–26 September 2025'
        },
        {
          authors: 'Zhang, X., Vermeulen, K. M., & Krabbe, P. F. M.',
          title: 'Health status of US patients with one or more health conditions: Using a novel electronic PROM producing single metric measures',
          meeting: 'ISOQOL 2023 Annual Conference, Calgary, Canada, October 2023'
        },
        {
          authors: 'Zhang, X., Vermeulen, K. M., & Krabbe, P. F. M.',
          title: 'Different frameworks, similar results? A head-to-head comparison of EQ-5D-5L and CS-Base',
          meeting: 'EuroQol Plenary Meeting, Chicago, USA, September 2022'
        },
        {
          authors: 'Zhang, X., Liu, X., Guo, G., et al.',
          title: 'Adaptation of the volume-viscosity swallow test based on the International Dysphagia Diet Standardisation Initiative framework and evaluation of its effectiveness among older adults in China',
          meeting: 'Annual Meeting of the Nursing Branch of the China Association of Gerontology and Geriatrics, Beijing, China, 2019',
          award: 'Outstanding Thesis Award'
        }
      ],
      posterPresentations: [
        {
          authors: 'Cheng, L. J., Vasan Thakumar, A., Zhang, X., Li, X., Slaap, B., Kennedy-Martin, T., Secnik Boye, K., & Herdman, M.',
          title: 'Value sets for AQoL, EQ-5D, HUI, QWB and SF-6D: A systematic review of their availability and characteristics',
          meeting: 'ISPOR 2026, Philadelphia, PA, USA, 17–20 May 2026'
        },
        {
          authors: 'Vasan Thakumar, A., Li, X., Kennedy-Martin, T., Zhang, X., Slaap, B., Herdman, M., Boye, K. S., & Cheng, L. J.',
          title: 'A methodological review of valuation studies for the EQ-5D-5L: Evolving practices and lessons from the EQ-5D-3L',
          meeting: 'ISPOR 2026, Philadelphia, PA, USA, 17–20 May 2026'
        },
        {
          authors: 'Zhang, X., Cheng, L. J., Qian, Y., Tan, W. L. B., Bansback, N., Tam, W. S. W., He, H., Po, H. H., Tan, M., Liau, G., Pang, K. C., Sivasubramanian, H., & Luo, N.',
          title: 'Patient-reported outcomes after total knee arthroplasty: A comparison across TKA procedures and PRO domains',
          meeting: 'ISPOR Europe 2025, Glasgow, United Kingdom, 9–12 November 2025'
        },
        {
          authors: 'Vasan Thakumar, A., Kennedy-Martin, T., Boye, K. S., Zhang, X., Slaap, B., Herdman, M., & Cheng, L. J.',
          title: 'How far have we come with EQ-5D-5L value sets? An updated systematic literature review of 55 valuation studies',
          meeting: 'ISPOR Europe 2025, Glasgow, United Kingdom, 9–12 November 2025'
        },
        {
          authors: 'Zhang, X., Vasan Thakumar, A., Luo, N., & Cheng, L. J.',
          title: 'A systematic review and head-to-head comparison of EQ-5D and PROPr: Psychometric performance and distributional patterns',
          meeting: '11th Annual PROMIS International Conference, Milwaukee, Wisconsin, USA, 26–28 October 2025'
        },
        {
          authors: 'Zhang, X., Yang, Z., & Luo, N.',
          title: 'Exploring self-administered time trade-off valuation of EQ-5D-5L health states: Is it feasible and how does it compare with cTTO?',
          meeting: 'EuroQol Plenary Meeting, Noordwijk, Netherlands, 2024'
        },
        {
          authors: 'Krabbe, P. F. M., & Zhang, X.',
          title: 'A novel method to measure health',
          meeting: 'ISPOR Europe 2022, Vienna, Austria, 2022'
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
    document.title = 'ZHANG Xin | VALUE Lab'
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
