<template>
  <div class="container about">
    <!-- Introduction with the logo -->
    <section class="card hero">
      <p class="eyebrow">About VALUE Lab</p>
      <h1>VALUE Lab Logo Overview</h1>
      <p class="lead">
        The VALUE Lab logo is a visual representation of our research mission, academic journey, and dedication to advancing health outcomes. It integrates the colour legacies of my alma mater, the National University of Singapore (NUS), and my postdoctoral home, the National Perinatal Epidemiology Unit (NPEU) at the University of Oxford, blending heritage with research purpose.
      </p>
      <div class="logo-panel">
        <img src="/img/logo2.jpg" alt="VALUE Lab logo" class="lab-logo">
      </div>
    </section>

    <!-- Symbolism, colours and elements -->
    <section class="card">
      <h2>Symbolism and Meaning</h2>
      <p class="body-text">
        The VALUE Lab logo visually expresses our research mission and academic journey, blending the legacies of National University of Singapore (NUS) and National Perinatal Epidemiology Unit (NPEU), University of Oxford.
      </p>

      <h3>Color Palette</h3>
      <ul class="swatches">
        <li v-for="color in colorPalette" :key="color.name">
          <span class="swatch" :style="{ backgroundColor: color.hex }" aria-hidden="true"></span>
          <div>
            <strong>{{ color.name }}</strong>
            <span>{{ color.meaning }}</span>
          </div>
        </li>
      </ul>

      <h3>Symbolic Elements</h3>
      <p class="body-text">
        The heart with a pulse line reflects our commitment to patient-reported outcomes (PROMs) and quality of life research, while the measurement ruler signifies our dedication to validation, valuation, and evidence synthesis.
      </p>
      <ul class="symbols">
        <li v-for="symbol in symbols" :key="symbol.name">
          <span class="icon" aria-hidden="true">{{ symbol.icon }}</span>
          <div>
            <strong>{{ symbol.name }}</strong>
            <span>{{ symbol.description }}</span>
          </div>
        </li>
      </ul>
    </section>

    <!-- Mission -->
    <section class="card mission">
      <p class="eyebrow">Our mission</p>
      <p class="mission-text">
        Together, these elements illustrate our mission: to drive impactful research, bridge academic excellence from Singapore to Oxford, and advance healthcare outcomes through innovation, collaboration, and patient-centred care.
      </p>
    </section>
  </div>
</template>

<script>
export default {
  name: 'AboutLab',
  data() {
    return {
      colorPalette: [
        {
          name: 'NPEU Deep Purple',
          hex: '#5c3478',
          meaning: 'Wisdom, dignity, research excellence'
        },
        {
          name: 'NUS Blue',
          hex: '#005fa3',
          meaning: 'Trust, knowledge'
        },
        {
          name: 'NUS Orange',
          hex: '#ff6600',
          meaning: 'Enthusiasm, creativity, determination'
        }
      ],
      symbols: [
        {
          icon: '❤️‍🩹',
          name: 'Heart with Pulse Line',
          description: 'Commitment to patient-reported outcomes (PROMs) and quality of life research.'
        },
        {
          icon: '📏',
          name: 'Measurement Ruler',
          description: 'Dedication to validation, valuation, and evidence synthesis.'
        }
      ]
    }
  },
  mounted() {
    document.title = 'About | VALUE Lab'
  }
}
</script>

<style scoped>
/* ---------- Page layout: same 1080px width and cards as the Home, Research Themes and Team pages ---------- */
.container.about {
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
  margin: 0 0 12px;
  font-size: 2.1em;
  line-height: 1.2;
  font-weight: 800;
  color: var(--primary-blue, #154c79);
  text-align: left;
}

h2 {
  margin: 0 0 12px;
  padding: 0;
  border: none;
  font-size: 1.25em;
  font-weight: 800;
  color: var(--primary-blue, #154c79);
  text-align: left;
}

h3 {
  margin: 28px 0 12px;
  font-size: 0.82em;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #9a4a1c;
}

.lead {
  margin: 0;
  font-size: 1.05em;
  line-height: 1.7;
  color: #3d4b5c;
}

.body-text {
  margin: 0;
  line-height: 1.7;
  color: #3d4b5c;
}

/* ---------- Logo ---------- */
.logo-panel {
  margin-top: 24px;
  padding: 24px;
  border: 1px solid #e6ebf1;
  border-radius: 12px;
  background: #ffffff;
  text-align: center;
}

.lab-logo {
  display: block;
  width: 100%;
  max-width: 640px;
  height: auto;
  margin: 0 auto;
}

/* ---------- Colours and symbols ---------- */
.swatches,
.symbols {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 16px;
}

.swatches {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.symbols {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-top: 16px;
}

.swatches li,
.symbols li {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 18px;
  border-radius: 12px;
  background: #f4f7fb;
}

.swatches strong,
.symbols strong {
  display: block;
  color: #1b2a3a;
  line-height: 1.4;
}

.swatches span:not(.swatch),
.symbols span:not(.icon) {
  display: block;
  margin-top: 2px;
  font-size: 0.92em;
  line-height: 1.5;
  color: #4a5a6c;
}

.swatch {
  flex: 0 0 32px;
  width: 32px;
  height: 32px;
  border-radius: 8px;
}

.icon {
  flex: 0 0 auto;
  font-size: 1.8em;
  line-height: 1;
}

/* ---------- Mission ---------- */
.mission-text {
  margin: 0;
  font-size: 1.1em;
  line-height: 1.7;
  font-weight: 500;
  color: #1b2a3a;
}

/* ---------- Responsive ---------- */
@media (max-width: 860px) {
  .swatches {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .container.about {
    width: calc(100% - 32px);
  }

  .card {
    padding: 24px 20px;
  }

  h1 {
    font-size: 1.75em;
  }

  .symbols {
    grid-template-columns: 1fr;
  }

  .logo-panel {
    padding: 16px;
  }
}
</style>
