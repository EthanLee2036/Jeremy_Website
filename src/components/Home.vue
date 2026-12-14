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
          <div class="newsletter-form">
            <input
              v-model="newsletterEmail"
              type="email"
              placeholder="Enter your email address"
              aria-label="Email address"
              class="newsletter-input"
              @keyup.enter="subscribeNewsletter"
            >
            <button
              @click="subscribeNewsletter"
              class="newsletter-btn"
              :disabled="!newsletterEmail.trim() || isSubscribing"
            >
              <span v-if="isSubscribing">Subscribing...</span>
              <span v-else>Subscribe</span>
            </button>
          </div>
          <div v-if="subscriptionMessage" class="subscription-message" :class="subscriptionStatus">
            {{ subscriptionMessage }}
          </div>
        </div>
      </div>
    </section>
    <!-- Chat Widget -->
    <div v-if="showChatWidget" class="chat-widget-overlay" @click="closeChatWidget">
      <div class="chat-widget" @click.stop>
        <div class="chat-header">
          <div class="chat-header-info">
            <div class="chat-avatar">
              <img src="/img/CHENG-LING-JIE_NUS-OAM-9.jpg" alt="Dr Cheng">
            </div>
            <div class="chat-header-text">
              <h3>Dr Cheng Ling Jie</h3>
              <span class="chat-status">{{ isOnline ? 'Online' : 'Leave a message' }}</span>
            </div>
          </div>
          <div class="chat-header-actions">
            <button @click="showAdminPanel" class="mode-toggle" title="Admin Panel (Dr Cheng only)" style="opacity: 0.3;">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM19 7V6C19 3.8 17.2 2 15 2H9C6.8 2 5 3.8 5 6V7H3V9H5V19C5 20.1 5.9 21 7 21H17C18.1 21 19 20.1 19 19V9H21V7H19ZM17 19H7V9H17V19Z"/>
              </svg>
            </button>
            <button @click="toggleMode" class="mode-toggle" :title="currentMode === 'chat' ? 'Switch to Message' : 'Switch to Chat'">
              <svg v-if="currentMode === 'chat'" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
              </svg>
            </button>
            <button @click="closeChatWidget" class="close-btn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Chat Mode -->
        <div v-if="currentMode === 'chat'" class="chat-content">
          <!-- Visitor Information Collection -->
          <div v-if="showContactInfo" class="visitor-info-form">
            <div class="form-header">
              <h4>It sounds like you're really interested in Dr Cheng's work! 🎓</h4>
              <p>Would you mind sharing your contact info? That way Dr Cheng can follow up with you directly about potential collaboration or opportunities:</p>
            </div>
            <div class="form-row">
              <input 
                v-model="visitorInfo.name" 
                placeholder="Your name" 
                class="visitor-input"
                type="text"
              >
              <input 
                v-model="visitorInfo.email" 
                placeholder="Your email" 
                type="email"
                class="visitor-input"
              >
            </div>
            <div class="form-actions">
              <button @click="collectVisitorInfo" class="collect-btn" :disabled="!visitorInfo.name.trim() || !visitorInfo.email.trim()">
                Continue Our Chat
              </button>
              <button @click="skipContactInfo" class="skip-btn">Maybe later</button>
            </div>
          </div>

          <div class="chat-messages" ref="chatMessages">
            <div v-for="message in messages" :key="message.id" class="message" :class="{ 'user': message.sender === 'user', 'assistant': message.sender === 'assistant' }">
              <div class="message-content">
                <p>{{ message.text }}</p>
                <span class="message-time">{{ message.time }}</span>
              </div>
            </div>
            <div v-if="isTyping" class="message assistant">
              <div class="message-content">
                <div class="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
          <div class="chat-input-area">
            <!-- Action Buttons -->
            <div class="chat-actions" v-if="messages.length > 4 && !showContactInfo">
              <button @click="requestHumanChat" class="action-btn human-btn">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V19A2 2 0 0 0 5 21H19A2 2 0 0 0 21 19V9Z"/>
                </svg>
                Connect with Dr Cheng
              </button>
              <button @click="sendChatHistory" class="action-btn email-btn" v-if="visitorInfo.collected">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                Email this chat
              </button>
            </div>
            
            <div class="chat-input-container">
              <input 
                v-model="currentMessage" 
                @keyup.enter="sendMessage"
                @input="handleInput"
                placeholder="Type your message..." 
                class="chat-input"
                :disabled="isTyping"
                ref="chatInput"
              >
              <button @click="sendMessage" class="send-btn" :disabled="!currentMessage.trim() || isTyping">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Message Mode -->
        <div v-else class="message-form">
          <div class="form-group">
            <label for="name">Name *</label>
            <input 
              v-model="messageForm.name" 
              type="text" 
              id="name" 
              placeholder="Your full name"
              required
            >
          </div>
          <div class="form-group">
            <label for="email">Email *</label>
            <input 
              v-model="messageForm.email" 
              type="email" 
              id="email" 
              placeholder="your.email@example.com"
              required
            >
          </div>
          <div class="form-group">
            <label for="subject">Subject *</label>
            <input 
              v-model="messageForm.subject" 
              type="text" 
              id="subject" 
              placeholder="Research collaboration, academic inquiry, etc."
              required
            >
          </div>
          <div class="form-group">
            <label for="message">Message *</label>
            <textarea 
              v-model="messageForm.message" 
              id="message" 
              rows="4" 
              placeholder="Please describe your inquiry in detail..."
              required
            ></textarea>
          </div>
          <button @click="sendFormMessage" class="submit-btn" :disabled="!isFormValid || isSubmitting">
            <span v-if="isSubmitting">Sending...</span>
            <span v-else>Send Message</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Floating Chat Button -->
    <button v-if="!showChatWidget" @click="toggleChatWidget" class="floating-chat-btn">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
      </svg>
      <div class="chat-notification" v-if="hasNewMessage">1</div>
    </button>
  </div>
