// components/Team.vue
<template>
  <div class="container team">
    <!-- Heading -->
    <header class="page-head">
      <h1>Team</h1>
      <p class="lead">VALUE Lab brings together health economists, data scientists, nurses and students who study how health is measured and valued, and what that means for healthcare decisions. Our work spans patient-reported outcomes, health preference valuation, multinational population health data and evidence synthesis, with a focus on chronic illness, long-term care, and the health of women and children. Alongside our research staff and collaborators, we train PhD, MSc and final year nursing students in health economics and outcomes research.</p>
    </header>

    <!-- Optional group photo -->
    <figure v-if="groupPhoto && !broken.group" class="group-photo">
      <img :src="groupPhoto" alt="VALUE Lab team" @error="markBroken('group')" />
    </figure>

    <!-- Principal investigator and lab manager -->
    <section class="pi">
      <img v-if="pi.photo && !broken.pi" :src="pi.photo" :alt="pi.name" class="pi-photo" @error="markBroken('pi')" />
      <div class="pi-text">
        <p class="label">Principal Investigator</p>
        <h2><router-link :to="pi.link">{{ pi.name }}</router-link></h2>
        <p class="pi-degrees">{{ pi.qualifications }}</p>
        <ul class="plain">
          <li v-for="r in pi.roles" :key="r">{{ r }}</li>
        </ul>
        <div class="leads">
          <div v-for="lead in leads" :key="lead.label" class="lead-row">
            <span class="label">{{ lead.label }}</span>
            <p v-for="m in lead.people" :key="m.name">
              <router-link v-if="m.link" :to="m.link">{{ m.name }}</router-link><span v-else class="name">{{ m.name }}</span>, {{ m.detail }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Current team -->
    <section class="block">
      <div v-for="(row, ri) in groupRows" :key="ri" class="groups group-row">
        <div v-for="group in row" :key="group.title" class="group">
          <h3>{{ group.title }}</h3>
          <ul class="people">
            <li v-for="m in byName(group.members, group.levelOrder)" :key="m.name">
              <router-link v-if="m.link" :to="m.link" class="name">{{ m.name }}</router-link>
              <span v-else class="name">{{ m.name }}</span>
              <span v-if="m.detail" class="detail">{{ m.detail }}</span>
              <span v-if="m.detail2" class="detail">{{ m.detail2 }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Final year project tutors -->
    <section class="block">
      <h2 class="block-title">NUS Nursing Research Track: Final Year Project (Research) NUR4104C Tutors</h2>
      <p class="block-lead">Each year, these tutors advise and review the final year research projects supervised in the lab.</p>
      <div class="groups">
        <div v-for="y in tutorYears" :key="y.year" class="group">
          <h3>{{ y.year }}</h3>
          <ul class="people compact">
            <li v-for="name in alphabetical(y.names)" :key="name">
              <router-link v-if="linkFor(name)" :to="linkFor(name)" class="name">{{ name }}</router-link>
              <span v-else class="name">{{ name }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Past students -->
    <section class="block">
      <h2 class="block-title">Past Students</h2>
      <h3>Graduate students</h3>
      <ul class="people grid">
        <li v-for="s in byYear(pastGraduates)" :key="s.name">
          <router-link v-if="linkFor(s.name)" :to="linkFor(s.name)" class="name">{{ s.name }}</router-link>
          <span v-else class="name">{{ s.name }}</span>
          <span class="detail">{{ s.degree }}, {{ s.program }} · {{ s.year }}</span>
        </li>
      </ul>
      <h3>Undergraduate students</h3>
      <ul class="people grid">
        <li v-for="s in shownUndergraduates" :key="s.name">
          <router-link v-if="linkFor(s.name)" :to="linkFor(s.name)" class="name">{{ s.name }}</router-link>
          <span v-else class="name">{{ s.name }}</span>
          <span class="detail">{{ s.degree }}, {{ s.program }} · {{ s.year }}</span>
          <span v-if="s.award" class="award">{{ s.award }}</span>
        </li>
      </ul>
      <button v-if="pastUndergraduates.length > alumniPreview" type="button" class="text-button" @click="showAllAlumni = !showAllAlumni">
        {{ showAllAlumni ? 'Show fewer' : 'Show all ' + pastUndergraduates.length + ' undergraduate students' }}
      </button>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Team',
  data() {
    return {
      // A team photo for the top of the page, e.g. '/img/team.jpg'. Leave empty to hide it.
      groupPhoto: '',
      broken: {},
      // Number of past undergraduate students shown before "Show all"
      alumniPreview: 9,
      showAllAlumni: false,
      pi: {
        name: 'Dr Cheng Ling Jie (Jeremy)',
        link: '/',
        photo: '/img/CHENG-LING-JIE_NUS-OAM-9.jpg',
        qualifications: 'PhD, MPH, BSN (Hons), National University of Singapore',
        roles: [
          'Research Assistant Professor, Alice Lee Centre for Nursing Studies, Yong Loo Lin School of Medicine, National University of Singapore',
          'Senior Editor, Systematic Reviews',
          'Associate Editor, Quality of Life Research'
        ]
      },
      // Shown under the PI, one row each
      leads: [
        {
          label: 'Lab Manager & Data Scientist',
          people: [
            { name: 'Li Xun (Ethan)', link: '/team/ethan-li', detail: 'MSc, BSc (Hons), National University of Singapore' }
          ]
        },
        {
          label: 'Health Preference & HEOR Specialist',
          people: [
            { name: 'Annushiah Vasan Thakumar', link: '/team/annushiah-vasan-thakumar', detail: 'PhD, BSc (Hons), Taylor\'s University, Malaysia' }
          ]
        },
        {
          label: 'Health Outcomes Specialist',
          people: [
            { name: 'Zhang Xin', link: '/team/zhang-xin', detail: 'PhD, MSc, BSc (Hons), National University of Singapore' }
          ]
        }
      ],
      // Two rows of two columns, with a line between the rows
      groupRows: [
        [
          {
            title: 'Research Assistants and Interns',
            members: [
              { name: 'Emily Kong Yang Woon', link: '/team/emily-kong', detail: 'BSN student, NUS Nursing' }
            ]
          },
          {
            title: 'Research Collaborators',
            members: [
              { name: 'Yen Kai Yoong', link: '/team/yen-kai-yoong', detail: 'BSN (Hons), Khoo Teck Puat Hospital' },
              { name: 'Cheng Jing Ying', link: '/team/cheng-jing-ying', detail: 'MPH student, BSN (Hons), NUS Public Health' },
              { name: 'Chern Wei Jie Calvin', link: '/team/calvin-chern', detail: 'BSN (Hons), NUS Nursing' },
              { name: 'Chen Le Ann', link: '/team/chen-le-ann', detail: 'MPH, BSc, NUS Public Health' }
            ]
          }
        ],
        [
          {
            title: 'Undergraduate Students',
            members: [
              { name: 'Aidil Bin Faizal', detail: 'AY2026/2027', detail2: 'BSN student, NUS Nursing' },
              { name: 'Casey Yoon Ker Yui', detail: 'AY2026/2027', detail2: 'BSN student, NUS Nursing' }
            ]
          },
          {
            title: 'Graduate Students',
            // MSc students first, then PhD students, each A to Z
            levelOrder: ['MSc', 'PhD'],
            members: [
              { name: 'Lim Jae Young', level: 'MSc', detail: 'MSc student, NUS Nursing' },
              { name: 'Grace Helena Firmansyah Putri', level: 'PhD', detail: 'PhD student, NUS Public Health' },
              { name: 'Tarcisus Ho Jian Hui', level: 'PhD', link: '/team/tarcisus-ho', detail: 'PhD student, NUS Public Health' },
              { name: 'Zhao Qian', level: 'PhD', link: '/team/zhao-qian', detail: 'PhD student, NUS Nursing' }
            ]
          }
        ]
      ],
      tutorYears: [
        {
          year: 'AY2026/2027',
          names: ['Li Xun (Ethan)', 'Cheng Jing Ying', 'Yen Kai Yoong', 'Tarcisus Ho Jian Hui', 'Pamela Tan', 'Chern Wei Jie Calvin']
        },
        {
          year: 'AY2025/2026',
          names: ['Li Xun (Ethan)', 'Chern Wei Jie Calvin', 'Tang Lian Kwang (Paul)']
        }
      ],
      pastGraduates: [
        { name: 'Li Xun (Ethan)', year: 'AY2025/2026', degree: 'MSc', program: 'Oxford Brookes University' },
        { name: 'Justin Lee Guang Jie', year: 'AY2024/2025', degree: 'MPH', program: 'NUS Public Health' },
        { name: 'Ustunkan Fulya', year: 'AY2022/2023', degree: 'MPH', program: 'NUS Public Health' }
      ],
      pastUndergraduates: [
        { name: 'Joshua Teoh Ee-An', year: 'AY2025/2026', degree: 'BSN (Hons)', program: 'NUS Nursing', award: 'Winner of the NUS Outstanding Undergraduate Researcher Prize' },
        { name: 'Mabel Madeline Lee De Ean', year: 'AY2025/2026', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Yeow Yu Heng', year: 'AY2025/2026', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Tan Chloe', year: 'AY2025/2026', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Chua Ee Shen', year: 'AY2024/2025', degree: 'BPharm', program: 'School of Pharmacy, Taylor\'s University', award: 'Winner of the Best Graduating Student Award' },
        { name: 'Chern Wei Jie Calvin', year: 'AY2024/2025', degree: 'BSN (Hons)', program: 'NUS Nursing', award: 'Winner of the NUS Outstanding Undergraduate Researcher Prize' },
        { name: 'Glenys Chiang', year: 'AY2024/2025', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Teow Eau Liang', year: 'AY2024/2025', degree: 'BSN (Hons)', program: 'NUS Nursing', award: 'Winner of the NUS Outstanding Undergraduate Researcher Prize' },
        { name: 'Lew Shu Ling', year: 'AY2023/2024', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Yap Siat Yee', year: 'AY2023/2024', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Yeo Ying Yee', year: 'AY2023/2024', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Lee Zi Rong', year: 'AY2023/2024', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Quek Yu Yi', year: 'AY2022/2023', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Ng Yu Xuan', year: 'AY2022/2023', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Lam Xin Rong', year: 'AY2022/2023', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Celest Leo Su Yi', year: 'AY2022/2023', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Mong Mei Siew Andrea', year: 'AY2021/2022', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Lai Min Yi Calida', year: 'AY2021/2022', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Teo Rui Hong', year: 'AY2021/2022', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Cheng Wen Hui', year: 'AY2021/2022', degree: 'BSN (Hons)', program: 'NUS Nursing', award: 'Winner of the Nursing Research Medal' },
        { name: 'David Lau Chia Ern', year: 'AY2020/2021', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Goh Qin Ling Pearlyn', year: 'AY2018/2019', degree: 'BSN (Hons)', program: 'NUS Nursing' },
        { name: 'Ser Ting Fang', year: 'AY2018/2019', degree: 'BSN (Hons)', program: 'NUS Nursing' }
      ]
    }
  },
  computed: {
    shownUndergraduates() {
      const sorted = this.byYear(this.pastUndergraduates)
      return this.showAllAlumni ? sorted : sorted.slice(0, this.alumniPreview)
    },
    // Profile links by name, so tutors link to the same pages as the team list
    profileLinks() {
      const map = {}
      const people = [...this.leads.flatMap(l => l.people), ...this.groupRows.flat().flatMap(g => g.members)]
      people.forEach(m => { if (m.link) map[m.name] = m.link })
      return map
    }
  },
  methods: {
    // Names are listed A to Z as shown, so new people can be added anywhere in a list
    alphabetical(names) {
      return [...names].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }))
    },
    // Most recent academic year first, then A to Z
    byYear(people) {
      return [...people].sort((a, b) => b.year.localeCompare(a.year) || a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }))
    },
    // Sorts A to Z by name; if the group sets a levelOrder, groups by level first (e.g. MSc before PhD)
    byName(people, levelOrder = []) {
      const rank = p => (levelOrder.includes(p.level) ? levelOrder.indexOf(p.level) : levelOrder.length)
      return [...people].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }))
    },
    linkFor(name) {
      return this.profileLinks[name] || null
    },
    markBroken(key) {
      this.broken[key] = true
    }
  },
  mounted() {
    document.title = 'Team | VALUE Lab'
  }
}
</script>

