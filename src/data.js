// All portfolio content lives here. Edit this file to update the site.
import {
  SiBootstrap, SiCss, SiExpress, SiFirebase, SiGit, SiGithub, SiHtml5, SiJavascript,
  SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPhp, SiReact, SiTailwindcss, SiTypescript,
} from 'react-icons/si'
import { SiChessdotcom, SiRoblox, SiValorant } from 'react-icons/si'
import { TbApi } from 'react-icons/tb'
import { FaDiscord, FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaTiktok, FaYoutube } from 'react-icons/fa'

// Resolves a file in public/images regardless of where the site is hosted.
export const img = (path) => `${import.meta.env.BASE_URL}images/${path}`

export const profile = {
  brand: 'Zuqwise', // my IGN, and the name I'm building my brand under
  name: 'Jairus Carl F. Esteban',
  brandNote: 'Zuqwise is my IGN, and soon, my brand.',
  role: 'Full Stack Developer',
  tagline: 'Building digital experiences with code, creativity, and a healthy fear of semicolons',
  intro:
    "IT student at Pamantasan ng Lungsod ng Valenzuela. I build responsive web apps, think in systems, and believe knowing why something works matters as much as knowing how. My code is clean. My sleep schedule? We don't talk about that.",
  photo: img('profile/professional.webp'),
  avatar: img('profile/avatar.webp'), // close-up crop for the round picture on About
  logo: `${import.meta.env.BASE_URL}logo.svg`,
  email: 'jairuscarlesteban@gmail.com',
  phone: '+63 918 607 6497',
  location: 'Valenzuela, Philippines',
  school: 'BSIT, Pamantasan ng Lungsod ng Valenzuela',
}

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/certificates', label: 'Certificates' },
  { to: '/contact', label: 'Contact' },
]

export const about = [
  "I'm an Information Technology student at Pamantasan ng Lungsod ng Valenzuela. My tech story started in senior high school, where I specialized in ICT, completed a work immersion program for real industry experience, and earned my TESDA NC II. Basically, I've been fixing things (and occasionally breaking them on purpose) for a while now.",
  "I also have a soft spot for leadership roles. I served as an officer in the Citizens Advancement Training (CAT) in senior high school, then joined the Naval Reserve Officers' Training Corps (NROTC) in college. It taught me leadership, teamwork, and how to look fully awake at 5 AM, which is honestly my most underrated skill.",
  "When I'm not coding, I'm at the gym. It keeps me disciplined, consistent, and mentally tough. Turns out progressive overload works on code too: add a little more every day. So yes, I can carry your backend and your groceries.",
  "I'm always leveling up, both technically and personally, on my way to becoming a well-rounded IT professional. The kind your team is glad to have around, and not just because I fix the Wi-Fi.",
]