</template>

<script>
// Include EmailJS SDK: https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js
import newsItems from '../data/news.js'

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
      showChatWidget: false,
      currentMode: 'chat',
      isOnline: true,
      isTyping: false,
      isSubmitting: false,
      hasNewMessage: false,
      currentMessage: '',
      showContactInfo: false,

      // Profile links shown under the introduction
      profileLinks: [
        { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=IjgLMBkAAAAJ&hl=en' },
        { label: 'ORCID', url: 'https://orcid.org/0000-0002-5338-578X' },
        { label: 'NUS profile', url: 'https://medicine.nus.edu.sg/nursing/our-people/our-faculty/assistant-professors/cheng-ling-jie/' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/chenglingjie/' },
        { label: 'ResearchGate', url: 'https://www.researchgate.net/profile/Ling-Jie-Cheng' },
        { label: 'X (Twitter)', url: 'https://twitter.com/JeremyChengLJ' }
      ],
      
      // Newsletter subscription
      newsletterEmail: '',
      isSubscribing: false,
      subscriptionMessage: '',
      subscriptionStatus: '', // 'success' or 'error'
      
      visitorInfo: {
        name: '',
        email: '',
        collected: false
      },
      messages: [
        {
          id: 1,
          sender: 'assistant',
          text: 'Hi there! 👋 I\'m Dr Cheng\'s AI assistant. I\'m here to help you learn about his research in health economics and connect you with opportunities for collaboration. What brings you to his website today?',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ],
      messageForm: {
        name: '',
        email: '',
        subject: '',
        message: ''
      },
      messageIdCounter: 2,
      chatHistory: [],
      
      // Email configuration
      emailConfig: {
        serviceID: 'service_xxxxxxx', // Replace with your EmailJS service ID
        templateID: 'template_xxxxxxx', // Replace with your EmailJS template ID
        userID: 'your_user_id', // Replace with your EmailJS user ID
        
        // Template IDs for different email types
        templates: {
          newsletter: 'template_newsletter', // For newsletter subscriptions
          chatNotification: 'template_chat_notify', // For chat notifications
          formMessage: 'template_form_message', // For form messages
          chatHistory: 'template_chat_history' // For chat history emails
        }
      }
    };
  },
  computed: {
    // The three newest items for the Latest news card
    latestNews: function() {
      return [...this.newsItems].sort(function(a, b) { return b.date.localeCompare(a.date) }).slice(0, 3);
    },
    isFormValid: function() {
      return this.messageForm.name.trim() && 
             this.messageForm.email.trim() && 
             this.messageForm.subject.trim() && 
             this.messageForm.message.trim();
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
    // Initialize EmailJS
    initializeEmailJS: function() {
      if (typeof emailjs !== 'undefined') {
        emailjs.init(this.emailConfig.userID);
      } else {
        console.warn('EmailJS not loaded. Email functionality will be limited.');
      }
    },
    
    // Newsletter subscription
    subscribeNewsletter: function() {
      var self = this;
      
      if (!this.newsletterEmail.trim()) return;
      
      this.isSubscribing = true;
      this.subscriptionMessage = '';
      
      var templateParams = {
        subscriber_email: this.newsletterEmail,
        subscriber_name: 'Website Visitor',
        subscription_date: new Date().toLocaleDateString(),
        dr_cheng_email: 'ethanlee2036@gmail.com' // Dr. Cheng's email
      };
      
      // Send notification to Dr. Cheng
      this.sendEmail(this.emailConfig.templates.newsletter, templateParams)
        .then(function(response) {
          console.log('Newsletter subscription successful:', response);
          self.subscriptionMessage = 'Successfully subscribed! You will receive updates about Dr. Cheng\'s research.';
          self.subscriptionStatus = 'success';
          self.newsletterEmail = '';
          
          // Store subscription locally (optional)
          if (typeof localStorage !== 'undefined') {
            var subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
            subscribers.push({
              email: templateParams.subscriber_email,
              date: templateParams.subscription_date
            });
            localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
          }
          
        })
        .catch(function(error) {
          console.error('Newsletter subscription failed:', error);
          self.subscriptionMessage = 'Subscription failed. Please try again or contact directly.';
          self.subscriptionStatus = 'error';
        })
        .finally(function() {
          self.isSubscribing = false;
          setTimeout(function() {
            self.subscriptionMessage = '';
            self.subscriptionStatus = '';
          }, 5000);
        });
    },
    
    // Enhanced email sending method
    sendEmail: function(templateId, templateParams) {
      if (typeof emailjs !== 'undefined') {
        return emailjs.send(this.emailConfig.serviceID, templateId, templateParams);
      } else {
        // Fallback: create mailto link
        var subject = encodeURIComponent(templateParams.subject || 'Website Contact');
        var body = encodeURIComponent(this.formatEmailFallback(templateParams));
        var mailtoUrl = 'mailto:ethanlee2036@gmail.com?subject=' + subject + '&body=' + body;
        window.open(mailtoUrl);
        return Promise.resolve({ status: 'fallback', message: 'Opened email client' });
      }
    },
    
    // Format email content for fallback
    formatEmailFallback: function(params) {
      var content = 'Website Contact Form\n\n';
      Object.keys(params).forEach(function(key) {
        if (key !== 'dr_cheng_email' && key !== 'service_id') {
          content += key.replace(/_/g, ' ').toUpperCase() + ': ' + params[key] + '\n';
        }
      });
      content += '\nSent from Dr. Cheng\'s website contact system.';
      return content;
    },
    
    toggleChatWidget: function() {
      this.showChatWidget = !this.showChatWidget;
      if (this.showChatWidget) {
        this.hasNewMessage = false;
        var self = this;
        this.$nextTick(function() {
          self.scrollToBottom();
          if (self.$refs.chatInput) {
            self.$refs.chatInput.focus();
          }
        });
      }
    },
    
    closeChatWidget: function() {
      this.showChatWidget = false;
    },
    
    toggleMode: function() {
      this.currentMode = this.currentMode === 'chat' ? 'message' : 'chat';
      if (this.currentMode === 'chat') {
        var self = this;
        this.$nextTick(function() {
          if (self.$refs.chatInput) {
            self.$refs.chatInput.focus();
          }
        });
      }
    },
    
    getCurrentTime: function() {
      return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    },
    
    sendMessage: function() {
      var self = this;
      
      if (!this.currentMessage.trim() || this.isTyping) return;

      // Trigger contact info collection at the 3rd message
      if (this.messages.length === 3 && !this.visitorInfo.collected) {
        this.showContactInfo = true;
        return;
      }

      var userMessage = {
        id: this.messageIdCounter++,
        sender: 'user',
        text: this.currentMessage,
        time: this.getCurrentTime()
      };
      this.messages.push(userMessage);
      
      this.chatHistory.push({
        type: 'user_message',
        content: this.currentMessage,
        timestamp: new Date().toISOString(),
        visitor: this.visitorInfo.collected ? this.visitorInfo : null
      });
      
      var messageToSend = this.currentMessage;
      this.currentMessage = '';
      
      this.$nextTick(function() {
        self.scrollToBottom();
      });

      this.isTyping = true;
      
      // Generate AI response (simplified for this example)
      setTimeout(function() {
        var response = self.generateAIResponse(messageToSend);
        
        var assistantMessage = {
          id: self.messageIdCounter++,
          sender: 'assistant',
          text: response,
          time: self.getCurrentTime()
        };
        self.messages.push(assistantMessage);
        
        self.chatHistory.push({
          type: 'assistant_response',
          content: response,
          timestamp: new Date().toISOString()
        });
        
        self.isTyping = false;
        self.$nextTick(function() {
          self.scrollToBottom();
        });
        
      }, 1000 + Math.random() * 1000);
    },
    
    generateAIResponse: function(message) {
      var lowerMsg = message.toLowerCase();
      
      if (lowerMsg.includes('how are you') || lowerMsg.includes('how\'s it going')) {
        return "I'm doing great, thank you for asking! 😊 I'm here and ready to help you learn about Dr Cheng's fascinating work in health economics. What brings you to his website today?";
      }
      
      if (lowerMsg.includes('research') || lowerMsg.includes('study')) {
        return "Dr Cheng's research is fascinating! He focuses on health economics and outcomes research, working to improve healthcare decision-making through evidence-based approaches. He's particularly known for his work with quality of life measures. What aspect interests you most?";
      }
      
      if (lowerMsg.includes('collaboration') || lowerMsg.includes('collaborate')) {
        return "That's exciting! Dr Cheng loves collaborating with fellow researchers. His expertise spans health economics, quality of life research, and systematic reviews. He's based at the National University of Singapore and works closely with collaborators in Oxford and across the EuroQol network. What kind of collaboration are you thinking about?";
      }
      
      return "Thanks for reaching out! I'd love to help you learn more about Dr Cheng's work in health economics and outcomes research. He leads VALUE Lab at the National University of Singapore. What specific aspect would you like to know more about?";
    },
    
    sendFormMessage: function() {
      var self = this;
      
      if (!this.isFormValid || this.isSubmitting) return;
      
      this.isSubmitting = true;
      
      var templateParams = {
        from_name: this.messageForm.name,
        from_email: this.messageForm.email,
        subject: this.messageForm.subject,
        message: this.messageForm.message,
        sent_date: new Date().toLocaleDateString(),
        sent_time: new Date().toLocaleTimeString(),
        dr_cheng_email: 'ethanlee2036@gmail.com'
      };
      
      this.sendEmail(this.emailConfig.templates.formMessage, templateParams)
        .then(function(response) {
          console.log('Form message sent successfully:', response);
          alert('Message sent successfully! Dr Cheng will get back to you soon.');
          
          self.messageForm = {
            name: '',
            email: '',
            subject: '',
            message: ''
          };
          
          self.closeChatWidget();
        })
        .catch(function(error) {
          console.error('Failed to send form message:', error);
          alert('Failed to send message. Please try again or contact directly.');
        })
        .finally(function() {
          self.isSubmitting = false;
        });
    },
    
    scrollToBottom: function() {
      if (this.$refs.chatMessages) {
        this.$refs.chatMessages.scrollTop = this.$refs.chatMessages.scrollHeight;
      }
    },
    
    handleInput: function() {
      // Could add typing indicators or other real-time features
    },
    
    collectVisitorInfo: function() {
      if (!this.visitorInfo.name.trim() || !this.visitorInfo.email.trim()) return;
      
      this.visitorInfo.collected = true;
      this.showContactInfo = false;
      
      this.chatHistory.push({
        type: 'visitor_info',
        content: {
          name: this.visitorInfo.name,
          email: this.visitorInfo.email
        },
        timestamp: new Date().toISOString()
      });
      
      var confirmMessage = {
        id: this.messageIdCounter++,
        sender: 'assistant',
        text: 'Perfect! Thanks ' + this.visitorInfo.name + '! 🙏 I\'ve saved your info and Dr Cheng will be able to reach out to you at ' + this.visitorInfo.email + ' if there are good collaboration opportunities. Now, what else would you like to know about his work?',
        time: this.getCurrentTime()
      };
      this.messages.push(confirmMessage);
      
      // Send notification email to Dr. Cheng about new visitor
      this.notifyDrChengAboutVisitor();
      
      var self = this;
      this.$nextTick(function() {
        self.scrollToBottom();
        if (self.$refs.chatInput) {
          self.$refs.chatInput.focus();
        }
      });
    },
    
    skipContactInfo: function() {
      this.showContactInfo = false;
      
      var skipMessage = {
        id: this.messageIdCounter++,
        sender: 'assistant',
        text: 'No worries at all! We can continue chatting. If you decide later that you\'d like Dr Cheng to reach out directly, just click the "Connect with Dr Cheng" button below. What else would you like to know? 😊',
        time: this.getCurrentTime()
      };
      this.messages.push(skipMessage);
      
      var self = this;
      this.$nextTick(function() {
        self.scrollToBottom();
        if (self.$refs.chatInput) {
          self.$refs.chatInput.focus();
        }
      });
    },
    
    requestHumanChat: function() {
      var self = this;
      
      if (!this.visitorInfo.collected) {
        this.showContactInfo = true;
        return;
      }
      
      var templateParams = {
        visitor_name: this.visitorInfo.name,
        visitor_email: this.visitorInfo.email,
        request_type: 'Direct Chat Request',
        request_date: new Date().toLocaleDateString(),
        request_time: new Date().toLocaleTimeString(),
        chat_summary: this.generateChatSummaryText(),
        dr_cheng_email: 'ethanlee2036@gmail.com',
        subject: '🤝 Direct Chat Request from ' + this.visitorInfo.name
      };
      
      this.sendEmail(this.emailConfig.templates.chatNotification, templateParams)
        .then(function(response) {
          console.log('Human chat request sent:', response);
          
          var notifyMessage = {
            id: self.messageIdCounter++,
            sender: 'assistant',
            text: 'I\'ve notified Dr Cheng about your request to chat directly. He will reach out to you at ' + self.visitorInfo.email + ' soon. In the meantime, feel free to continue our conversation or leave a detailed message using the message form.',
            time: self.getCurrentTime()
          };
          self.messages.push(notifyMessage);
          
          alert('Dr Cheng has been notified and will contact you directly!');
          
          self.$nextTick(function() {
            self.scrollToBottom();
          });
        })
        .catch(function(error) {
          console.error('Failed to send human chat request:', error);
          alert('Unable to send notification. Please try using the message form instead.');
        });
    },
    
    sendChatHistory: function() {
      var self = this;
      
      if (!this.visitorInfo.collected) {
        alert('Please provide your contact information first.');
        return;
      }
      
      var templateParams = {
        visitor_name: this.visitorInfo.name,
        visitor_email: this.visitorInfo.email,
        chat_date: new Date().toLocaleDateString(),
        chat_start_time: this.messages[0].time,
        chat_end_time: this.getCurrentTime(),
        message_count: this.messages.length,
        chat_transcript: this.formatChatTranscript(),
        dr_cheng_email: 'ethanlee2036@gmail.com',
        subject: '💬 Chat History - ' + this.visitorInfo.name
      };
      
      this.sendEmail(this.emailConfig.templates.chatHistory, templateParams)
        .then(function(response) {
          console.log('Chat history sent:', response);
          
          var confirmMessage = {
            id: self.messageIdCounter++,
            sender: 'assistant',
            text: 'I\'ve emailed a copy of our conversation to both you (' + self.visitorInfo.email + ') and Dr Cheng. You should receive it shortly.',
            time: self.getCurrentTime()
          };
          self.messages.push(confirmMessage);
          
          alert('Chat history has been emailed to both parties!');
          
          self.$nextTick(function() {
            self.scrollToBottom();
          });
        })
        .catch(function(error) {
          console.error('Failed to send chat history:', error);
          alert('Unable to send email. Please try copying the conversation manually.');
        });
    },
    
    generateChatSummaryText: function() {
      return this.chatHistory.slice(-5).map(function(entry) {
        if (entry.type === 'user_message') {
          return '👤 Visitor: ' + entry.content;
        } else if (entry.type === 'assistant_response') {
          return '🤖 AI Assistant: ' + entry.content;
        }
        return '';
      }).filter(Boolean).join('\n');
    },
    
    formatChatTranscript: function() {
      return this.messages.map(function(msg) {
        var sender = msg.sender === 'user' ? '👤 Visitor' : '🤖 AI Assistant';
        return '[' + msg.time + '] ' + sender + ': ' + msg.text;
      }).join('\n\n');
    },
    
    notifyDrChengAboutVisitor: function() {
      var templateParams = {
        visitor_name: this.visitorInfo.name,
        visitor_email: this.visitorInfo.email,
        notification_type: 'New Visitor Contact Info',
        visit_date: new Date().toLocaleDateString(),
        visit_time: new Date().toLocaleTimeString(),
        recent_conversation: this.generateChatSummaryText(),
        dr_cheng_email: 'ethanlee2036@gmail.com',
        subject: '📝 New Website Visitor: ' + this.visitorInfo.name
      };
      
      this.sendEmail(this.emailConfig.templates.chatNotification, templateParams)
        .then(function(response) {
          console.log('Visitor notification sent to Dr. Cheng:', response);
        })
        .catch(function(error) {
          console.error('Failed to notify Dr. Cheng about visitor:', error);
        });
    },
    
    showAdminPanel: function() {
      if (confirm('Show admin panel? (For Dr Cheng only)')) {
        var adminData = {
          totalChats: this.messages.length,
          visitorInfo: this.visitorInfo,
          chatHistory: this.chatHistory,
          lastActive: new Date().toISOString(),
          newsletterSubscribers: JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]')
        };
        
        console.log('📊 Admin Panel Data:', adminData);
        
        alert('Chat Admin Info:\n' +
          '📧 Visitor: ' + (this.visitorInfo.name || 'Anonymous') + ' (' + (this.visitorInfo.email || 'No email') + ')\n' +
          '💬 Messages: ' + this.messages.length + '\n' +
          '📝 History entries: ' + this.chatHistory.length + '\n' +
          '📬 Newsletter subscribers: ' + adminData.newsletterSubscribers.length + '\n' +
          '🕐 Session started: ' + ((this.messages[0] && this.messages[0].time) || 'Unknown') + '\n\n' +
          'Check console for detailed logs.');
      }
    }
  },
  
  mounted: function() {
    var self = this;
    
    // Initialize EmailJS when component is mounted
    this.initializeEmailJS();
    
    // Show new message notification after 5 seconds
    setTimeout(function() {
      if (!self.showChatWidget) {
        self.hasNewMessage = true;
      }
    }, 5000);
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
  flex: 2 1 380px;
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
  flex: 1;
  min-width: 0;
  padding: 12px 16px;
  border: 2px solid #dfe5ec;
  border-radius: 999px;
  font-size: 1em;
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

/* Visitor Info Form Styles */
.visitor-info-form {
  background: linear-gradient(135deg, #f8f9ff 0%, #e8f2ff 100%);
  padding: 20px;
  margin: 20px;
  border-radius: 12px;
  border: 2px solid #e3e9f1;
  width: calc(100% - 40px);
  box-sizing: border-box;
}

.form-header h4 {
  margin: 0 0 8px 0;
  color: #154c79;
  font-size: 1.1em;
}

.form-header p {
  margin: 0 0 16px 0;
  color: #666;
  font-size: 0.9em;
  line-height: 1.4;
}

.form-row {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  width: 100%;
}

.visitor-input {
  flex: 1;
  padding: 10px 14px;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 0.9em;
  outline: none;
  transition: border-color 0.2s;
  min-width: 0;
  width: 100%;
}

.visitor-input:focus {
  border-color: #154c79;
}

.form-actions {
  display: flex;
  gap: 10px;
}

.collect-btn,
.skip-btn {
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  font-size: 0.9em;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.collect-btn {
  background: #154c79;
  color: white;
  flex: 1;
}

.collect-btn:hover:not(:disabled) {
  background: #1e5a8a;
}

.collect-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.skip-btn {
  background: #f1f3f5;
  color: #666;
  border: 1px solid #ddd;
}

.skip-btn:hover {
  background: #e9ecef;
}

/* Chat Actions Styles */
.chat-actions {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  padding: 0 4px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: white;
  border: 2px solid #e1e5e9;
  border-radius: 20px;
  font-size: 0.8em;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  flex: 1;
  justify-content: center;
}

.action-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(21, 76, 121, 0.1);
}

.action-btn svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.human-btn {
  color: #28a745;
  border-color: #28a745;
}

.human-btn:hover {
  background: #28a745;
  color: white;
}

.email-btn {
  color: #17a2b8;
  border-color: #17a2b8;
}

.email-btn:hover {
  background: #17a2b8;
  color: white;
}

/* Chat Widget Styles */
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
  width: 400px;
  max-width: 90vw;
  height: 600px;
  max-height: 80vh;
  min-height: 500px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  overflow: hidden;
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

.chat-header-actions {
  display: flex;
  gap: 8px;
}

.mode-toggle,
.close-btn {
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
}

.mode-toggle:hover,
.close-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.mode-toggle svg,
.close-btn svg {
  width: 16px;
  height: 16px;
}

.chat-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 0;
}

.chat-messages {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
}

.message {
  display: flex;
}

.message.user {
  justify-content: flex-end;
}

.message.assistant {
  justify-content: flex-start;
}

.message-content {
  max-width: 80%;
  padding: 12px 16px;
  border-radius: 18px;
  position: relative;
}

.message.user .message-content {
  background: #154c79;
  color: white;
  border-bottom-right-radius: 4px;
}

.message.assistant .message-content {
  background: #f1f3f5;
  color: #333;
  border-bottom-left-radius: 4px;
}

.message-content p {
  margin: 0;
  line-height: 1.4;
}

.message-time {
  font-size: 0.7em;
  opacity: 0.7;
  display: block;
  margin-top: 4px;
}

.typing-indicator {
  display: flex;
  gap: 4px;
  align-items: center;
}

.typing-indicator span {
  width: 6px;
  height: 6px;
  background: #999;
  border-radius: 50%;
  animation: typing 1.4s infinite ease-in-out;
}

.typing-indicator span:nth-child(1) {
  animation-delay: -0.32s;
}

.typing-indicator span:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes typing {
  0%, 80%, 100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.chat-input-area {
  padding: 16px 20px 20px 20px;
  border-top: 1px solid #e1e5e9;
  background: #f8f9fa;
  flex-shrink: 0;
}

.chat-input-container {
  display: flex;
  gap: 12px;
  align-items: center;
  min-height: 56px;
}

.chat-input {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #e1e5e9;
  border-radius: 25px;
  outline: none;
  font-size: 0.9em;
  transition: border-color 0.2s;
}

.chat-input:focus {
  border-color: #154c79;
}

.chat-input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.send-btn {
  width: 40px;
  height: 40px;
  background: #154c79;
  border: none;
  border-radius: 50%;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.send-btn:hover:not(:disabled) {
  background: #1e5a8a;
  transform: scale(1.05);
}

.send-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.send-btn svg {
  width: 18px;
  height: 18px;
}

/* Message Form Styles */
.message-form {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  font-weight: 500;
  color: #333;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 0.9em;
  outline: none;
  transition: border-color 0.2s;
  resize: vertical;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: #154c79;
}

.submit-btn {
  width: 100%;
  padding: 14px;
  background: #154c79;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1em;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.submit-btn:hover:not(:disabled) {
  background: #1e5a8a;
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Floating Chat Button */
.floating-chat-btn {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 60px;
  height: 60px;
  background: #154c79;
  border: none;
  border-radius: 50%;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(21, 76, 121, 0.3);
  transition: all 0.3s ease;
  z-index: 1000;
}

.floating-chat-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 12px 32px rgba(21, 76, 121, 0.4);
}

.floating-chat-btn svg {
  width: 24px;
  height: 24px;
}

.chat-notification {
  position: absolute;
  top: -5px;
  right: -5px;
  width: 20px;
  height: 20px;
  background: #ff4757;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8em;
  font-weight: bold;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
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

  .chat-widget {
    width: 95vw;
    height: 85vh;
  }

  .floating-chat-btn {
    bottom: 20px;
    right: 20px;
    width: 55px;
    height: 55px;
  }

  .form-row {
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }

  .visitor-input {
    width: 100%;
    min-width: auto;
  }

  .form-actions {
    flex-direction: column;
    gap: 8px;
  }

  .chat-actions {
    flex-direction: column;
    gap: 6px;
  }

  .action-btn {
    padding: 10px 12px;
    font-size: 0.85em;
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

  .floating-chat-btn {
    width: 50px;
    height: 50px;
  }

  .floating-chat-btn svg {
    width: 20px;
    height: 20px;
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
