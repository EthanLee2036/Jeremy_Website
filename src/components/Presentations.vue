<template>
  <div class="container presentations">
    <!-- Heading, search and type filter -->
    <section class="card page-head">
      <p class="eyebrow">Portfolio</p>
      <h1>Presentations</h1>
      <p class="lead">{{ resultLabel }}</p>
      <div class="search-filter">
        <input
          v-model="searchTerm"
          type="search"
          placeholder="Search by title, author or meeting"
          aria-label="Search presentations"
          class="search-input"
        />
        <select v-model="selectedCategory" class="type-filter" aria-label="Filter by type">
          <option value="">All types</option>
          <option value="invited">Invited talks</option>
          <option value="oral">Oral presentations</option>
          <option value="poster">Posters</option>
        </select>
      </div>
    </section>

    <section v-if="!filteredSections.length" class="card">
      <p class="empty">No presentations match your search.</p>
    </section>

    <!-- One card for each type -->
    <section v-for="section in filteredSections" :key="section.title" class="card">
      <h2 class="section-heading">{{ section.title }} <span class="count">{{ section.presentations.length }}</span></h2>
      <ol class="refs">
        <li v-for="p in section.presentations" :key="p.content + p.date">
          <template v-if="p.parts"><span class="authors"><template v-for="(part, i) in highlight(p.parts.authors)" :key="i"><strong v-if="part.me">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></span>{{ ' ' }}<span class="ref-title">{{ stop(p.parts.title) }}</span>{{ ' ' }}<span class="venue">{{ p.parts.venue }}<template v-if="p.date">, {{ p.date }}</template>.</span></template><template v-else>{{ p.content }}<template v-if="p.date"> {{ p.date }}</template></template><template v-if="p.award">{{ ' ' }}<span class="award">{{ p.award.replace(/^\[|\]$/g, '') }}</span></template>
        </li>
      </ol>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Presentations',
  data() {
    return {
      searchTerm: '',
      selectedCategory: '',
      sections: [
        {
          title: 'Invited Talks and Seminars',
          category: 'invited',
          presentations: [
            {
              content: 'Cheng, L.J. "Translating Paediatric Health-Related Quality-of-Life Measures into Routine Clinical Practice". Invited Speaker, EuroQol-sponsored symposium, Measuring and Valuing Health-Related Quality of Life from Neonates to Adolescence, Congress of the European Academy of Paediatric Societies (CEPAS) 2026',
              date: '29th October 2026',
              sortDate: '2026-10-29'
            },
            {
              content: 'Cheng, L.J. "Value Sets of the Asian Preference-Based Measure-7 Dimensions (AP-7D) in Singapore and Thailand". Invited Speaker, 13th HTAsiaLink Annual Conference, Taipei, Taiwan',
              date: '3rd September 2026',
              sortDate: '2026-09-03'
            },
            {
              content: 'Cheng, L.J. "How to score EQ-5D data and how to obtain EQ-5D questionnaires?". Invited Speaker, Saw Swee Hock School of Public Health, National University of Singapore, Singapore',
              date: '15th October 2025',
              sortDate: '2025-10-15'
            },
            {
              content: 'Cheng, L.J. "NUS Nursing Year 4 Honours Undergraduate Bridging Workshop AY2022/2023 (Unraveling the Research Puzzle: A Beginner\'s Guide to Systematic Mixed-Studies Reviews)". Invited Guest Lecturer, Alice Lee Centre for Nursing Studies, Yong Loo Lin School of Public Health, National University of Singapore, Singapore',
              date: '6th June 2023',
              sortDate: '2023-06-06'
            },
            {
              content: 'Cheng, L.J. "NUS Nursing Honours Programme - Bridging Session for prospective Honours students (Searching for Existing Empirical Evidence - A Practice Session)". Invited Guest Lecturer, Alice Lee Centre for Nursing Studies, Yong Loo Lin School of Public Health, National University of Singapore, Singapore (Zoom)',
              date: '11th June 2021',
              sortDate: '2021-06-11'
            },
            {
              content: 'Cheng, L.J. "Systematic review & Meta-analysis Paper Writing". Invited Speaker for the Saw Swee Hock School of Public Health Graduate Student Conference 2020 (Zoom), Singapore',
              date: '14th December 2020',
              sortDate: '2020-12-14'
            },
            {
              content: 'Cheng, L.J. "NUS Nursing Honours Programme - Bridging Session for prospective Honours students". Invited Guest Lecturer, Alice Lee Centre for Nursing Studies, Yong Loo Lin School of Public Health, National University of Singapore, Singapore (Zoom)',
              date: '26th May 2020',
              sortDate: '2020-05-26'
            }
          ]
        },
        {
          title: 'Oral Presentations',
          category: 'oral',
          presentations: [
            {
              content: 'Cheng, L.J., Li, X., Bansback, N. & Luo, N., on behalf of the EQ-DAPHNIE Project Team. "Do EQ-5D-5L population norms need updating after COVID-19? Evidence from Singapore and England". Paper presentation at the 43rd EuroQol Plenary Meeting 2026, Lisbon, Portugal',
              date: '22nd-25th September 2026',
              sortDate: '2026-09-22'
            },
            {
              content: 'Vasan Thakumar, A., Li, X. & Cheng, L.J., on behalf of the EQ-DAPHNIE Project Team. "Frame valence determines cross-country wellbeing conclusions: positively and negatively framed EQ-HWB measures yield opposing Japan-China contrasts that reverse with age". Paper presentation at the 43rd EuroQol Plenary Meeting 2026, Lisbon, Portugal',
              date: '22nd-25th September 2026',
              sortDate: '2026-09-22'
            },
            {
              content: 'Li, X., Kausar, S.H., Vasan Thakumar, A. & Cheng, L.J., on behalf of the EQ-DAPHNIE Project Team. "Data-driven EQ-HWB wellbeing phenotypes across nine countries". Paper presentation at the 43rd EuroQol Plenary Meeting 2026, Lisbon, Portugal',
              date: '22nd-25th September 2026',
              sortDate: '2026-09-22'
            },
            {
              content: 'Verstraete, J., Finch, A., Pan, T., Augustovski, F., Belizan, M., Argento, F.J., Luo, N., Cheng, L.J., Marten, O., Schieskow, S. & Rencz, F. "Structural validity and dimension performance of the experimental EQ-TIPS health-related quality of life measure: a combined CFA and IRT approach". Paper presentation at the 43rd EuroQol Plenary Meeting 2026, Lisbon, Portugal',
              date: '22nd-25th September 2026',
              sortDate: '2026-09-22'
            },
            {
              content: 'Cheng, L.J., Vasan Thakumar, A., Secnik Boye, K., Kennedy-Martin, T., Slaap, B., Ludwig, K., Li, X., Zhang, X. & Herdman, M. "Value sets for AQoL, EQ-5D, HUI, QWB and SF-6D across Asian and Pacific regions: a systematic review of availability and methodological characteristics". Oral presentation at the 3rd EuroQol Asia Regional Meeting 2026, Singapore',
              date: '8th-10th June 2026',
              sortDate: '2026-06-08'
            },
            {
              content: 'Yeow, Y.H., Lau, S.T., Chern, C.W.J., Zhang, X. & Cheng, L.J. "Health-related quality of life and associated factors among preoperative surgical patients with degenerative lumbar conditions: a cross-sectional study". Oral presentation at the 29th East Asian Forum of Nursing Scholars (EAFONS 2026), National University of Singapore, Singapore',
              date: '26th-28th February 2026',
              sortDate: '2026-02-26'
            },
            {
              content: 'Cheng, L.J., Feng, Y-S., Cheng, J.Y., Chen, L.A., & Luo, N. "Exploring Variability in EQ VAS scores: A Systematic Review and Meta-regression of Population Health Studies". Oral presentation in the ISPOR Europe 2025, Glasgow, Scotland, UK',
              date: '9th-12th November 2025',
              sortDate: '2025-11-09'
            },
            {
              content: 'Cheng, L.J., Feng, Y-S., Cheng, J.Y., Chen, L.A., & Luo, N. "Exploring Variability in EQ VAS scores: A Systematic Review and Meta-regression of Population Health Studies". Oral presentation in the 32nd ISOQOL Annual Conference, Milwaukee, Wisconsin, USA',
              date: '22nd-25th October 2025',
              sortDate: '2025-10-22',
              award: '[2025 New Investigator Oral Presentation Award Finalists]'
            },
            {
              content: 'Cheng, L.J., Ng, Q.X., Lee, J.G.J., Koh, G.C.H. & Luo, N. "Measuring What Matters in Primary Care: Health-Related Quality of Life and Its Predictors Among Users of Public Primary Care Clinics in Singapore Using the EQ-5D-5L". Oral presentation in the 32nd ISOQOL Annual Conference, Milwaukee, Wisconsin, USA',
              date: '22nd-25th October 2025',
              sortDate: '2025-10-22'
            },
            {
              content: 'Vasan Thakumar, A., Kennedy-Martin, T., Zhang, X., Slaap, B., Herdman, M., & Cheng, L.J. "How far have we come with EQ-5D-5L value sets? A systematic review and lesson learnt from general population and patient valuation studies". Paper presentation in the 42nd EuroQol Plenary Meeting 2025, Vienna, Austria',
              date: '23rd-26th September 2025',
              sortDate: '2025-09-23'
            },
            {
              content: 'Cheng, L.J., Feng, Y-S., Cheng, J.Y., Chen, L.A., & Luo, N. "Exploring Variability in EQ VAS scores: A Systematic Review and Meta-regression of Population Health Studies". Oral presentation in the 2nd UK and Ireland EQ-5D Researchers Meeting 2025, London, United Kingdom',
              date: '20th February 2025',
              sortDate: '2025-02-20'
            },
            {
              content: 'Cheng, L.J., Kreimeier, S., Chen, L.A., Herdman, M.J., & Luo, N. "Head-to-head Comparisons of the Measurement Properties of the Three-level and Five-level Version of the EQ-5D-Y: A Systematic Review". Oral presentation in the 30th ISOQOL Annual Conference, Calgary, Alberta, Canada',
              date: '18th-21st October 2023',
              sortDate: '2023-10-18'
            },
            {
              content: 'Cheng, L. J., Chen, L.A., Herdman, M.J., & Luo, N. "The minimally important difference for EQ-5D: A systematic review of anchor-based estimates". Oral brief presentation in the 30th ISOQOL Annual Conference, Calgary, Alberta, Canada',
              date: '18th-21st October 2023',
              sortDate: '2023-10-18'
            },
            {
              content: 'Cheng, L. J., Cheng, J. Y., Yen, K. Y., Lau, S. T., & Lau, Y. "Global Prevalence and Factors Related to Intimate Partner Violence Amongst People Living with Human Immunodeficiency Virus/Acquired Immunodeficiency Syndrome: A Systematic Review, Meta-Analysis, and Meta-Regression." Oral presentation in the 2022 International Postgraduate Forum on Public Health, China',
              date: '7th-8th January 2023',
              sortDate: '2023-01-07',
              award: '[Third Prize]'
            },
            {
              content: 'Anh, G.T., Tang, Q.C., Tan, Y.L, Chua, M.J., Divya, M., Cheng, L. J., et al. "A Compassionate Sensory Care Approach on Patients with Cognitive Impairment in Acute Hospital Improves Outcomes". Oral Presentation in the Yishun Health Kaizen Festival, Singapore',
              date: 'June 2021',
              sortDate: '2021-06-15',
              award: '[The People\'s Choice Award 2021]'
            },
            {
              content: 'Anh, G.T., Tang, Q.C., Tan, Y.L, Chua, M.J., Talha, A.A., Divya, M., Cheng, L. J., et al. "MDT One Care Plan Improves Outcomes in Delirium and Dementia". Oral Presentation in the Yishun Health Kaizen Festival, Singapore',
              date: 'June 2021',
              sortDate: '2021-06-15',
              award: '[2nd Runner-up]'
            },
            {
              content: 'Goh, Q. L. P., Cheng, L.J., Chin, G. F., & Liaw, S. Y. "Factors Influencing Teamwork Among Nurses in General Ward Setting: An Exploratory Descriptive Study". Oral presentation in the Singapore Health and Biomedical Congress 2019, Singapore',
              date: '10th-12th October 2019',
              sortDate: '2019-10-10',
              award: '[Singapore Nursing Award]'
            }
          ]
        },
        {
          title: 'Poster Presentations',
          category: 'poster',
          presentations: [
            // 2026 - October (ISOQOL)
            {
              content: 'Cheng, L.J., Li, X., Chern, C.W.J., Teo, A.Q.A., Luo, N. & Hey, H.W.D. "Durability and discordance between functional outcomes and patient satisfaction after lumbar surgery: a 2-year registry study". Poster presentation at the 33rd Annual Conference of the International Society for Quality of Life Research (ISOQOL), Prague, Czech Republic',
              date: '18th-21st October 2026',
              sortDate: '2026-10-18'
            },
            {
              content: 'Cheng, L.J., Vasan Thakumar, A., Li, X., Verstraete, J., Roudijk, B., Luo, N. & Rivero-Arias, O. "Evaluating the feasibility of discrete choice experiments to value EQ-TIPS-5L health states in children aged 0–4 years: a qualitative study". Poster presentation at the 33rd Annual Conference of the International Society for Quality of Life Research (ISOQOL), Prague, Czech Republic',
              date: '18th-21st October 2026',
              sortDate: '2026-10-18'
            },
            {
              content: 'Cheng, L.J., Teo, A.Q.A., Li, X., Hey, H.W.D. & Luo, N. "Perioperative patient-reported outcome data produce larger anchor-based minimally important differences than postoperative data". Poster presentation at the 33rd Annual Conference of the International Society for Quality of Life Research (ISOQOL), Prague, Czech Republic',
              date: '18th-21st October 2026',
              sortDate: '2026-10-18'
            },
            // 2026 - September (EuroQol)
            {
              content: 'Cheng, L.J., Li, X. & Vasan Thakumar, A., on behalf of the EQ-DAPHNIE Project Team. "Upstream predictors of EQ-5D-5L utility across 15 countries in EQ-DAPHNIE". Poster presentation at the 43rd EuroQol Plenary Meeting 2026, Lisbon, Portugal',
              date: '22nd-25th September 2026',
              sortDate: '2026-09-22'
            },
            {
              content: 'Vasan Thakumar, A., Li, X., Verstraete, J., Roudijk, B., Luo, N., Rivero-Arias, O. & Cheng, L.J. "Feasible but cognitively complex: latent-scale discrete choice experiments for valuing EQ-TIPS-5L in children aged 0–4 years". Poster presentation at the 43rd EuroQol Plenary Meeting 2026, Lisbon, Portugal',
              date: '22nd-25th September 2026',
              sortDate: '2026-09-22'
            },
            {
              content: 'Li, X. & Cheng, L.J., on behalf of the EQ-DAPHNIE Project Team. "Cross-national VAS-EQ-5D discordance across 15 countries: Hofstede Uncertainty Avoidance is associated with systematic reporting differences". Poster presentation at the 43rd EuroQol Plenary Meeting 2026, Lisbon, Portugal',
              date: '22nd-25th September 2026',
              sortDate: '2026-09-22'
            },
            // 2026 - June (EuroQol Asia Regional Meeting)
            {
              content: 'Cheng, L.J., Li, X., Shou, Y., Subramaniam, M., Bansback, N. & Luo, N. "Poorer population health and widening health inequalities in a multi-ethnic Asian population four years after COVID-19: a comparative cross-sectional study". Poster presentation at the 3rd EuroQol Asia Regional Meeting 2026, Singapore',
              date: '8th-10th June 2026',
              sortDate: '2026-06-08'
            },
            {
              content: 'Li, X., Vasan Thakumar, A., Cheng, J.Y. & Cheng, L.J., on behalf of the EQ-DAPHNIE Project Team. "Socioeconomic gradients in EQ-VAS persist within identical EQ-5D-5L health profiles: comparative evidence from Japan and China". Poster presentation at the 3rd EuroQol Asia Regional Meeting 2026, Singapore',
              date: '8th-10th June 2026',
              sortDate: '2026-06-08'
            },
            // 2026 - May (ISPOR)
            {
              content: 'Cheng, L.J., Li, X., Shou, Y., Subramaniam, M., Bansback, N. & Luo, N. "Declining Population Health and Widening Health Inequalities: A Pre Post Pandemic Analysis in a Multi Ethnic Asian Population". Poster presentation in the ISPOR 2026, Philadelphia, PA, USA',
              date: '17th-20th May 2026',
              sortDate: '2026-05-17'
            },
            {
              content: 'Cheng, L.J., Abel, L., Ratushnyak, S., Rivero-Arias, O., McManus, R.J., Chappell, L.C. & Campbell, H.E. "Economic Evaluations of Hypertension Interventions in Pregnancy Lack Standardisation: Results of a Systematic Review". Poster presentation in the ISPOR 2026, Philadelphia, PA, USA',
              date: '17th-20th May 2026',
              sortDate: '2026-05-17'
            },
            {
              content: 'Cheng, L.J., Vasan Thakumar, A., Zhang, X., Li, X., Slaap, B., Kennedy-Martin, T., Secnik Boye, K. & Herdman, M. "Value Sets for AQOL, EQ-5D, HUI, QWB and SF-6D: A Systematic Review of Their Availability and Characteristics". Poster presentation in the ISPOR 2026, Philadelphia, PA, USA',
              date: '17th-20th May 2026',
              sortDate: '2026-05-17'
            },
            {
              content: 'Li, X., Teo, A., Vasan Thakumar, A., Luo, N., Hey, H.W.D. & Cheng, L.J. "Factors Associated with Preoperative Health-Related Quality of Life in Patients Undergoing Surgery for Degenerative Lumbar Spine Conditions: A Cross-Sectional EQ-5D Study in a Multi-Ethnic Asian Population". Poster presentation in the ISPOR 2026, Philadelphia, PA, USA',
              date: '17th-20th May 2026',
              sortDate: '2026-05-17'
            },
            {
              content: 'Vasan Thakumar, A., Li, X., Kennedy-Martin, T., Zhang, X., Slaap, B., Herdman, M., Boye, K.S. & Cheng, L.J. "A Methodological Review of Valuation Studies for the EQ-5D-5L: Evolving Practices and Lessons from the EQ-5D-3L". Poster presentation in the ISPOR 2026, Philadelphia, PA, USA',
              date: '17th-20th May 2026',
              sortDate: '2026-05-17'
            },
            {
              content: 'Vasan Thakumar, A., Li, X. & Cheng, L.J. "Modelling Health System Capacity and Measurement Dispersion to Explain Cross-National Variation in EQ-VT Utility Values". Poster presentation in the ISPOR 2026, Philadelphia, PA, USA',
              date: '17th-20th May 2026',
              sortDate: '2026-05-17'
            },
            // 2025 - November (ISPOR Europe)
            {
              content: 'Cheng, L.J., Hey, H.D., Liu, G.K.P., & Luo, N. "Differential responsiveness and minimally important difference of EQ-5D: truth or artefact?". Poster presentation in the ISPOR Europe 2025, Glasgow, Scotland, UK',
              date: '9th-12th November 2025',
              sortDate: '2025-11-09'
            },
            {
              content: 'Vasan Thakumar, A., Kennedy-Martin, T., Boye, K.S., Zhang, X., Slaap, B., Herdman, M., & Cheng, L.J. "How far have we come with EQ-5D-5L value sets? An updated systematic literature review of 55 valuation studies". Poster presentation in the ISPOR Europe 2025, Glasgow, Scotland, UK',
              date: '9th-12th November 2025',
              sortDate: '2025-11-09'
            },
            {
              content: 'Vasan Thakumar, A., & Cheng, L.J. "Beyond the Mean: Do distribution-based metrics offer greater insight into predictors of societal health preferences? A secondary analysis of 42 EQ-5D-5L value sets". Poster presentation in the ISPOR Europe 2025, Glasgow, Scotland, UK',
              date: '9th-12th November 2025',
              sortDate: '2025-11-09'
            },
            {
              content: 'Yap, X.Y., Ng, N.B.H, Seo, W.L., Yong, C., Yeo, D., Finch, A.P., Verstraete, J., Cheng, L.J., & Luo, N. "Evaluating Performance of the Experimental EQ-TIPS (V3) for Assessing Infants and Toddlers with Acute Infections: A Mixed-Methods Approach of Cognitive Debriefing and Psychometric Testing". Poster presentation in the ISPOR Europe 2025, Glasgow, Scotland, UK',
              date: '9th-12th November 2025',
              sortDate: '2025-11-09'
            },
            {
              content: 'Zhang, X., Cheng, L.J., Qian, Y., Tan, W.L.B., Bansback, N., Tam, W.S.W., He, H., Po, H.H., Tan, M., Liau, G., Pang, K.C., Sivasubramanian, H., & Luo, N. "Patient-Reported Outcomes after Total Knee Arthroplasty: A Comparisons across TKA Procedures and PRO Domains". Poster presentation in the ISPOR Europe 2025, Glasgow, Scotland, UK',
              date: '9th-12th November 2025',
              sortDate: '2025-11-09'
            },
            // 2025 - October (PROMIS)
            {
              content: 'Cheng, L.J., Bansback, N., Liu, G.K.P., Wang, W., Wu, V.X., Luo, N. & Hey, H.D. "A Systematic Review and Head-to-Head Comparison of EQ-5D and PROPr: Psychometric Performance and Distributional Patterns". Poster presentation in the 11th Annual PROMIS International Conference, Milwaukee, Wisconsin, USA',
              date: '26th-28th October 2025',
              sortDate: '2025-10-26'
            },
            {
              content: 'Cheng, L.J., Hey, H.D., Liu, G.K.P., & Luo, N. "Differential responsiveness and minimally important difference of EQ-5D: truth or artefact?". Poster presentation in the 11th Annual PROMIS International Conference, Milwaukee, Wisconsin, USA',
              date: '26th-28th October 2025',
              sortDate: '2025-10-26'
            },
            {
              content: 'Zhang, X., Vasan Thakumar, A., Luo, N. & Cheng, L.J. "A Systematic Review and Head-to-Head Comparison of EQ-5D and PROPr: Psychometric Performance and Distributional Patterns". Poster presentation in the 11th Annual PROMIS International Conference, Milwaukee, Wisconsin, USA',
              date: '26th-28th October 2025',
              sortDate: '2025-10-26'
            },
            // 2024 - November (ISPOR Europe)
            {
              content: 'Cheng, L.J., Vasan Thakumar, A., & Luo, N. "Who prefers death to life in composite time trade-off interviews and why: A mixed-methods analysis of the Singapore EQ-5D-5L valuation study". Poster presentation in the ISPOR Europe 2024, Barcelona, Spain',
              date: '17th-20th November 2024',
              sortDate: '2024-11-17'
            },
            {
              content: 'Cheng, L.J., Chen, L.A., Cheng, J.Y., Herdman, M.J., & Luo, N. "Construct Validity and Test-Retest Reliability of the Three-Level and Five-Level Versions of the EQ-5D-Y: A Systematic Review and Meta-Regression of Head-to-Head Comparison Studies". Poster presentation in the ISPOR Europe 2024, Barcelona, Spain',
              date: '17th-20th November 2024',
              sortDate: '2024-11-17'
            },
            // 2024 - September (EuroQol)
            {
              content: 'Cheng, L.J., Vasan Thakumar, A., & Luo, N. "Who prefers death to life in composite time trade-off interviews and why: A mixed-methods analysis of the Singapore EQ-5D-5L valuation study". Poster presentation in the 41st EuroQol Plenary Meeting 2024, Rotterdam, the Netherlands',
              date: '17th-20th September 2024',
              sortDate: '2024-09-17'
            },
            // 2024 - March (EQ ECR)
            {
              content: 'Cheng, L.J., Herdman, M., Chen, L.A., & Luo, N. "Systematic review of Minimally Important Difference (MID) estimates for EQ-5D Index and VAS Scores and their influential factors". Poster presentation in the 4th EQ ECR Meeting 2024, Copenhagen, Denmark',
              date: '4th-6th March 2024',
              sortDate: '2024-03-04'
            },
            {
              content: 'Chua, A.P., Janssen, B., Cheng, L.J., Chen, L.A., Liao, M.X., Nalusamy, N., Busschbach, J., & Luo, N. "An Exploratory Study on Test-Retest Reliability and Responsiveness of Respiratory Bolt-ons for EQ-5D-5L in Obstructive Airway Diseases". Poster presentation in the 4th EQ ECR Meeting 2024, Copenhagen, Denmark',
              date: '4th-6th March 2024',
              sortDate: '2024-03-04'
            },
            // 2023 - October (ISOQOL)
            {
              content: 'Cheng, L.J., Bansback, N., Liu, G.P.L., Hey, H.W.D., & Luo, N. "Patient-Specific Prediction Model for Health-Related Quality of Life Outcomes Following Lumbar Spine Surgery: A Retrospective, Single-Centre Cohort Study". Poster presentation in the 30th ISOQOL Annual Conference, Calgary, Alberta, Canada',
              date: '18th-21st October 2023',
              sortDate: '2023-10-18'
            },
            // 2023 - September (EuroQol)
            {
              content: 'Cheng, L.J., Kreimeier, S., Chen, L.A., Herdman, M.J., & Luo, N. "Head-to-head Comparisons of the Measurement Properties of the Three-level and Five-level Version of the EQ-5D-Y: A Systematic Review". Poster presentation in the 40th EuroQol Plenary Meeting 2023, Rome, Italy',
              date: '19th-21st September 2023',
              sortDate: '2023-09-19'
            },
            // 2023 - March (EQ ECR)
            {
              content: 'Cheng, L.J., Engel, L., Chen, L.A., & Luo, N. "Using the EQ-5D for proxy assessment in aged care homes: A systematic review of feasibility and measurement properties". Poster presentation in the 3rd EQ ECR Meeting 2023, Milan, Italy',
              date: '7th-9th March 2023',
              sortDate: '2023-03-07'
            },
            // 2022 - November (APSR)
            {
              content: 'Chua, A.P., Chen, L.A., Cheng, L.J., & Luo, N. "Validity and Responsiveness of EuroQol-5-Dimensions in Asthma: A Systematic Review and Meta-analysis". Poster presentation in the 26th Congress of the Asian Pacific Society of Respirology (APSR 2022), Gangnam-gu, Seoul, South Korea',
              date: '17th-20th November 2022',
              sortDate: '2022-11-17'
            },
            // 2022 - September (EuroQol)
            {
              content: 'Cheng, L.J., Pan, T., Mulhern, B., Devlin, N., & Luo, N. "The ceiling effects of EQ-5D in general population health surveys: A systematic review and meta-analysis". Poster presentation in the 39th EuroQol Plenary Meeting 2022, Chicago, USA',
              date: '20th-23rd September 2022',
              sortDate: '2022-09-20'
            },
            {
              content: 'Chua, A.P., Janssen, B., Cheng, L.J., Soh, S.Z.Y., Chen, L.A., Liao, M.X., Nalusamy, N., Busschbach, J., & Luo, N. "An Exploratory Study of Alternative Timeframes and Frequency-Based Descriptors for EQ-5D-5L in Obstructive Airway Diseases: An Analysis of 184 Patients". Poster presentation in the 39th EuroQol Plenary Meeting 2022, Chicago, USA',
              date: '20th-23rd September 2022',
              sortDate: '2022-09-20'
            },
            // 2021 - December (IPA)
            {
              content: 'Anh, G.T., Cheng, L. J., Tang, Q.C., Chua, M.J., Araújo, J.P., & Yap, L.K.P. "Humanitude Care on Older Patients with Dementia or Delirium in Acute Hospital Improves Outcomes". Poster presentation in the 2021 IPA Virtual Congress',
              date: 'December 2021',
              sortDate: '2021-12-01'
            },
            // 2021 - October (EuGMS & SHBC)
            {
              content: 'Anh, G.T., Cheng, L. J., Tang, Q.C., Chua, M.J., Araújo, J.P., & Yap, L.K.P. "Humanitude Care on Older Patients with Dementia or Delirium in Acute Hospital Improves Outcomes". Poster presentation in the 17th EuGMS Congress',
              date: '11th-13th October 2021',
              sortDate: '2021-10-11'
            },
            {
              content: 'Cheng, L.J., Yen, K.Y., Wong, S.H., Cheng, J.Y., & Lau, Y. "Effect of digital cognitive behavioural therapy on depressive, anxiety and stress symptoms in perinatal women: A systematic review and meta-regression". Abstract presentation in the Singapore Health and Biomedical Congress 2021, Singapore',
              date: '7th-8th October 2021',
              sortDate: '2021-10-07'
            },
            {
              content: 'Cheng, L.J., Chua, W.L., & Lau, Y. "Multi-group structural equation models of self-esteem and life satisfaction on positive psychological well-being among university students: Effect of seniority". Abstract presentation in the Singapore Health and Biomedical Congress 2021, Singapore',
              date: '7th-8th October 2021',
              sortDate: '2021-10-07'
            },
            // 2021 - March (EQ Academy)
            {
              content: 'Cheng, L.J., Tan, L.Y.R., & Luo, N. "Measurement Properties of The EuroQoL Visual Analog Scale (EQ-VAS) around the Globe: A Systematic Review and Meta-Analysis". Poster presentation in the 5th EQ Academy Meeting 2021 - A Virtual Meeting',
              date: '1st-2nd March 2021',
              sortDate: '2021-03-01'
            },
            // 2019 - October (SHBC)
            {
              content: 'Goh, Q.L.P., Cheng, L.J., Chin, G.F., & Liaw, S.Y. "Factors Influencing Teamwork Among Nurses in General Ward Setting: An Exploratory Descriptive Study". Poster presentation in the Singapore Health and Biomedical Congress 2019, Singapore',
              date: '10th-12th October 2019',
              sortDate: '2019-10-10'
            },
            {
              content: 'Cheng, L.J., Jiang, Y., Wu, V. X., & Wang, W. "Effectiveness of Vinegar Consumption on Glycaemic Control in Adults with Type II Diabetes Mellitus: A Systematic Review and Meta-analysis". Poster presentation in the Singapore Health and Biomedical Congress 2019, Singapore',
              date: '10th-12th October 2019',
              sortDate: '2019-10-10'
            },
            {
              content: 'Ser, T.F., Cheng, L.J., Chin, G.F., & Liaw, S.Y. "Exploring the perceptions of registered nurses and non-registered nurses towards nursing teamwork in the general ward setting: A qualitative study". Poster presentation in the Singapore Health and Biomedical Congress 2019, Singapore',
              date: '10th-12th October 2019',
              sortDate: '2019-10-10'
            },
            // 2019 - January (EAFONS)
            {
              content: 'Cheng, L.J., Jiang, Y., Wu, V.X., & Wang, W. "Effectiveness of vinegar as complementary and alternative medicine on glycaemic control in patients with type II diabetes: A systematic review and meta-analysis". Poster presentation in the 22nd East Asian Forum of Nursing Scholars (EAFONS), National University of Singapore',
              date: '17th-18th January 2019',
              sortDate: '2019-01-17'
            },
            // 2018 - July
            {
              content: 'Cheng, L.J., Wu, V.X., Dawkes, S., Lim, S.T., & Wang, W. "Diet barriers and their influencing factors among outpatients with poorly controlled type 2 diabetes". Poster presentation in the 20th Asia Pacific Diabetes Conference, Sydney, Australia',
              date: '16th-17th July 2018',
              sortDate: '2018-07-16'
            },
            // 2018 - February
            {
              content: 'Cheng, L.J., Wu, V.X., Dawkes, S., Lim, S.T., & Wang, W. "Diet barriers and their influencing factors among outpatients with poorly controlled type 2 diabetes". Poster presentation in the Global Conference on Integrated Care, Singapore',
              date: '2nd-3rd February 2018',
              sortDate: '2018-02-02'
            }
          ]
        }
      ]
    }
  },
  computed: {
    filteredSections() {
      let sections = this.sections

      // Filter by category
      if (this.selectedCategory) {
        sections = sections.filter(section => section.category === this.selectedCategory)
      }

      // Sort presentations by date (newest first) within each section
      sections = sections.map(section => ({
        ...section,
        presentations: [...section.presentations].sort((a, b) => {
          return new Date(b.sortDate) - new Date(a.sortDate)
        })
      }))

      // Filter by search term
      if (this.searchTerm) {
        const term = this.searchTerm.toLowerCase()
        sections = sections.map(section => ({
          ...section,
          presentations: section.presentations.filter(presentation =>
            presentation.content.toLowerCase().includes(term)
          )
        })).filter(section => section.presentations.length > 0)
      }

      // Split each entry into authors, title and meeting for display
      return sections.map(section => ({
        ...section,
        presentations: section.presentations.map(p => ({ ...p, parts: this.splitEntry(p.content) }))
      }))
    },
    resultLabel() {
      const count = category => (this.sections.find(s => s.category === category) || { presentations: [] }).presentations.length
      const total = count('invited') + count('oral') + count('poster')
      const shown = this.filteredSections.reduce((sum, s) => sum + s.presentations.length, 0)
      if (shown !== total) return 'Showing ' + shown + ' of ' + total + ' presentations'
      return total + ' presentations: ' + count('invited') + ' invited talks, ' + count('oral') + ' oral presentations and ' + count('poster') + ' posters, newest first'
    }
  },
  methods: {
    // Splits 'Authors "Title". Meeting' into its parts. An entry that does not follow that pattern is shown as written.
    splitEntry(text) {
      const match = text.match(/^(.*?)\s*["\u201c](.+?)["\u201d]\.?\s*(.*)$/)
      return match ? { authors: match[1].trim(), title: match[2].trim(), venue: match[3].trim() } : null
    },
    // Adds a full stop after a title unless it already ends with one, or with a question mark
    stop(text) {
      return /[.?!]$/.test(text) ? text : text + '.'
    },
    // Shows Dr Cheng's name in bold (written as "Cheng, L.J." or "Cheng, L. J.") without using v-html
    highlight(authors) {
      return authors
        .split(/(Cheng, L\. ?J\.)/)
        .filter(text => text !== '')
        .map(text => ({ text, me: /^Cheng, L\. ?J\.$/.test(text) }))
    }
  },
  mounted() {
    document.title = 'Presentations | VALUE Lab'
  }
}
</script>

