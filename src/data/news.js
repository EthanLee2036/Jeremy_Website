// VALUE Lab news, shared by the News page and the "Latest news" card on Home.
//
// To add news, copy one block and put it anywhere in the list. Items are sorted by date automatically, newest first.
//   date:      'YYYY-MM-DD' for sorting. If you only know the month, use the 1st (e.g. '2027-01-01').
//              An item with a future date stays hidden until that day (Singapore time), then appears by itself.
//   dateLabel: what visitors see, e.g. '1 December 2026' or 'January 2027'.
//   type:      one of 'Publication', 'Grant', 'Talk', 'Award', 'Team'.
//   link:      optional. A page on this site starts with '/' (e.g. '/team'); anything else opens in a new tab.
//   linkLabel: optional text for the link, e.g. 'Read the paper'.
//   image:     optional picture, e.g. '/img/news-my-picture.jpg' (upload it to public/img/).
//              A landscape picture (3:2, like 1200 x 800) fits best. Clicking it opens it full size.
//   imageAlt:  a short description of the picture, for screen readers.
//   imagePosition: optional, which part of the picture to keep in the thumbnail, e.g. 'center top'.

const allNews = [
  {
    date: '2026-12-01',
    dateLabel: '1 December 2026',
    type: 'Team',
    title: 'Dr Cheng Ling Jie appointed Research Assistant Professor at NUS Nursing',
    text: 'Dr Cheng has taken up a Research Assistant Professor post at the Alice Lee Centre for Nursing Studies, Yong Loo Lin School of Medicine, National University of Singapore, following his NUS Overseas Postdoctoral Fellowship at the University of Oxford.',
    image: '/img/CHENG-LING-JIE_NUS-OAM-9.jpg',
    imageAlt: 'Dr Cheng Ling Jie (Jeremy)',
    imagePosition: 'center 18%'
  },
  {
    date: '2026-12-11',
    dateLabel: '11 December 2026',
    type: 'Team',
    title: 'New profile pages for the VALUE Lab team',
    text: 'Profiles of team members are now on the Team page, with their research, publications and presentations.',
    link: '/team',
    linkLabel: 'Meet the team',
    image: '/img/news-team-profiles-2026.jpg',
    imageAlt: 'Headshots of six VALUE Lab team members'
  },
  {
    date: '2026-12-14',
    dateLabel: '14 December 2026',
    type: 'Publication',
    title: 'EQ VAS meta-analysis accepted in The Patient',
    text: 'Our three-level meta-analysis of 115 population-based EQ VAS estimates from 54 countries, on how published mean EQ VAS varies between and within countries, has been accepted in The Patient - Patient-Centered Outcomes Research. The paper is based on Joshua Teoh\'s undergraduate honours thesis, which also won him the NUS Outstanding Undergraduate Researcher Prize 2026. Congratulations, Joshua!',
    link: '/publications',
    linkLabel: 'See all publications',
    image: '/img/news-joshua-ourp-2026.jpg',
    imageAlt: 'Poster: Joshua Teoh Ee-An, recipient of the NUS Outstanding Undergraduate Researcher Prize, with his project on global variability in EQ VAS, supervised by Dr Jeremy Cheng',
    imageCredit: 'Image adapted from a post by NUS Nursing',
    imageCreditLink: 'https://www.linkedin.com/posts/nusnursing_nusnursing-shapethefuture-studentresearch-activity-7487793981112655872-jlZb?utm_source=share&utm_medium=member_desktop&rcm=ACoAACKUFP0Bj44R486ZZTDFzW3GSvQaYLjHWiI',
    imageCreditLinkText: 'post'
  },
  {
    date: '2026-12-27',
    dateLabel: '27 December 2026',
    type: 'Team',
    title: 'VALUE Lab year-end retreat',
    text: 'We wrapped up 2026 with our year-end retreat. Thank you to everyone who joined us, and to all our members, students and collaborators who could not make it, for everything you have contributed to VALUE Lab over the years. We hope you had a merry Christmas, and we wish you all a healthy and fulfilling New Year!',
    link: '/team',
    linkLabel: 'Meet the team',
    image: '/img/news-retreat-2026.jpg',
    imageAlt: 'VALUE Lab members smiling around a table of food at the year-end retreat',
    imagePosition: 'center 42%'
  },
  {
    date: '2027-01-01',
    dateLabel: '1 January 2027',
    type: 'Team',
    title: 'Happy New Year from VALUE Lab',
    text: 'Happy New Year from everyone at VALUE Lab! We wish you good health, happiness and success in 2027, and we look forward to another year of research with our team, students, collaborators and partners.',
    image: '/img/news-happy-new-year-2027.jpg',
    imageAlt: 'Happy New Year 2027 card from VALUE Lab, with fireworks rising from the heartbeat line in the lab logo'
  },
  {
    date: '2027-01-01',
    dateLabel: '1 January 2027',
    type: 'Team',
    title: 'Dr Annushiah Vasan Thakumar promoted to Senior Lecturer',
    text: 'Congratulations to Dr Annushiah Vasan Thakumar, our Health Preference and HEOR Specialist, on her promotion to Senior Lecturer at the School of Pharmacy, Faculty of Health and Medical Sciences, Taylor\'s University, Malaysia, from January 2027.',
    link: '/team/annushiah-vasan-thakumar',
    linkLabel: 'View her profile',
    image: '/img/news-annushiah-senior-lecturer-2027.jpg',
    imageAlt: 'Congratulations card for Dr Annushiah Vasan Thakumar on her promotion to Senior Lecturer at Taylor\'s University'
  }
]

// News dated in the future stays hidden until that day (Singapore time)
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Singapore' }).format(new Date())
export default allNews.filter(item => item.date <= today)
