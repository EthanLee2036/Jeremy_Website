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
        <h1>{{ name }}</h1>
        <p v-for="r in currentPositions" :key="r.title" class="role"><strong>{{ r.title }}</strong>, {{ r.place }}<span v-if="r.note" class="role-note">{{ r.note }}</span></p>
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

    <!-- Expertise -->
    <section class="card">
      <h2>Areas of expertise</h2>
      <ul class="tick-list interests">
        <li v-for="item in expertise" :key="item">{{ item }}</li>
      </ul>
    </section>

    <!-- Experience and service -->
    <div class="two-col">
      <section class="card">
        <h2>Experience</h2>
        <ul class="timeline">
          <li v-for="e in currentExperience" :key="e.role + e.years">
            <span class="years">{{ e.years }}</span>
            <div>
              <strong>{{ e.role }}</strong>
              <span class="place">{{ e.place }}</span>
              <span v-if="e.note" class="role-note">{{ e.note }}</span>
            </div>
          </li>
        </ul>
      </section>
      <section class="card">
        <h2>Professional service</h2>
        <ul class="tick-list">
          <li v-for="item in service" :key="item">{{ item }}</li>
        </ul>
      </section>
    </div>

    <!-- Grants and VALUE Lab projects -->
    <section class="card">
      <h2>Research grants and projects</h2>
      <h3>EuroQol Research Foundation grants</h3>
      <ul class="project-list grid">
        <li v-for="g in grants" :key="g.title">
          <span class="tag">{{ g.role }}</span>
          <span class="project-title">{{ g.title }}</span>
          <span class="project-meta">{{ g.year }}</span>
        </li>
      </ul>
      <h3>Ongoing VALUE Lab projects, led by Dr Cheng Ling Jie</h3>
      <ul class="project-list grid">
        <li v-for="p in labProjects" :key="p.title">
          <span class="tag">{{ p.role }}</span>
          <span class="project-title">{{ p.title }}</span>
        </li>
      </ul>
    </section>

    <!-- Publications -->
    <section class="card">
      <div class="section-head">
        <h2>Publications</h2>
        <p class="hint">{{ authorNames[0] }} in bold</p>
      </div>

      <h3>Journal articles <span class="count">{{ publications.length }}</span></h3>
      <ol class="refs">
        <li v-for="p in publications" :key="p.title">
          <span class="authors"><template v-for="(part, i) in highlight(p.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span> ({{ p.year }}). <span class="ref-title">{{ p.title }}.</span> <em>{{ p.journal }}</em><template v-if="p.details">, {{ p.details }}</template>.<template v-if="p.doi">{{ ' ' }}<a :href="p.doi" target="_blank" rel="noopener" class="doi">{{ p.doi.replace('https://', '') }}</a></template>
        </li>
      </ol>

      <h3>Book chapter</h3>
      <ol class="refs">
        <li>
          <span class="authors"><template v-for="(part, i) in highlight(bookChapter.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span> ({{ bookChapter.year }}). <span class="ref-title">{{ bookChapter.title }}.</span> In {{ bookChapter.editors }}, <em>{{ bookChapter.book }}</em> ({{ bookChapter.details }}). {{ bookChapter.publisher }}.
        </li>
      </ol>
    </section>

    <!-- Talks and conference presentations -->
    <section class="card">
      <h2>Talks and conference presentations</h2>

      <h3>Invited talks <span class="count">{{ invitedTalks.length }}</span></h3>
      <ol class="refs">
        <li v-for="t in invitedTalks" :key="t.title">
          <span class="ref-title">{{ t.title }}.</span> <span class="meeting">{{ t.meeting }}.</span>
        </li>
      </ol>

      <h3>Oral and paper presentations <span class="count">{{ oralPresentations.length }}</span></h3>
      <ol class="refs">
        <li v-for="t in oralPresentations" :key="t.title + t.meeting">
          <span class="authors"><template v-for="(part, i) in highlight(t.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span>. <span class="ref-title">{{ t.title }}.</span> <span class="meeting">{{ t.meeting }}.</span>
        </li>
      </ol>

      <h3>Posters <span class="count">{{ posterPresentations.length }}</span></h3>
      <ol class="refs">
        <li v-for="t in posterPresentations" :key="t.title + t.meeting">
          <span class="authors"><template v-for="(part, i) in highlight(t.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span>. <span class="ref-title">{{ t.title }}.</span> <span class="meeting">{{ t.meeting }}.</span>
        </li>
      </ol>
    </section>
  </div>