<style scoped>
/* ---------- Page layout: same 1080px width and cards as the Home, Research Themes and Team pages ---------- */
.container.presentations {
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
  margin: 0 0 8px;
  font-size: 2.1em;
  line-height: 1.2;
  font-weight: 800;
  color: var(--primary-blue, #154c79);
  text-align: left;
}

.lead {
  margin: 0;
  color: #4a5a6c;
}

/* ---------- Search and filter ---------- */
.search-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}

.search-input,
.type-filter {
  box-sizing: border-box;
  min-height: 44px;
  padding: 10px 14px;
  border: 1.5px solid #dfe5ec;
  border-radius: 10px;
  background: #f8fafc;
  font: inherit;
  color: #1b2a3a;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
}

.search-input {
  flex: 1 1 320px;
  min-width: 0;
}

.type-filter {
  flex: 0 0 160px;
  cursor: pointer;
}

.search-input:focus,
.type-filter:focus {
  border-color: var(--primary-blue, #154c79);
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(21, 76, 121, 0.12);
}

/* ---------- Lists ---------- */
.section-heading {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 14px;
  padding: 0;
  border: none;
  font-size: 1.25em;
  font-weight: 800;
  color: var(--primary-blue, #154c79);
}

.count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 20px;
  padding: 0 7px;
  border-radius: 10px;
  background: #f1f4f8;
  font-size: 0.6em;
  font-weight: 700;
  color: var(--primary-blue, #154c79);
}

.refs {
  margin: 0;
  padding-left: 2.2em;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.refs li {
  padding-left: 4px;
  line-height: 1.6;
  color: #3d4b5c;
}

.refs li::marker {
  font-size: 0.88em;
  color: #8a97a6;
}

.refs strong {
  color: #1b2a3a;
}

.ref-title {
  font-weight: 600;
  color: #1b2a3a;
}

.empty {
  margin: 0;
  color: #4a5a6c;
}

.venue {
  color: #4a5a6c;
}

.award {
  display: inline-block;
  padding: 0 8px;
  border-radius: 6px;
  background: #fdf0e6;
  color: #9a4a1c;
  font-size: 0.84em;
  font-weight: 700;
  line-height: 1.7;
}

/* ---------- Responsive ---------- */
@media (max-width: 640px) {
  .card {
    padding: 24px 20px;
  }

  h1 {
    font-size: 1.75em;
  }

  .type-filter {
    flex: 1 1 100%;
  }

  .refs {
    padding-left: 1.8em;
  }
}
</style>
