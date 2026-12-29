<template>
  <div class="container home">
    <!-- Hero: photo beside a short introduction -->
    <section class="card hero">
      <div class="hero-photo">
        <img src="/img/CHENG-LING-JIE_NUS-OAM-9.jpg" alt="Dr Cheng Ling Jie (Jeremy)" />
      </div>
      <div class="hero-text">
        <p class="eyebrow">VALUE Lab, NUS Nursing</p>
        <h1>Dr Cheng Ling Jie (Jeremy)</h1>
        <div class="name-line">
          <span class="name-zh" lang="zh-Hans">曾令杰</span>
          <span class="name-divider" aria-hidden="true"></span>
          <span>PhD, MPH, BSN (Hons), RN</span>
        </div>
        <p class="role">Research Assistant Professor, Alice Lee Centre for Nursing Studies, Yong Loo Lin School of Medicine, National University of Singapore</p>
        <p class="summary">Applied health economist measuring and valuing health to inform equitable healthcare decisions.</p>
        <div class="hero-actions">
          <router-link to="/contact" class="btn btn-primary">Get in touch</router-link>
          <router-link to="/publications" class="btn btn-secondary">View publications</router-link>
        </div>
        <ul class="profile-links" aria-label="Profiles">
          <li v-for="profile in profiles" :key="profile.label">
            <a :href="profile.url" target="_blank" rel="noopener noreferrer">
              {{ profile.label }}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
            </a>
          </li>
        </ul>
      </div>
    </section>

    <!-- Latest news, from src/data/news.js -->
    <section class="card latest-news">
      <div class="section-head">
        <h2>Latest news</h2>
        <router-link to="/news" class="all-news">All news</router-link>
      </div>
      <ul class="news-tiles" :style="{ '--news-cols': latestNews.length }">
        <li v-for="item in latestNews" :key="item.date + item.title" :class="{ 'has-image': item.image && !brokenNews[item.image] }">
          <router-link v-if="item.image && !brokenNews[item.image]" to="/news" class="news-tile-image" :aria-label="'Read in News: ' + item.title">
            <img :src="item.image" :alt="item.imageAlt || ''" :style="{ objectPosition: item.imagePosition || 'center' }" loading="lazy" @error="brokenNews = { ...brokenNews, [item.image]: true }" />
          </router-link>
          <div class="news-meta">
            <span class="news-tag">{{ item.type }}</span>
            <span class="news-date">{{ item.dateLabel }}</span>
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
          <p v-if="item.imageCredit" class="news-credit"><template v-for="(part, i) in creditParts(item)" :key="i"><a v-if="part.link" :href="item.imageCreditLink" target="_blank" rel="noopener">{{ part.text }}</a><template v-else>{{ part.text }}</template></template></p>
        </li>
      </ul>
    </section>

    <!-- About and editorial roles -->
    <div class="two-up">
      <section class="card about">
        <h2>About</h2>
        <p>Dr Cheng leads VALUE Lab at the <a href="https://medicine.nus.edu.sg/nursing/our-people/our-faculty/assistant-professors/cheng-ling-jie/" target="_blank" rel="noopener noreferrer">Alice Lee Centre for Nursing Studies</a>, National University of Singapore. He previously held a postdoctoral fellowship at the National Perinatal Epidemiology Unit, University of Oxford, supported by the NUS Overseas Postdoctoral Fellowship under the Ministry of Education's <a href="https://www.moe.gov.sg/news/press-releases/20240814-28-young-singaporeans-receive-awards-to-pursue-careers-in-academia-and-research" target="_blank" rel="noopener noreferrer">Singapore Teaching and Academic Research Talent (START) Award</a>.</p>
        <p>His programme examines how measurement, valuation and modelling choices shape estimates of health benefit, health inequality and resource allocation, with applied work in chronic illness and long-term care and in women's and children's health. He has published more than 100 peer-reviewed articles, led projects worth about SGD 1.17 million as principal or co-principal investigator, and mentored more than 55 students and researchers.</p>
      </section>
      <section class="card roles">
        <h2>Editorial roles and memberships</h2>
        <ul class="plain-list">
          <li><strong>Senior Editor</strong><a href="https://systematicreviewsjournal.biomedcentral.com/about/editorial-board" target="_blank" rel="noopener noreferrer">Systematic Reviews</a></li>
          <li><strong>Associate Editor</strong><a href="https://link.springer.com/journal/11136/editorial-board" target="_blank" rel="noopener noreferrer">Quality of Life Research</a></li>
          <li><strong>Member</strong><span>EuroQol Group, ISPOR, ISOQOL, PROMIS Health Organization</span></li>
          <li><strong>Founding Member</strong><span>EuroQol PhD Network</span></li>
        </ul>
      </section>
    </div>

    <!-- Appointments and education -->
    <div class="two-up">
      <section id="appointments" class="card">
        <h2>Appointments</h2>
        <ul class="timeline">
          <li><span class="years current">2026–now</span><div><strong>Research Assistant Professor</strong><span>National University of Singapore</span></div></li>
          <li><span class="years">2024–2026</span><div><strong>Postdoctoral Fellow and Senior Tutor (NUS-OPF)</strong><span>University of Oxford and National University of Singapore</span></div></li>
          <li><span class="years">2021–2024</span><div><strong>Research Associate</strong><span>National University of Singapore</span></div></li>
          <li><span class="years">2017–2021</span><div><strong>Senior Staff Nurse</strong><span>Khoo Teck Puat Hospital, Singapore</span></div></li>
        </ul>
      </section>
      <section id="education" class="card">
        <h2>Education and training</h2>
        <ul class="plain-list">
          <li><strong>Postdoctoral Fellowship</strong><span>National Perinatal Epidemiology Unit, University of Oxford</span></li>
          <li><strong>PhD in Public Health</strong><span>National University of Singapore</span></li>
          <li><strong>Master of Public Health</strong><span>National University of Singapore</span></li>
          <li><strong>Bachelor of Science (Nursing) (Honours)</strong><span>National University of Singapore</span></li>
        </ul>
      </section>
    </div>

    <!-- Contact with email subscription -->
    <section id="contact" class="card contact">
      <h2>Contact</h2>
      <div class="contact-grid">
        <div class="contact-location">
          <strong>Alice Lee Centre for Nursing Studies (NUS Nursing)</strong><br>
          Yong Loo Lin School of Medicine<br>
          Centre for Translational Medicine<br>
          Block MD6, Level 5<br>
          14 Medical Drive<br>
          Singapore 117599
        </div>
        <div class="newsletter-box">
          <h3>Stay updated with Dr Cheng's research</h3>
          <p>Subscribe to receive notifications about new publications, research opportunities, and collaboration invites.</p>
          <form v-if="subscriptionStatus !== 'success'" class="newsletter-form" @submit.prevent="subscribeNewsletter">
            <input
              v-model.trim="newsletterEmail"
              type="email"
              name="email"
              placeholder="Enter your email address"
              aria-label="Email address"
              autocomplete="email"
              class="newsletter-input"
              required
            >
            <input v-model="trap" type="text" class="trap" tabindex="-1" autocomplete="off" aria-hidden="true">
            <button type="submit" class="newsletter-btn" :disabled="isSubscribing">
              {{ isSubscribing ? 'Subscribing...' : 'Subscribe' }}
            </button>
          </form>
          <div v-if="subscriptionMessage" class="subscription-message" :class="subscriptionStatus" role="status">
            {{ subscriptionMessage }}
          </div>
          <p v-if="subscriptionStatus !== 'success'" class="privacy-note">We only use your email to send VALUE Lab updates. You can ask us to remove it at any time.</p>
        </div>
      </div>
    </section>
    <!-- Message box: sends a real message to the lab -->
    <div v-if="showMessageBox" class="chat-widget-overlay" @click.self="closeMessageBox">
      <div ref="messageBox" class="chat-widget" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="message-box-title">
        <div class="chat-header">
          <div class="chat-header-info">
            <div class="chat-avatar">
              <img src="/img/CHENG-LING-JIE_NUS-OAM-9.jpg" alt="">
            </div>
            <div class="chat-header-text">
              <h3 id="message-box-title">Message VALUE Lab</h3>
              <span class="chat-status">We reply by email</span>
            </div>
          </div>
          <button type="button" class="close-btn" aria-label="Close message box" @click="closeMessageBox">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
        </div>

        <!-- After sending -->
        <div v-if="messageStatus === 'success'" class="message-sent" role="status">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>
          <h4>Message sent</h4>
          <p>Thank you, {{ sentTo.name }}. We will reply to <strong>{{ sentTo.email }}</strong>.</p>
          <button type="button" class="submit-btn" @click="closeMessageBox">Close</button>
        </div>

        <!-- Message form -->
        <form v-else class="message-form" @submit.prevent="sendMessage">
          <p class="message-intro">Hello! Ask us about our research, working together or joining the lab.</p>
          <div class="form-row">
            <div class="form-group">
              <label for="msg-name">Name</label>
              <input id="msg-name" ref="firstField" v-model.trim="messageForm.name" type="text" autocomplete="name" required>
            </div>
            <div class="form-group">
              <label for="msg-email">Email</label>
              <input id="msg-email" v-model.trim="messageForm.email" type="email" autocomplete="email" required>
            </div>
          </div>
          <div class="form-group">
            <label for="msg-topic">Topic</label>
            <select id="msg-topic" v-model="messageForm.topic" required>
              <option value="" disabled>Choose a topic</option>
              <option v-for="topic in topics" :key="topic">{{ topic }}</option>
            </select>
          </div>
          <div class="form-group">
            <label for="msg-text">Message</label>
            <textarea id="msg-text" v-model.trim="messageForm.message" rows="4" required></textarea>
          </div>
          <input v-model="trap" type="text" class="trap" tabindex="-1" autocomplete="off" aria-hidden="true">
          <p v-if="messageStatus === 'error'" class="message-error" role="alert">
            Sorry, your message could not be sent. Please try again, or email <a href="mailto:cheng.lingjie@nus.edu.sg">cheng.lingjie@nus.edu.sg</a>.
          </p>
          <button type="submit" class="submit-btn" :disabled="isSending">
            {{ isSending ? 'Sending...' : 'Send message' }}
          </button>
        </form>
      </div>
    </div>

    <!-- Floating message button -->
    <button v-if="!showMessageBox" ref="openButton" type="button" class="floating-chat-btn" aria-label="Message us" @click="openMessageBox">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
      </svg>
      <span class="btn-label">Message us</span>
    </button>
  </div>