</template>

<script>
export default {
  name: 'AnnushiahVasanThakumar',
  data() {
    return {
      // Her photo, saved as public/img/annushiah-vasan-thakumar.jpg. If the file is missing, her initials show instead.
      photo: '/img/annushiah-vasan-thakumar.jpg',
      photoFailed: false,
      initials: 'AV',
      // Path of the Team page in the router.
      teamPath: '/team',
      name: 'Dr Annushiah Vasan Thakumar',
      // Promotion to Senior Lecturer. Until this date the page shows "Lecturer" with a note;
      // from this date it shows "Senior Lecturer" on its own, with no need to edit or redeploy.
      promotion: {
        from: '2027-01-01T00:00:00+08:00',
        label: 'January 2027',
        title: 'Senior Lecturer',
        previousTitle: 'Lecturer',
        startYear: '2027',
        previousYears: '2024–2026'
      },
      positions: [
        { title: 'Health Preference and HEOR Specialist', place: 'VALUE Lab' },
        { title: 'Lecturer', place: 'School of Pharmacy, Faculty of Health and Medical Sciences, Taylor\'s University, Malaysia', promoted: true }
      ],
      qualifications: 'PhD',
      field: 'Health economics and health preference research',
      emails: ['annushiah.vasanthakumar@taylors.edu.my'],
      profiles: [
        { label: 'Taylor\'s profile', url: 'https://expert.taylors.edu.my/profile/annushiah.vasanthakumar' },
        { label: 'ORCID', url: 'https://orcid.org/0000-0001-7261-1255' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/annushiah-vasan-thakumar-4b2358a4' },
        { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=mNXeCbwAAAAJ&hl=en' }
      ],
      bio: 'Annushiah is a health economist working on health preference valuation and patient-reported outcomes. Her doctoral work at Universiti Sains Malaysia produced the first EQ-5D-5L value set for Malaysia, which the Malaysian Pharmacoeconomics Guideline 2019 now recommends for economic evaluations. As a research fellow at the Saw Swee Hock School of Public Health, National University of Singapore, supported by the SG Academies South-East Asia Fellowship, she went on to lead the first EQ-5D-Y-3L value set for Malaysia and the first EQ-5D-5L adult value set for Singapore.',
      expertise: [
        'Health preference valuation and EQ-5D value sets for Southeast Asian populations',
        'Patient-reported outcomes and health-related quality of life measurement',
        'Valuation methods, including time trade-off and discrete choice experiments',
        'Psychometric validation of outcome measures',
        'Systematic reviews and meta-analysis',
        'Health economic modelling, survey methodology and statistical modelling'
      ],
      experience: [
        { years: '2024–present', role: 'Lecturer', place: 'School of Pharmacy, Faculty of Health and Medical Sciences, Taylor\'s University, Malaysia', promoted: true },
        { years: '2022–2024', role: 'Research Fellow', place: 'Saw Swee Hock School of Public Health, National University of Singapore (PI: Associate Professor Luo Nan; SG Academies South-East Asia Fellowship)' },
        { years: '2021–2022', role: 'Part-time Researcher', place: 'Discipline of Social and Administrative Pharmacy, Universiti Sains Malaysia' },
        { years: '2020–2021', role: 'Post-doctoral Bridging Grant Recipient', place: 'EuroQol Research Foundation' },
        { years: '2019–2020', role: 'Research Assistant', place: 'Discipline of Social and Administrative Pharmacy, Universiti Sains Malaysia' }
      ],
      grants: [
        { role: 'PI', title: 'Psychometric Evaluation of EQ-TIPS and EQ-5D-Y in Malaysian Children with Autism Spectrum Disorder', year: '2026' },
        { role: 'Co-I', title: 'Project RECALL: A Mixed-Methods Systematic Review (with Critical Methodological Appraisal) of How Recall Periods Affect the Measurement of Health, Wellbeing and Quality of Life', year: '2026' },
        { role: 'Co-I', title: 'How do HTA practitioners and researchers in Asia perceive EuroQol instruments?', year: '2025' },
        { role: 'Co-I', title: 'Evaluating Value Sets for Multi-Attribute Utility Instruments: A Comprehensive Analysis', year: '2025' },
        { role: 'Co-I', title: 'Unravelling the puzzle of low TTO values for establishing a trustworthy EQ-5D-5L value set for Singapore', year: '2023' },
        { role: 'Co-I', title: 'Valuation of EQ-5D-5L for the Malaysian Population', year: '2016–2019' }
      ],
      labProjects: [
        { role: 'Co-I', title: 'Home-Based Multidimensional Survivorship Programmes for Breast Cancer Survivors' },
        { role: 'Collaborator', title: 'Feasibility of the EQ-TIPS-5L Latent Scale DCE: A Qualitative Study in the UK and Singapore' },
        { role: 'Collaborator', title: 'Decision-Analytical Models to Assess Cost-Effectiveness of Infant and Neonatal Interventions: An Umbrella Review Protocol' }
      ],
      service: [
        'Journal reviewer for Value in Health, Quality of Life Research, Health and Quality of Life Outcomes, PLOS ONE, Value in Health Regional Issues, Scientific Reports and Systematic Reviews',
        'Abstract reviewer for ISPOR, ISPOR Europe, ISOQOL and the CADTH Symposium',
        'Chairperson, Human Ethics Committee, School of Pharmacy, Taylor\'s University (2025–2026)',
        'Founding committee member, NUS Saw Swee Hock School of Public Health Research Fellow Committee (2023–2024)',
        'Chairperson, Malaysian EQ-5D-5L Value Set Symposium and Workshop (2019)',
        'Member of ISOQOL and the ISPOR Special Interest Group, and Associate Member of the Malaysian Paediatric Association'
      ],
      // Name as it appears in author lists, shown in bold
      authorNames: ['Vasan Thakumar, A.', 'Vasan Thakumar A'],
      publications: [
        {
          authors: 'Cheng, L. J., Vasan Thakumar, A., Boye, K. S., Kennedy-Martin, T., Slaap, B., Ludwig, K., Li, X., Zhang, X., & Herdman, M.',
          year: '2026',
          title: 'Value sets accompanying preference-weighted generic measures of health-related quality of life in adults: A systematic review of their availability and characteristics',
          journal: 'Value in Health',
          details: 'Advance online publication',
          doi: 'https://doi.org/10.1016/j.jval.2026.11.005'
        },
        {
          authors: 'Cheng, L. J., Li, X., & Vasan Thakumar, A.',
          year: '2026',
          title: 'EQ-5D population norms for England: Comparing the UK and England EQ-5D-5L value sets, the former NICE reference-case mapping and the crosswalk',
          journal: 'Quality of Life Research',
          details: '35(11), Article 319',
          doi: 'https://doi.org/10.1007/s11136-026-04417-3'
        },
        {
          authors: 'Li, X., Chern, C. W. J., Zhang, X., Vasan Thakumar, A., & Cheng, L. J., on behalf of the EQ-DAPHNIE Project Team.',
          year: '2026',
          title: 'Brief depressive and anxiety symptom measures rank alongside comorbidity burden as predictors of health-related quality of life in 15 countries',
          journal: 'BMJ Mental Health',
          details: '29(1), Article e303070',
          doi: 'https://doi.org/10.1136/bmjment-2026-303070'
        },
        {
          authors: 'Foo, S. Y. W., Lim, J. S., Vasan Thakumar, A., & Lee, K. K. C.',
          year: '2026',
          title: 'Survey and patient-reported outcome measure instruments for assessing out-of-pocket costs and financial toxicity in cancer care: A systematic review',
          journal: 'Value in Health Regional Issues',
          details: '57, Article 101689',
          doi: 'https://doi.org/10.1016/j.vhri.2026.101689'
        },
        {
          authors: 'Vasan Thakumar, A., Chua, E. S., Chern, C. W. J., Li, X., Goh, S. S. N., & Cheng, L. J.',
          year: '2026',
          title: 'Effectiveness of decision aids on decisional conflict and treatment or disease knowledge among women diagnosed with breast cancer: A systematic review and meta-analysis',
          journal: 'Journal of Cancer Survivorship',
          details: 'Advance online publication',
          doi: 'https://doi.org/10.1007/s11764-026-02075-5'
        },
        {
          authors: 'Li, X., Chern, C. W. J., Teo, A. Q. A., Tan, J. H. J., Vasan Thakumar, A., Luo, N., Hey, H. W. D., & Cheng, L. J.',
          year: '2026',
          title: 'Factors associated with preoperative health-related quality of life in patients undergoing lumbar spine surgery: A multi-ethnic Asian cohort',
          journal: 'Quality of Life Research',
          details: '35(6), Article 144',
          doi: 'https://doi.org/10.1007/s11136-026-04257-1'
        },
        {
          authors: 'Vasan Thakumar, A., Li, X., Shafie, A. A., & Cheng, L. J.',
          year: '2026',
          title: 'Population norms for the EQ-5D-3L and EQ-5D-5L in Peninsular Malaysia',
          journal: 'Quality of Life Research',
          details: '35(5), Article 122',
          doi: 'https://doi.org/10.1007/s11136-026-04231-x'
        },
        {
          authors: 'Vasan Thakumar, A., Lorgelly, P., Longworth, L., Rey-Ares, L., Purba, F., Golicki, D., Augustovski, F., Rand, K., Viney, R., Bansback, N., & Luo, N.',
          year: '2026',
          title: 'What do HTA agencies need for generating health-related quality of life evidence? Findings from a global survey',
          journal: 'International Journal of Technology Assessment in Health Care',
          details: '42(1), Article e33',
          doi: 'https://doi.org/10.1017/S0266462326103602'
        },
        {
          authors: 'Zhang, Y., Wang, L., Liang, Y., Vasan Thakumar, A., Hu, H., Li, Y., Ma, A., Li, H., & Wang, L.',
          year: '2026',
          title: 'A systematic review of the methods and quality of economic evaluations for artificial-intelligence-assisted cancer screening or diagnosis',
          journal: 'Value in Health',
          details: '29(4), 690–700',
          doi: 'https://doi.org/10.1016/j.jval.2025.10.014'
        },
        {
          authors: 'Cheng, L. J., Vasan Thakumar, A., Chen, L. A., Tan, R. L., Liao, M., & Luo, N.',
          year: '2026',
          title: 'Who prefers death to life in composite time trade-off interviews, and why? A mixed-methods study among Asians in Singapore',
          journal: 'The Patient',
          details: '19(2), 255–267',
          doi: 'https://doi.org/10.1007/s40271-025-00777-z'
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
          authors: 'Luo, N., Vasan Thakumar, A., Cheng, L. J., Yang, Z., Rand, K., Cheung, Y. B., & Thumboo, J.',
          year: '2025',
          title: 'Developing an EQ-5D-5L value set for Singapore',
          journal: 'PharmacoEconomics',
          details: '43(12), 1419–1431',
          doi: 'https://doi.org/10.1007/s40273-025-01519-7'
        },
        {
          authors: 'Colpani, J. T., Ou, Y. H., Vasan Thakumar, A., Cheong, C. S., Loke, W., Sia, C. H., Teo, Y. H., Chan, S. P., Chin, C. W., Kojodjojo, P., Chan, M. Y., Cistulli, P. A., Luo, N., & Lee, C. H.',
          year: '2025',
          title: 'Patient-reported quality of life outcomes with mandibular advancement versus continuous positive airway pressure: Insights from the CRESCENT trial',
          journal: 'Sleep',
          details: '48(11), Article zsaf022',
          doi: 'https://doi.org/10.1093/sleep/zsaf022'
        },
        {
          authors: 'Tan, M. H. P., Ong, S. C., Vasan Thakumar, A., & Mustafa, N.',
          year: '2023',
          title: 'Quantifying health-related quality of life in Malaysian type 2 diabetes: Focusing on complication types and severity',
          journal: 'Quality of Life Research',
          details: '32(7), 1925–1941',
          doi: 'https://doi.org/10.1007/s11136-023-03360-x'
        },
        {
          authors: 'Ong, S. C., Vasan Thakumar, A., Ooi, G. S., Shafie, A. A., & Ahmad Hassali, M. A.',
          year: '2020',
          title: 'Perspectives of the public on the consumption of unregistered health products in Malaysia',
          journal: 'International Journal of Pharmacy Practice',
          details: '28(6), 579–590',
          doi: 'https://doi.org/10.1111/ijpp.12673'
        },
        {
          authors: 'Shafie, A. A., & Vasan Thakumar, A.',
          year: '2020',
          title: 'Multiplicative modelling of EQ-5D-3L TTO and VAS values',
          journal: 'The European Journal of Health Economics',
          details: '21(9), 1411–1420',
          doi: 'https://doi.org/10.1007/s10198-020-01233-5'
        },
        {
          authors: 'Shafie, A. A., Vasan Thakumar, A., Lim, C. J., Luo, N., Rand-Hendriksen, K., & Md Yusof, F. A.',
          year: '2019',
          title: 'EQ-5D-5L valuation for the Malaysian population',
          journal: 'PharmacoEconomics',
          details: '37(5), 715–725',
          doi: 'https://doi.org/10.1007/s40273-018-0758-7'
        },
        {
          authors: 'Shafie, A. A., Vasan Thakumar, A., Lim, C. J., & Luo, N.',
          year: '2019',
          title: 'Psychometric performance assessment of Malay and Malaysian English version of EQ-5D-5L in the Malaysian population',
          journal: 'Quality of Life Research',
          details: '28(1), 153–162',
          doi: 'https://doi.org/10.1007/s11136-018-2027-9'
        },
        {
          authors: 'Vasan Thakumar, A., Shafie, A. A., & Lim, C. J.',
          year: '2017',
          title: 'Exploration of EQ-5D-5L bolt-on items among Malaysian population',
          journal: 'Malaysian Journal of Pharmacy',
          details: '3(1), 1–12',
          doi: 'https://doi.org/10.52494/SJOA9420'
        }
      ],
      bookChapter: {
        authors: 'Shafie, A. A., & Vasan Thakumar, A.',
        year: '2023',
        title: 'EuroQol 5-dimension measures in Malaysia',
        editors: 'F. Maggino (Ed.)',
        book: 'Encyclopedia of quality of life and well-being research',
        details: '2nd ed., pp. 2249–2255',
        publisher: 'Springer International Publishing'
      },
      invitedTalks: [
        { title: 'Views on EuroQol instruments among HTA stakeholders in Asia', meeting: '3rd EuroQol Asia Meeting, Singapore, 10 June 2026' },
        { title: 'Preparing for grant proposals', meeting: 'NUS SSHSPH Graduate Student Conference, Singapore, 13 January 2024' },
        { title: 'Psychometric validation in the context of patient-reported outcomes: The 5Ws and 1H', meeting: 'ISPOR Bimonthly Seminar, USM, Penang, Malaysia, 13 July 2018' },
        { title: 'TTO and DCE: The 5Ws and 1H', meeting: 'ISPOR Bimonthly Seminar, USM, Penang, Malaysia, 15 May 2017' }
      ],
      oralPresentations: [
        {
          authors: 'Vasan Thakumar A, Ramos-Goñi JM, Vu QM, Liao M, Yang Z, Gandhi M, Purba F, Hoang VM, Shafie AA, Lin HW & Luo N',
          title: 'A concurrent multi-country EQ-5D-Y-3L valuation study in Asia: A hybrid latent class approach with larger cTTO designs',
          meeting: '33rd ISOQOL Annual Conference 2026, Prague, Czech Republic, 18–21 October 2026'
        },
        {
          authors: 'Vasan Thakumar A, Li X & Cheng LJ, on behalf of the EQ-DAPHNIE Project Team',
          title: 'Frame valence shapes cross-country wellbeing conclusions: Positively and negatively framed EQ-HWB measures show opposing Japan–China contrasts that reverse with age',
          meeting: '43rd EuroQol Plenary Meeting 2026, Lisbon, Portugal, 22–25 September 2026'
        },
        {
          authors: 'Vasan Thakumar A, Ramos-Goñi JM, Vu QM, Liao M, Yang Z, Gandhi M, Purba F, Hoang VM, Shafie AA, Lin HW & Luo N',
          title: 'Valuation of EQ-5D-Y-3L in Malaysia, Singapore, Taiwan, and Vietnam',
          meeting: '3rd EuroQol Asia Meeting 2026, Singapore, 8–10 June 2026'
        },
        {
          authors: 'Vasan Thakumar A, Yang Z, Purba F, Jo MW & Luo N',
          title: 'Asian HTA stakeholder perspectives on EQ-5D and emerging EuroQol instruments: A multi-country qualitative study',
          meeting: '3rd EuroQol Asia Meeting 2026, Singapore, 8–10 June 2026'
        },
        {
          authors: 'Vasan Thakumar A, Kennedy-Martin T, Zhang X, Slaap B, Herdman M & Cheng LJ',
          title: 'How far have we come with EQ-5D-5L value sets? A systematic review and lesson learnt from general population and patient valuation studies',
          meeting: '42nd EuroQol Plenary Meeting 2025, Vienna, Austria, 23–26 September 2025'
        },
        {
          authors: 'Vasan Thakumar A, Liao M, Vu QM, Ramos-Goñi JM, Yang Z, Purba F, Shafie AA, Hoang VM, Lin HW & Luo N',
          title: 'Valuation of EQ-5D-Y-3L in Malaysia, Singapore, Taiwan, and Vietnam',
          meeting: '12th HTAsiaLink Annual Conference 2025, Singapore, 19–22 August 2025'
        },
        {
          authors: 'Vasan Thakumar A, Lim CJ, Luo N, Md Yusof FA & Shafie AA',
          title: 'Health state valuation patterns and relations to religiosity',
          meeting: '8th HTAsiaLink Annual Conference 2019, Seoul, South Korea, 24–26 April 2019'
        },
        {
          authors: 'Vasan Thakumar A, Shafie AA & Lim CJ',
          title: 'EQ-5D-5L vs EQ-5D-3L: Are they comparable in Malaysia?',
          meeting: '6th HTAsiaLink Annual Conference 2017, Hanoi, Vietnam, 17–19 April 2017'
        },
        {
          authors: 'Vasan Thakumar A, Lim CJ & Shafie AA',
          title: 'Response redistribution and informativity of EQ-5D-5L in describing health of the Malaysian population',
          meeting: 'DSAP Forum 2016, USM, Penang, Malaysia, 8–9 December 2016'
        },
        {
          authors: 'Vasan Thakumar A, Shafie AA & Lim CJ',
          title: 'Exploratory study of EQ-5D bolt-on in Malaysia',
          meeting: '5th HTAsiaLink Annual Conference 2016, Singapore, 3–6 May 2016'
        },
        {
          authors: 'Vasan Thakumar A, Lim CJ & Shafie AA',
          title: 'How do Malaysians define health-related quality of life (HRQoL)?',
          meeting: 'MPS-Pharmacy Scientific Conference 2015, Subang Jaya, Malaysia, 13–15 November 2015'
        },
        {
          authors: 'Vasan Thakumar A, Lim CJ & Shafie AA',
          title: 'An exploration of health-related quality of life (HRQoL) definition among the Malaysian population',
          meeting: 'DSAP Postgraduate Seminar 2015, USM, Penang, Malaysia, 27 July 2015'
        }
      ],
      posterPresentations: [
        {
          authors: 'Vasan Thakumar A, Li X, Verstraete J, Roudijk B, Luo N, Rivero-Arias O & Cheng LJ',
          title: 'Feasible but cognitively complex: Latent-scale DCE for valuing EQ-TIPS-5L in children aged 0–4 years',
          meeting: '43rd EuroQol Plenary Meeting 2026, Lisbon, Portugal, 22–25 September 2026'
        },
        {
          authors: 'Vasan Thakumar A, Li X, Kennedy-Martin T, Zhang X, Slaap B, Herdman M, Boye KS & Cheng LJ',
          title: 'A methodological review of valuation studies for the EQ-5D-5L: Evolving practices and lessons from the EQ-5D-3L',
          meeting: 'ISPOR 2026, Philadelphia, USA, 17–20 May 2026'
        },
        {
          authors: 'Vasan Thakumar A, Li X & Cheng LJ',
          title: 'Modelling health system capacity and measurement dispersion to explain cross-national variation in EQ-VT utility values',
          meeting: 'ISPOR 2026, Philadelphia, USA, 17–20 May 2026'
        },
        {
          authors: 'Vasan Thakumar A & Cheng LJ',
          title: 'Beyond the mean: Do distribution-based metrics offer greater insight into predictors of societal health preferences? A secondary analysis of 42 EQ-5D-5L value sets',
          meeting: 'ISPOR Europe 2025, Glasgow, UK, 9–12 November 2025'
        },
        {
          authors: 'Vasan Thakumar A, Kennedy-Martin T, Boye KS, Zhang X, Slaap B, Herdman M & Cheng LJ',
          title: 'How far have we come with EQ-5D-5L value sets? An updated systematic literature review of 55 valuation studies',
          meeting: 'ISPOR Europe 2025, Glasgow, UK, 9–12 November 2025'
        },
        {
          authors: 'Vasan Thakumar A & Luo N',
          title: 'EQ-5D-5L valuation studies: Do the effects of dimensional health problems interact with each other?',
          meeting: '9th EuroQol Academy Meeting 2025, Barcelona, Spain, 11–13 March 2025'
        },
        {
          authors: 'Vasan Thakumar A, Lorgelly P, Longworth L, Rey-Ares L, Purba F, Golicki D, Augustovski F, Rand K, Viney R, Bansback N & Luo N',
          title: 'What do HTA agencies across the globe need for generating health-related quality of life evidence? Findings from a global survey',
          meeting: 'ISPOR Europe 2024, Barcelona, Spain, 17–20 November 2024'
        },
        {
          authors: 'Cheng LJ, Vasan Thakumar A & Luo N',
          title: 'Who prefers death to life in composite time trade-off interviews and why: A mixed-methods analysis of the Singapore EQ-5D-5L valuation study',
          meeting: 'ISPOR Europe 2024, Barcelona, Spain, 17–20 November 2024'
        },
        {
          authors: 'Vasan Thakumar A, Lorgelly P, Longworth L, Rey-Ares L, Purba F, Golicki D, Augustovski F, Rand K, Viney R, Bansback N & Luo N',
          title: 'What do HTA agencies across the globe need for generating health-related quality of life evidence?',
          meeting: '41st EuroQol Plenary Meeting 2024, Noordwijk, Netherlands, 17–18 September 2024'
        },
        {
          authors: 'Vasan Thakumar A & Luo N',
          title: 'EQ-5D-5L valuation studies: Do the effects of dimensional health problems interact with each other?',
          meeting: 'ISPOR Europe 2023, Copenhagen, Denmark, 12–15 November 2023'
        },
        {
          authors: 'Vasan Thakumar A, Vu QM, Tan RLY, Yang Z, Purba F, Shafie AA, Lin HW, Hoang VM & Ramos-Goñi JM',
          title: 'How different are EQ-5D-Y values in Asia? A comparison study of four populations',
          meeting: 'ISPOR Europe 2023, Copenhagen, Denmark, 12–15 November 2023'
        },
        {
          authors: 'Vasan Thakumar A & Luo N',
          title: 'Do societal characteristics affect societal health state utilities of the general public? An analysis of the cTTO values from 32 EQ-VT studies',
          meeting: '11th HTAsiaLink Annual Conference 2023, Putrajaya, Malaysia, 4–7 September 2023'
        },
        {
          authors: 'Vasan Thakumar A & Luo N',
          title: 'Do societal characteristics affect societal health preferences? An analysis of the EQ-5D value sets derived from 32 EQ-VT studies',
          meeting: '7th EuroQol Academy Meeting 2023, Milan, Italy, 7–9 March 2023'
        },
        {
          authors: 'Vasan Thakumar A, Shafie AA & Luo N',
          title: 'Issues and perspectives when valuing health in the Malaysian EQ-5D-5L valuation study',
          meeting: '2nd EuroQol Asia Academy Meeting 2021, Virtual, 29–30 June 2021'
        },
        {
          authors: 'Shafie AA, Vasan Thakumar A, Lim CJ, Luo N & Md Yusof FA',
          title: 'Do age and gender impact health valuation patterns?',
          meeting: '1st EuroQol Asia Academy Meeting 2019, Guangzhou, China, 11–12 June 2019'
        },
        {
          authors: 'Vasan Thakumar A, Shafie AA, Lim CJ, Luo N, Rand-Hendriksen K & Md Yusof FA',
          title: 'Valuation of EQ-5D-5L for the Malaysian population—exploring multiplicative hybrid modelling',
          meeting: '3rd EuroQol Academy Meeting 2018, Budapest, Hungary, 5–7 March 2018'
        },
        {
          authors: 'Shafie AA, Vasan Thakumar A, Lim CJ & Luo N',
          title: 'Comparing performance of EQ-5D-3L and EQ-5D-5L in the Malaysian population',
          meeting: '3rd EuroQol Academy Meeting 2018, Budapest, Hungary, 5–7 March 2018'
        },
        {
          authors: 'Shafie AA, Vasan Thakumar A, Lim CJ, Md Yusof FA & Luo N',
          title: 'Valuation of EQ-5D-5L for the Malaysian population',
          meeting: '2nd EuroQol Academy Meeting 2017, Noordwijk, Netherlands, 6–8 March 2017'
        }
      ]
    }
  },
  computed: {
    isPromoted() {
      return new Date() >= new Date(this.promotion.from)
    },
    currentPositions() {
      const pr = this.promotion
      return this.positions.map(r => {
        if (!r.promoted) return r
        return this.isPromoted
          ? { title: pr.title, place: r.place }
          : { title: r.title, place: r.place, note: pr.title + ' from ' + pr.label }
      })
    },
    currentExperience() {
      const pr = this.promotion
      return this.experience.flatMap(e => {
        if (!e.promoted) return [e]
        if (!this.isPromoted) return [{ ...e, note: pr.title + ' from ' + pr.label }]
        return [
          { years: pr.startYear + '–present', role: pr.title, place: e.place },
          { years: pr.previousYears, role: pr.previousTitle, place: e.place }
        ]
      })
    }
  },
  mounted() {
    document.title = 'Dr Annushiah Vasan Thakumar | VALUE Lab'
  },
  methods: {
    // Splits an author string so the member's own name can be shown in bold without using v-html
    highlight(authors) {
      const escaped = this.authorNames.map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      const pattern = new RegExp('(' + escaped.join('|') + ')')
      return authors
        .split(pattern)
        .filter(text => text !== '')
        .map(text => ({ text, me: this.authorNames.includes(text) }))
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
