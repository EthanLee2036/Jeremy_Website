// main.js
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

// Import components
import Home from './components/Home.vue'
import AboutLab from './components/AboutLab.vue'
import ResearchThemes from './components/ResearchThemes.vue'
import Publications from './components/Publications.vue'
import Presentations from './components/Presentations.vue'
import Portfolio from './components/Portfolio.vue'
import Team from './components/Team.vue'
import EthanLi from './components/EthanLi.vue'
import YenKaiYoong from './components/YenKaiYoong.vue'
import AnnushiahVasanThakumar from './components/AnnushiahVasanThakumar.vue'
import ChengJingYing from './components/ChengJingYing.vue'
import ZhangXin from './components/ZhangXin.vue'
import EmilyKong from './components/EmilyKong.vue'
import CalvinChern from './components/CalvinChern.vue'
import ChenLeAnn from './components/ChenLeAnn.vue'
import ZhaoQian from './components/ZhaoQian.vue'
import TarcisusHo from './components/TarcisusHo.vue'
import News from './components/News.vue'
import Contact from './components/Contact.vue'

// Router configuration
const routes = [
  { path: '/', component: Home },
  { path: '/about', component: AboutLab },
  { path: '/research', component: ResearchThemes },
  { path: '/publications', component: Publications },
  { path: '/presentations', component: Presentations },
  { path: '/portfolio', component: Portfolio },
  { path: '/team/ethan-li', component: EthanLi },
  { path: '/team/yen-kai-yoong', component: YenKaiYoong },
  { path: '/team/annushiah-vasan-thakumar', component: AnnushiahVasanThakumar },
  { path: '/team/cheng-jing-ying', component: ChengJingYing },
  { path: '/team/zhang-xin', component: ZhangXin },
  { path: '/team/emily-kong', component: EmilyKong },
  { path: '/team/calvin-chern', component: CalvinChern },
  { path: '/team/chen-le-ann', component: ChenLeAnn },
  { path: '/team/zhao-qian', component: ZhaoQian },
  { path: '/team/tarcisus-ho', component: TarcisusHo },
  { path: '/team', component: Team },
  { path: '/news', component: News },
  { path: '/contact', component: Contact }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  // Open every page at the top, so a profile clicked from lower down the Team page starts at the header
  scrollBehavior() {
    return { top: 0 }
  }
})

// Pages that set their own tab title do so when they open; every other page goes back to the site title
router.afterEach(() => {
  document.title = 'VALUE Lab - Dr Cheng Ling Jie (Jeremy)'
})

const app = createApp(App)
app.use(router)
app.mount('#app')