</template>

<script>
import newsItems from '../data/news.js'

// Where subscriptions and messages are sent (Formspree, as on the Contact page).
// To keep them in separate lists, make a new form for each at formspree.io and paste its address here.
const SUBSCRIBE_FORM = 'https://formspree.io/f/mwpbjqvo'
const MESSAGE_FORM = 'https://formspree.io/f/mwpbjqvo'

export default {
  name: 'Home',
  data: function() {
    return {
      // News list shared with the News page (src/data/news.js)
      newsItems,
      // News pictures that failed to load are hidden
      brokenNews: {},
      profiles: [
        { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=IjgLMBkAAAAJ&hl=en' },
        { label: 'ORCID', url: 'https://orcid.org/0000-0002-5338-578X' },
        { label: 'NUS profile', url: 'https://medicine.nus.edu.sg/nursing/our-people/our-faculty/assistant-professors/cheng-ling-jie/' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/chenglingjie/' },
        { label: 'ResearchGate', url: 'https://www.researchgate.net/profile/Ling-Jie-Cheng' },
        { label: 'X (Twitter)', url: 'https://twitter.com/JeremyChengLJ' }
      ],

      // Email subscription
      newsletterEmail: '',
      isSubscribing: false,
      subscriptionMessage: '',
      subscriptionStatus: '', // 'success' or 'error'

      // Message box
      showMessageBox: false,
      topics: ['Research collaboration', 'Studying or working with the lab', 'Our publications', 'Something else'],
      messageForm: { name: '', email: '', topic: '', message: '' },
      isSending: false,
      messageStatus: '', // 'success' or 'error'
      sentTo: { name: '', email: '' },

      // Hidden field that only spam bots fill in; Formspree ignores anything sent with it
      trap: ''
    };
  },
  computed: {
    // The three newest items for the Latest news card
    latestNews: function() {
      return [...this.newsItems].sort(function(a, b) { return b.date.localeCompare(a.date) }).slice(0, 3);
    }
  },
  methods: {
    // Splits a picture credit so only the words in imageCreditLinkText become the link.
    // With no imageCreditLinkText the whole credit is the link; with no imageCreditLink there is no link.
    creditParts(item) {
      const text = item.imageCredit || ''
      if (!item.imageCreditLink) return [{ text, link: false }]
      const word = item.imageCreditLinkText
      const at = word ? text.indexOf(word) : -1
      if (at < 0) return [{ text, link: true }]
      return [
        { text: text.slice(0, at), link: false },
        { text: word, link: true },
        { text: text.slice(at + word.length), link: false }
      ].filter(part => part.text)
    },

    // Sends the fields to Formspree and fails if they were not accepted
    async postForm(address, fields) {
      const response = await fetch(address, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...fields, _gotcha: this.trap })
      })
      if (!response.ok) throw new Error('Formspree answered ' + response.status)
    },

    async subscribeNewsletter() {
      if (this.isSubscribing) return
      this.isSubscribing = true
      this.subscriptionMessage = ''
      this.subscriptionStatus = ''
      try {
        await this.postForm(SUBSCRIBE_FORM, {
          type: 'Subscription',
          email: this.newsletterEmail,
          _subject: 'New VALUE Lab subscriber: ' + this.newsletterEmail
        })
        this.subscriptionStatus = 'success'
        this.subscriptionMessage = 'Thank you! ' + this.newsletterEmail + ' is on our list for VALUE Lab updates.'
        this.newsletterEmail = ''
      } catch (error) {
        console.error('Subscription error:', error)
        this.subscriptionStatus = 'error'
        this.subscriptionMessage = 'Sorry, we could not subscribe you. Please try again, or email cheng.lingjie@nus.edu.sg.'
      } finally {
        this.isSubscribing = false
      }
    },

    openMessageBox() {
      if (this.messageStatus === 'success') this.messageStatus = ''
      this.showMessageBox = true
      document.body.style.overflow = 'hidden'
      // On phones, leave the fields alone so the keyboard does not cover the box
      const touch = window.matchMedia('(pointer: coarse)').matches
      this.$nextTick(() => {
        const target = touch ? this.$refs.messageBox : this.$refs.firstField
        if (target) target.focus()
      })
    },
    closeMessageBox() {
      this.showMessageBox = false
      document.body.style.overflow = ''
      this.$nextTick(() => this.$refs.openButton && this.$refs.openButton.focus())
    },
    onKey(e) {
      if (e.key === 'Escape' && this.showMessageBox) this.closeMessageBox()
    },

    async sendMessage() {
      if (this.isSending) return
      this.isSending = true
      this.messageStatus = ''
      const { name, email, topic, message } = this.messageForm
      try {
        await this.postForm(MESSAGE_FORM, {
          type: 'Website message',
          name,
          email,
          topic,
          message,
          _subject: 'VALUE Lab message from ' + name + ': ' + topic
        })
        this.sentTo = { name, email }
        this.messageForm = { name: '', email: '', topic: '', message: '' }
        this.messageStatus = 'success'
      } catch (error) {
        console.error('Message error:', error)
        this.messageStatus = 'error'
      } finally {
        this.isSending = false
      }
    }
  },
  mounted() {
    window.addEventListener('keydown', this.onKey)
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onKey)
    document.body.style.overflow = ''
  }
}
</script>

