// components/Contact.vue
<template>
  <div class="container contact-page">
    <div class="contact-grid">
      <!-- Contact details -->
      <section class="card details">
        <p class="eyebrow">Contact</p>
        <h1>Get in touch</h1>
        <p class="lead">
          Dr Cheng welcomes enquiries about research collaboration, health measurement and valuation
          projects, and student supervision.
        </p>

        <dl class="detail-list">
          <div>
            <dt>Email</dt>
            <dd><a href="mailto:cheng.lingjie@nus.edu.sg">cheng.lingjie@nus.edu.sg</a></dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd>
              Alice Lee Centre for Nursing Studies<br>
              Yong Loo Lin School of Medicine, National University of Singapore<br>
              Centre for Translational Medicine, Block MD6, Level 5<br>
              14 Medical Drive, Singapore 117599
            </dd>
          </div>
          <div>
            <dt>Prospective students</dt>
            <dd>
              Students interested in honours, master's or PhD research in health measurement, valuation
              or economic evaluation are welcome to write with a short CV and a note on their interests.
            </dd>
          </div>
        </dl>

        <ul class="profile-links" aria-label="Profiles">
          <li v-for="profile in profiles" :key="profile.label">
            <a :href="profile.url" target="_blank" rel="noopener noreferrer">
              {{ profile.label }}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
            </a>
          </li>
        </ul>
      </section>

      <!-- Message form (sent through Formspree, as before) -->
      <section class="card form-card">
        <h2>Send a message</h2>
        <form class="contact-form" @submit.prevent="submitForm">
          <div class="form-row">
            <div class="form-group">
              <label for="firstName">First name</label>
              <input type="text" id="firstName" v-model="form.firstName" autocomplete="given-name" required>
            </div>
            <div class="form-group">
              <label for="lastName">Last name</label>
              <input type="text" id="lastName" v-model="form.lastName" autocomplete="family-name" required>
            </div>
          </div>

          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" v-model="form.email" autocomplete="email" required>
          </div>

          <div class="form-group">
            <label for="subject">Subject</label>
            <input type="text" id="subject" v-model="form.subject" required>
          </div>

          <div class="form-group message-group">
            <label for="message">Message</label>
            <textarea id="message" v-model="form.message" required></textarea>
          </div>

          <button class="submit-btn" type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Sending...' : 'Send message' }}
          </button>

          <div v-if="submitMessage" class="submit-message" :class="submitStatus" role="status">
            {{ submitMessage }}
          </div>
        </form>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Contact',
  data() {
    return {
      form: {
        firstName: '',
        lastName: '',
        email: '',
        subject: '',
        message: ''
      },
      isSubmitting: false,
      submitMessage: '',
      submitStatus: '',
      profiles: [
        { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=IjgLMBkAAAAJ&hl=en' },
        { label: 'ORCID', url: 'https://orcid.org/0000-0002-5338-578X' },
        { label: 'NUS profile', url: 'https://medicine.nus.edu.sg/nursing/our-people/our-faculty/assistant-professors/cheng-ling-jie/' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/chenglingjie/' },
        { label: 'ResearchGate', url: 'https://www.researchgate.net/profile/Ling-Jie-Cheng' },
        { label: 'X (Twitter)', url: 'https://twitter.com/JeremyChengLJ' }
      ]
    }
  },
  methods: {
    async submitForm() {
      this.isSubmitting = true
      this.submitMessage = ''
      try {
        const response = await fetch('https://formspree.io/f/mwpbjqvo', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: `${this.form.firstName} ${this.form.lastName}`,
            email: this.form.email,
            subject: this.form.subject,
            message: this.form.message,
            _replyto: this.form.email,
            _subject: `VALUE Lab Contact: ${this.form.subject}`
          })
        })
        if (response.ok) {
          this.form = { firstName: '', lastName: '', email: '', subject: '', message: '' }
          this.submitMessage = "Thank you for your message. We'll get back to you soon."
          this.submitStatus = 'success'
          setTimeout(() => { this.submitMessage = '' }, 8000)
        } else {
          throw new Error('Failed to send message')
        }
      } catch (error) {
        console.error('Contact form error:', error)
        this.submitMessage = 'Sorry, your message could not be sent. Please try again, or email cheng.lingjie@nus.edu.sg directly.'
        this.submitStatus = 'error'
      } finally {
        this.isSubmitting = false
      }
    }
  }
}
</script>

<style scoped>
/* ---------- Page layout ---------- */
.container.contact-page {
  width: min(1080px, calc(100% - 48px));
  max-width: none;
  margin: 0 auto;
  padding: 0 0 24px;
  background: transparent;
  box-shadow: none;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  align-items: stretch;
}

.card {
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 1px 3px rgba(21, 76, 121, 0.08), 0 4px 16px rgba(21, 76, 121, 0.06);
  padding: 32px 36px;
}

/* ---------- Details ---------- */
.eyebrow {
  margin: 0 0 10px;
  font-size: 0.8em;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #9a4a1c;
}

.details h1 {
  margin: 0 0 12px;
  font-size: 2.1em;
  line-height: 1.2;
  font-weight: 800;
  color: var(--primary-blue);
  text-align: left;
}

.lead {
  margin: 0;
  font-size: 1.05em;
  line-height: 1.65;
  color: #3d4b5c;
}

.detail-list {
  margin: 24px 0 0;
  padding: 20px 0 0;
  border-top: 1px solid #e6ebf1;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.detail-list dt {
  margin: 0 0 4px;
  font-size: 0.78em;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #5b6b7c;
}

.detail-list dd {
  margin: 0;
  line-height: 1.6;
  color: #1b2a3a;
}

.detail-list a {
  color: var(--primary-blue);
  font-weight: 600;
}

.profile-links {
  list-style: none;
  margin: 24px 0 0;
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

/* ---------- Form ---------- */
.form-card {
  display: flex;
  flex-direction: column;
}

.form-card h2 {
  margin: 0 0 20px;
  padding: 0;
  border: none;
  font-size: 1.25em;
  font-weight: 800;
  color: var(--primary-blue);
}

.contact-form {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.message-group {
  flex: 1;
}

.form-group label {
  font-size: 0.9em;
  font-weight: 600;
  color: #1b2a3a;
}

.form-group input,
.form-group textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 11px 14px;
  border: 1.5px solid #dfe5ec;
  border-radius: 10px;
  background: #f8fafc;
  font: inherit;
  color: #1b2a3a;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
}

.form-group textarea {
  flex: 1;
  min-height: 160px;
  resize: vertical;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: var(--primary-blue);
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(21, 76, 121, 0.12);
}

.submit-btn {
  align-self: flex-start;
  min-height: 46px;
  padding: 0 28px;
  border: none;
  border-radius: 999px;
  background: var(--primary-blue);
  color: #ffffff;
  font-size: 0.95em;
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

.submit-message {
  padding: 12px 14px;
  border-radius: 10px;
  font-weight: 500;
  line-height: 1.5;
}

.submit-message.success {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.submit-message.error {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

/* ---------- Responsive ---------- */
@media (max-width: 860px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .card {
    padding: 22px;
  }

  .details h1 {
    font-size: 1.7em;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
