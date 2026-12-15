// Edit this file to update your core identity info across the whole site.
import projects from './projects'

const profile = {
  name: 'Sathira Sugeesvara',
  firstName: 'Sathira',
  lastName: 'Sugeesvara',
  initials: 'SS',
  eyebrow: ['Learn', 'Build', 'Improve'],
  role: 'Computer Science & Mathematics Student | Co-Founder of Kubi Forge',
  subRole: 'Full-Stack Developer (MERN)',
  tagline:
    'Passionate about building modern web applications and helping ideas grow into real products and communities.',
  bioTagline:
    "I build web applications end to end — from data models to interfaces — and I like the parts most people skip: fixing the bug, tightening the layout, shipping the thing.",
  location: 'Matugama, Sri Lanka',
  availability: 'Open to opportunities',
  currentlyBuilding: 'Web experiences with Kubi Forge',
  currentlyLearning: 'Computer Science & Mathematics',
  email: 'sathirasugeesvara@gmail.com',
  resumeUrl: '/sathira_cv.pdf',
  photo: '/images/about-photo.webp',
  heroBanner: '/images/hero-banner.webp',
  heroBannerMobile: '/images/hero-banner-mobile.webp',
  socials: {
    github: 'https://github.com/Sathirasugeesvara',
    linkedin: 'https://www.linkedin.com/in/sathirasugeesvara',
    whatsapp: 'https://wa.me/qr/KVZV5FS5UK4OC1',
    email: 'mailto:sathirasugeesvara@gmail.com',
    facebook: 'https://www.facebook.com/sathirasugeesvara',
    instagram: 'https://www.instagram.com/sathirasugeesvara',
    tiktok: 'https://www.tiktok.com/@sathirasugeesvara',
  },
  stats: [
    { value: `${projects.length}+`, label: 'Projects shipped' },
    { value: 'Ongoing', label: 'Learning' },
    { value: 'Always', label: 'Curious' },
  ],
  aboutPhoto: '/images/about-photo.webp',
  quote: 'A better version of myself, with every build.',
}

export default profile