<style scoped>
/* ---------- Page layout ---------- */
.container.home {
  width: min(1080px, calc(100% - 48px));
  max-width: none;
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
  padding: 28px 32px;
}

.card h2 {
  margin: 0 0 16px;
  padding-left: 0;
  border-left: none;
  font-size: 1.25em;
  font-weight: 800;
  color: var(--primary-blue);
}

.about a,
.plain-list a {
  color: var(--primary-blue);
}

/* ---------- Hero ---------- */
.hero {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 40px;
  padding: 36px;
  border-radius: 20px;
}

.hero-photo {
  flex: 0 1 280px;
  min-height: 340px;
  display: flex;
}

.hero-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 18%;
  border-radius: 14px;
}

.hero-text {
  flex: 999 1 440px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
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
  margin: 0;
  font-size: 2.5em;
  line-height: 1.1;
  font-weight: 800;
  color: var(--primary-blue);
}

.name-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-size: 1.05em;
  font-weight: 600;
  color: #4a5a6c;
}

.name-zh {
  font-size: 1.25em;
  color: #2c3e50;
  white-space: nowrap;
}

.name-divider {
  width: 1px;
  height: 18px;
  background: #c9d3de;
}

.role {
  margin: 0;
  font-size: 1.08em;
  line-height: 1.5;
  font-weight: 600;
  color: #1b2a3a;
}