export const skills = [
  { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS3', icon: SiCss, color: '#1572B6' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', icon: SiNextdotjs, color: 'currentColor' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'Express.js', icon: SiExpress, color: 'currentColor' },
  { name: 'PHP', icon: SiPhp, color: '#777BB4' },
  { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'Git', icon: SiGit, color: '#F05032' },
  { name: 'GitHub', icon: SiGithub, color: 'currentColor' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
  { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
  { name: 'REST APIs', icon: TbApi, color: '#f7253d' },
]

// Filter tabs on the Projects page; `category` on each project must match an id here.
export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'game', label: 'Games' },
  { id: 'web', label: 'Web' },
  { id: 'design', label: 'Design' },
]

// `featured` gets the wide spotlight card; `role` shows what I did on team projects.
// Add `gallery: [img('projects/a.webp'), img('projects/b.webp')]` to show more screenshots in the viewer.
export const projects = [
  {
    category: 'game',
    featured: true,
    title: 'Ten Days to Sundown',
    description:
      "A survival card game built in Unity with my groupmates. Ten days until the sun goes down, a bunker with two seats, and players trading, scavenging and backstabbing over food, water and medicine. I was the team's developer, so if the bots betray you, that's on me.",
    image: img('projects/tenDaysToSundown.webp'),
    tags: ['Unity', 'C#', 'Card Game', 'Team Project'],
    role: 'Developer',
    url: 'https://github.com/vartcadestudios/Vartcade-Studios',
    linkLabel: 'View on GitHub',
  },
  {
    category: 'web',
    title: 'Vairus University',
    description:
      'An online enrollment portal for a school. Admins manage students, courses, subjects, sections and schedules, approve enrollment requests, and export filtered reports as CSV or PDF. Students pick subjects, track their requests and see their approved schedule. Enrollment season, minus the long lines.',
    image: img('projects/vairus-1.webp'),
    gallery: [1, 2, 3, 4, 5].map((n) => img(`projects/vairus-${n}.webp`)),
    tags: ['PHP', 'MySQL', 'JavaScript', 'Enrollment System'],
    url: 'https://github.com/hideuu/vairus-university',
    linkLabel: 'View on GitHub',
  },
  {
    category: 'game',
    title: 'Tambayan sa Roblox',
    description: 'A social hangout game on Roblox where friends gather and chill in a recreated local neighborhood. Tambay culture, now with better graphics.',
    image: img('projects/robloxGame.webp'),
    tags: ['Roblox Studio', 'Game Dev'],
    url: 'https://www.roblox.com/games/6329572310/Tambayan-sa-roblox',
  },
  {
    category: 'design',
    title: 'Roblox Merch',
    description: 'A custom merchandise store on Roblox offering clothing and accessories for the community. Drip, but make it digital.',
    image: img('projects/robloxCatalog.webp'),
    tags: ['Roblox', 'Design', 'Store'],
    url: 'https://www.roblox.com/catalog?taxonomy=tZsUsd2BqGViQrJ9Vs3Wah&CreatorName=ROBLOXIAN+HUSTLERS&CreatorType=Group&salesTypeFilter=1',
  },
  {
    category: 'web',
    title: 'NetSkills',
    description: 'A tutorial website for learning networking skills, so "have you tried turning it off and on again?" stops being your only move.',
    image: img('projects/netskill.webp'),
    tags: ['Web', 'Education', 'Networking'],
    url: 'https://github.com/jairuscarl/netskill',
    linkLabel: 'View on GitHub',
  },
  {
    category: 'web',
    title: 'Kabakal Fitness Equipment',
    description:
      'A complete online store and shop system for a gym equipment business. Customers shop boxing gear, machines and bundles; the admin dashboard runs everything from POS and inventory to orders, payments, sales reports and item performance. Adding to cart is easier than leg day, guaranteed.',
    image: img('projects/kabakal-1.webp'),
    gallery: [1, 2, 3, 4].map((n) => img(`projects/kabakal-${n}.webp`)),
    tags: ['PHP', 'MySQL', 'E-commerce', 'POS', 'Inventory', 'Admin Dashboard'],
    url: 'https://github.com/jairuscarl/kabakal',
    linkLabel: 'View on GitHub',
  },
]

// Competitive games I play. `icon` is a logo from react-icons; `logo` is an official logo image in
// public/images/games (from Wikipedia). `mono` marks a black logo that gets flipped to white in dark mode.
export const games = [
  { name: 'Chess.com', genre: 'Strategy', icon: SiChessdotcom, color: '#81b64c' },
  { name: 'Valorant', genre: 'Tactical FPS', icon: SiValorant, color: '#fa4454' },
  { name: 'Mobile Legends', genre: 'MOBA', logo: img('games/mlbb.webp') },
  { name: 'Roblox', genre: 'Everything', icon: SiRoblox, color: 'currentColor' },
  { name: 'Tekken 6 · 7 · 8', genre: 'Fighting', logo: img('games/tekken.webp'), mono: true },
  { name: 'Street Fighter', genre: 'Fighting', logo: img('games/sf.webp') },
  { name: 'The King of Fighters', genre: 'Fighting', logo: img('games/kof.webp') },
  { name: 'Clash of Clans', genre: 'Strategy', logo: img('games/coc.webp') },
]

// Filter tabs on the Certificates page; `category` on each certificate must match an id here.
export const certificateFilters = [
  { id: 'all', label: 'All' },
  { id: 'it', label: 'IT Related' },
  { id: 'non-it', label: 'Non-IT' },
]

export const certificates = [
  { category: 'it', title: 'TESDA NC II', issuer: 'TESDA', description: 'National Certificate in Information and Communications Technology.', image: img('certificates/NC2.webp') },
  { category: 'it', title: 'Work Immersion: Web Development', issuer: 'Evotech', description: 'Completion of senior high school work immersion in web development.', image: img('certificates/Evotech-cert.webp') },
  { category: 'it', title: 'Intro to Data Analysis with Python', issuer: 'CodeSignal', description: 'Data algorithms, cleaning, analysis and visualization in Python.', image: img('certificates/pythoncert.webp') },
  { category: 'it', title: 'Intro to SQL', issuer: 'CodeSignal', description: 'Data querying and retrieval with SQL.', image: img('certificates/codesignal-cert.webp') },
  { category: 'it', title: 'SQL Basics', issuer: 'Simplilearn', description: 'SQL fundamentals and database querying.', image: img('certificates/simplilearn-cert.webp') },
  { category: 'non-it', title: 'NROTC', issuer: 'PLV NROTC Unit', description: "Naval Reserve Officers' Training Corps certification.", image: img('certificates/NROTC-cert.webp') },
  { category: 'non-it', title: 'Citizens Advancement Training', issuer: 'CAT', description: 'Leadership and citizenship training certification.', image: img('certificates/CAT-cert.webp') },
]

export const gallery = [
  { image: img('profile/leader.webp'), caption: 'Leading the formation at PLV NROTC' },
  { image: img('profile/moccgrad.webp'), caption: 'Marine Officer Candidate Course closing ceremony' },
  { image: img('profile/pinningceremony.webp'), caption: 'Pinning ceremony' },
  { image: img('profile/royalguardrotc.webp'), caption: 'Royal Guard, ROTC' },
  { image: img('profile/3batchrotc.webp'), caption: 'ROTC batchmates' },
  { image: img('profile/moccpic.webp'), caption: 'Marine Officer Candidate Course' },
  { image: img('profile/ghiliesuit.webp'), caption: 'Field training' },
  { image: img('profile/cat.webp'), caption: 'CAT officer back in senior high' },
  { image: img('profile/certified.webp'), caption: 'NC II certified' },
  { image: img('profile/groupcertified.webp'), caption: 'NC II batch' },
  { image: img('profile/workoutpic.webp'), caption: 'Training at the gym' },
]

export const highlights = [
  { value: 'NC II', label: 'TESDA certified' },
  { value: certificates.length, label: 'Certificates' },
  { value: projects.length, label: 'Projects' },
]

// `color` paints the app-style icon tile on the Contact page (any CSS background works).
export const socials = [
  { label: 'GitHub', icon: FaGithub, url: 'https://github.com/jairuscarl', color: '#24292f' },
  { label: 'LinkedIn', icon: FaLinkedinIn, url: 'https://linkedin.com/in/jairuscarl', color: '#0a66c2' },
  { label: 'YouTube', icon: FaYoutube, url: 'https://youtube.com/@zuqwise', color: '#ff0033' },
  { label: 'Discord', icon: FaDiscord, url: 'https://discord.com/channels/@me/701970997892350033', color: '#5865f2' },
  { label: 'Facebook', icon: FaFacebookF, url: 'https://www.facebook.com/jrscarl', color: '#0866ff' },
  { label: 'TikTok', icon: FaTiktok, url: 'https://www.tiktok.com/@lracsuriaj', color: 'linear-gradient(135deg, #25f4ee 0%, #010101 38%, #010101 62%, #fe2c55 100%)' },
  { label: 'Instagram', icon: FaInstagram, url: 'https://www.instagram.com/jrscrl/', color: 'linear-gradient(45deg, #feda75, #fa7e1e 25%, #d62976 50%, #962fbf 75%, #4f5bd5)' },
]