<style scoped>
/* One white page, no cards: same 1080px width as the Home, Research Themes, Contact and profile pages */
.container.team {
  width: min(1080px, calc(100% - 48px));
  max-width: none;
  box-sizing: border-box;
  padding: 36px 40px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 1px 3px rgba(21, 76, 121, 0.06), 0 4px 16px rgba(21, 76, 121, 0.05);
  color: #1b2a3a;
}

a {
  color: var(--primary-blue, #154c79);
  text-decoration: underline;
  text-decoration-color: rgba(232, 131, 58, 0.55);
  text-decoration-thickness: 1.5px;
  text-underline-offset: 3px;
}

a:hover {
  color: #9a4a1c;
}

/* ---------- Heading ---------- */
.page-head h1 {
  margin: 0 0 10px;
  font-size: 2.1em;
  font-weight: 800;
  line-height: 1.2;
  color: var(--primary-blue, #154c79);
  text-align: left;
}

.lead {
  margin: 0;
  text-align: justify;
  hyphens: auto;
  text-wrap: pretty;
  font-size: 1.02em;
  line-height: 1.7;
  color: #4a5a6c;
}

.group-photo {
  margin: 32px 0 0;
}

.group-photo img {
  display: block;
  width: 100%;
  max-height: 440px;
  object-fit: cover;
  border-radius: 12px;
}

/* ---------- PI ---------- */
.pi {
  display: flex;
  gap: 32px;
  align-items: flex-start;
  margin-top: 28px;
  padding-top: 28px;
  border-top: 1px solid #e6ebf0;
}

.pi-photo {
  flex: 0 0 168px;
  width: 168px;
  height: 200px;
  object-fit: cover;
  object-position: center top;
  border-radius: 12px;
}

.pi-text {
  flex: 1;
  min-width: 0;
}

.label {
  display: block;
  margin: 0 0 4px;
  font-size: 0.76em;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #9a4a1c;
}

.pi h2 {
  margin: 0 0 6px;
  padding: 0;
  border: none;
  font-size: 1.4em;
  font-weight: 700;
  line-height: 1.3;
  text-align: left;
}

.pi-degrees {
  margin: 0 0 10px;
  color: #1b2a3a;
}

.plain {
  list-style: none;
  margin: 0;
  padding: 0;
}

.plain li {
  font-size: 0.94em;
  line-height: 1.75;
  color: #4a5a6c;
}

.leads {
  margin-top: 22px;
  padding-top: 16px;
  border-top: 1px solid #eef2f6;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.lead-row p {
  margin: 0;
  line-height: 1.6;
  color: #4a5a6c;
}

.lead-row a {
  font-weight: 600;
}

/* ---------- Sections ---------- */
.block {
  margin-top: 28px;
  padding-top: 28px;
  border-top: 1px solid #e6ebf0;
}

.block-title {
  margin: 0 0 6px;
  padding: 0;
  border: none;
  font-size: 1.3em;
  font-weight: 700;
  color: var(--primary-blue, #154c79);
  text-align: left;
}

.block-lead {
  margin: 0 0 4px;
  color: #4a5a6c;
}

h3 {
  margin: 18px 0 10px;
  font-size: 0.8em;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #9a4a1c;
}

.groups {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px 40px;
}

.groups .group h3 {
  margin-top: 0;
}

.group-row + .group-row {
  margin-top: 22px;
  padding-top: 22px;
  border-top: 1px solid #e6ebf0;
}

.block > .groups:first-child .group h3 {
  margin-top: 0;
}

.block-lead + .groups {
  margin-top: 18px;
}

.people {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.people li {
  display: flex;
  flex-direction: column;
}

.people.compact {
  gap: 6px;
}

.name {
  font-weight: 600;
  line-height: 1.45;
}

span.name {
  color: #1b2a3a;
}

.detail {
  font-size: 0.88em;
  line-height: 1.45;
  color: #5b6b7d;
}

.award {
  margin-top: 2px;
  font-size: 0.84em;
  font-weight: 600;
  line-height: 1.4;
  color: #9a4a1c;
}

.people.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px 40px;
}

.text-button {
  margin-top: 20px;
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  font-weight: 600;
  color: var(--primary-blue, #154c79);
  text-decoration: underline;
  text-decoration-color: rgba(232, 131, 58, 0.55);
  text-decoration-thickness: 1.5px;
  text-underline-offset: 3px;
  cursor: pointer;
}

.text-button:hover {
  color: #9a4a1c;
}

/* ---------- Responsive ---------- */
@media (max-width: 860px) {
  .container.team {
    padding: 32px 24px;
  }

  .people.grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .container.team {
    padding: 28px 20px 24px;
    border-radius: 12px;
  }

  .page-head h1 {
    font-size: 1.75em;
  }

  .lead {
    text-align: left;
    hyphens: manual;
  }

  .pi {
    flex-direction: column;
    gap: 18px;
  }

  .pi-photo {
    flex-basis: auto;
    width: 120px;
    height: 144px;
  }

  .groups,
  .people.grid {
    grid-template-columns: 1fr;
  }

  .groups .group + .group {
    margin-top: 28px;
  }
}
</style>