.summary {
  margin: 0;
  max-width: 60ch;
  font-size: 1.08em;
  line-height: 1.6;
  color: #3d4b5c;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 6px;
}

.btn {
  display: inline-flex;
  align-items: center;
  min-height: 46px;
  padding: 0 22px;
  border: 1.5px solid var(--primary-blue);
  border-radius: 999px;
  font-size: 0.95em;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}

.hero-actions .btn-primary,
.hero-actions .btn-primary:visited {
  background: var(--primary-blue);
  color: #ffffff;
}

.hero-actions .btn-primary:hover {
  background: #0e3557;
  border-color: #0e3557;
  color: #ffffff;
}

.hero-actions .btn-secondary,
.hero-actions .btn-secondary:visited {
  background: transparent;
  color: var(--primary-blue);
}

.hero-actions .btn-secondary:hover {
  background: var(--primary-blue);
  color: #ffffff;
}

.profile-links {
  list-style: none;
  margin: 4px 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.profile-links a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  background: #f1f4f8;
  color: var(--primary-blue);
  font-size: 0.88em;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s;
}

.profile-links a:hover {
  background: #e2e9f1;
}

.profile-links svg {
  width: 13px;
  height: 13px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ---------- Latest news ---------- */
.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
}

.all-news {
  font-size: 0.92em;
  font-weight: 700;
  color: var(--primary-blue);
  text-decoration: none;
  white-space: nowrap;
}

.all-news::after {
  content: ' \2192';
}

.all-news:hover {
  text-decoration: underline;
}

.news-tiles {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(var(--news-cols, 3), minmax(0, 1fr));
  gap: 16px;
}

.news-tiles li {
  padding: 18px 20px;
  border-radius: 12px;
  background: #f1f4f8;
  overflow: hidden;
}

/* Picture at the top of a news tile, if the item has one */
.news-tile-image {
  display: block;
  margin: -18px -20px 16px;
  aspect-ratio: 3 / 2;
  background: #e2e9f1;
  overflow: hidden;
}

.news-tile-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.news-tile-image:hover img,
.news-tile-image:focus-visible img {
  transform: scale(1.04);
}

.news-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.news-tag {
  padding: 1px 8px;
  border-radius: 6px;
  background: #fdf0e6;
  color: #9a4a1c;
  font-size: 0.78em;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.news-date {
  font-size: 0.86em;
  color: #5b6b7c;
}

.news-tiles h3 {
  margin: 0 0 6px;
  font-size: 1em;
  line-height: 1.4;
  color: #1b2a3a;
}

.news-tiles p {
  margin: 0;
  font-size: 0.92em;
  line-height: 1.55;
  color: #4a5a6c;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (max-width: 860px) {
  .news-tiles {
    grid-template-columns: 1fr;
  }
}

/* ---------- Two-column rows ---------- */
.two-up {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.two-up > .card {
  flex: 1 1 380px;
  min-width: 0;
}

.two-up > .about {
  flex: 3 1 440px;
}

.two-up > .roles {
  flex: 2 1 300px;
}

.about p {
  margin: 0 0 14px;
  max-width: 68ch;
  line-height: 1.7;
  color: #3d4b5c;
}

.about p:last-child {
  margin-bottom: 0;
}

.plain-list,
.timeline {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.plain-list li,
.timeline li > div {
  display: flex;
  flex-direction: column;
  line-height: 1.5;
}

.plain-list strong,
.timeline strong {
  color: #1b2a3a;
}

.plain-list span,
.timeline li > div > span {
  color: #4a5a6c;
}

.timeline li {
  display: flex;
  gap: 20px;
}

.timeline .years {
  flex: 0 0 88px;
  padding-top: 2px;
  font-size: 0.88em;
  font-weight: 700;
  color: #5b6b7c;
}

.timeline .years.current {
  color: #9a4a1c;
}

/* ---------- Contact and newsletter ---------- */
.contact-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  align-items: stretch;
}

.contact-location {
  flex: 1 1 260px;
  padding: 20px 22px;
  border-radius: 12px;
  background: #f1f4f8;
  line-height: 1.6;
  color: #3d4b5c;
}

.newsletter-box {
  position: relative;
  flex: 2 1 380px;
  min-width: 0;
  padding: 20px 22px;
  border-radius: 12px;
  background: #f1f4f8;
}

.newsletter-box h3 {
  margin: 0 0 6px;
  font-size: 1.1em;
  color: var(--primary-blue);
}

.newsletter-box p {
  margin: 0 0 14px;
  line-height: 1.5;
  color: #4a5a6c;
}

.newsletter-form {
  display: flex;
  gap: 10px;
}

.newsletter-input {
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 12px 16px;
  border: 2px solid #dfe5ec;
  border-radius: 999px;
  font: inherit;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.newsletter-input:focus {
  border-color: var(--primary-blue);
  box-shadow: 0 0 0 3px rgba(21, 76, 121, 0.12);
}

.newsletter-btn {
  padding: 12px 24px;
  border: none;
  border-radius: 999px;
  background: var(--primary-blue);
  color: #ffffff;
  font: inherit;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.2s;
}

.newsletter-btn:hover:not(:disabled) {
  background: #0e3557;
}

.newsletter-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.subscription-message {
  margin-top: 14px;
  padding: 10px 14px;
  border-radius: 8px;
  font-weight: 500;
}

.subscription-message.success {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.subscription-message.error {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

.privacy-note {
  margin: 12px 0 0 !important;
  font-size: 0.85em;
  color: #5f6d7e;
}

/* Hidden from people; only spam bots fill it in */
.trap {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  opacity: 0;
}

/* ---------- Message box ---------- */
.chat-widget-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 20px;
}

.chat-widget {
  width: 460px;
  max-width: 100%;
  max-height: calc(100vh - 40px);
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.chat-widget:focus {
  outline: none;
}

.chat-header {
  background: linear-gradient(135deg, #154c79 0%, #1e5a8a 100%);
  color: white;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.chat-header-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.chat-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.chat-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.chat-header-text h3 {
  margin: 0;
  font-size: 1em;
  font-weight: 600;
}

.chat-status {
  font-size: 0.8em;
  opacity: 0.9;
}

.close-btn {
  flex: 0 0 auto;
  width: 40px;
  height: 40px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.24);
}

.close-btn svg {
  width: 18px;
  height: 18px;
}

.message-form {
  padding: 20px 24px 22px;
  overflow-y: auto;
}

.message-intro {
  margin: 0 0 18px;
  padding: 12px 16px;
  border-radius: 4px 14px 14px 14px;
  background: #f1f4f8;
  line-height: 1.5;
  color: #3d4b5c;
}

.form-row {
  display: flex;
  gap: 14px;
}

.form-row .form-group {
  flex: 1 1 0;
  min-width: 0;
}

.form-group {
  margin-bottom: 14px;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  font-size: 0.9em;
  font-weight: 600;
  color: #2c3e50;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 11px 14px;
  border: 2px solid #dfe5ec;
  border-radius: 10px;
  background: #ffffff;
  color: #2c3e50;
  font: inherit;
  font-size: 16px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-group textarea {
  resize: vertical;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--primary-blue);
  box-shadow: 0 0 0 3px rgba(21, 76, 121, 0.12);
}

.message-error {
  margin: 0 0 14px;
  padding: 10px 14px;
  border: 1px solid #f5c6cb;
  border-radius: 8px;
  background: #f8d7da;
  line-height: 1.5;
  color: #721c24;
}

.message-error a {
  color: inherit;
}

.submit-btn {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 999px;
  background: var(--primary-blue);
  color: #ffffff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s;
}

.submit-btn:hover:not(:disabled) {
  background: #0e3557;
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.message-sent {
  padding: 40px 32px 32px;
  text-align: center;
}

.message-sent svg {
  width: 56px;
  height: 56px;
  fill: none;
  stroke: #1f7a4d;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.message-sent h4 {
  margin: 14px 0 8px;
  font-size: 1.3em;
  color: var(--primary-blue);
}

.message-sent p {
  margin: 0 0 26px;
  line-height: 1.55;
  color: #3d4b5c;
  overflow-wrap: anywhere;
}

/* ---------- Floating message button ---------- */
.floating-chat-btn {
  position: fixed;
  right: 30px;
  bottom: 30px;
  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 54px;
  padding: 0 22px 0 18px;
  border: 2px solid #ffffff;
  border-radius: 999px;
  background: var(--primary-blue);
  color: #ffffff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(21, 76, 121, 0.3);
  transition: background 0.2s, box-shadow 0.2s;
}

.floating-chat-btn:hover {
  background: #0e3557;
  box-shadow: 0 12px 32px rgba(21, 76, 121, 0.4);
}

.floating-chat-btn:focus-visible,
.close-btn:focus-visible,
.submit-btn:focus-visible,
.newsletter-btn:focus-visible {
  outline: 3px solid #ffb700;
  outline-offset: 2px;
}

.floating-chat-btn svg {
  width: 24px;
  height: 24px;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero {
    padding: 22px;
    gap: 22px;
  }

  .hero-photo {
    flex-basis: 100%;
    min-height: 0;
  }

  .hero-photo img {
    height: auto;
    aspect-ratio: 4 / 5;
    max-height: 420px;
  }

  .hero h1 {
    font-size: 2em;
  }

  .card {
    padding: 22px;
  }

  .newsletter-form {
    flex-direction: column;
  }

  .floating-chat-btn {
    right: 20px;
    bottom: 20px;
    justify-content: center;
    width: 54px;
    padding: 0;
  }

  .btn-label {
    display: none;
  }
}

@media (max-width: 480px) {
  .hero h1 {
    font-size: 1.75em;
  }

  .timeline li {
    gap: 12px;
  }

  .timeline .years {
    flex-basis: 76px;
  }

  .chat-widget-overlay {
    padding: 10px;
  }

  .form-row {
    flex-direction: column;
    gap: 0;
  }
}

/* CSS Variables for consistent theming */
:root {
  --primary-blue: #154c79;
  --primary-orange: #ff6b35;
  --text-dark: #2c3e50;
  --text-medium: #576574;
  --background-light: #f8f9fa;
}
  /* ---------- Picture credit on news tiles ---------- */
.news-tiles p.news-credit {
  display: block;
  margin-top: 10px;
  font-size: 0.76em;
  color: #6a7889;
}

.news-credit a {
  color: inherit;
  text-decoration: underline;
}
</style>
