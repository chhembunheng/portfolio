import { profile } from './data/portfolio.js'

export const siteUrl = 'https://chhembunheng.vercel.app'
export const shareImage = '/portfolio-share.png'

export const pages = {
  home: {
    path: '/',
    title: `${profile.name} — ${profile.role}`,
    description: 'Chhem Bunheng is a backend developer and team lead in Phnom Penh, Cambodia. Explore his university platforms, REST APIs, and payment integrations.'
  },
  work: {
    path: '/work',
    title: 'Projects',
    description: 'Explore Chhem Bunheng’s selected projects, including university management systems, a Spring Boot banking API, and PHP server tools.'
  },
  experience: {
    path: '/experience',
    title: 'Work Experience',
    description: 'See Chhem Bunheng’s experience leading development teams and building university platforms, tuition payment systems, and digital academic credentials.'
  },
  skills: {
    path: '/skills',
    title: 'Technical Skills',
    description: 'Explore Chhem Bunheng’s technical skills in Laravel, Spring Boot, Node.js, REST APIs, databases, payment integrations, and technical leadership.'
  },
  resume: {
    path: '/resume',
    title: 'Résumé',
    description: 'Read Chhem Bunheng’s résumé, including his backend and team leadership experience, selected projects, technical skills, and education.'
  },
  contact: {
    path: '/contact',
    title: 'Contact',
    description: 'Contact Chhem Bunheng, a backend developer and team lead in Phnom Penh, Cambodia, about projects and collaboration.'
  }
}

export function pageMetadata(name) {
  const { path, title, description } = pages[name] ?? pages.home
  const fullTitle = path === '/' ? title : `${title} | ${profile.name}`
  const url = siteUrl + path
  const image = siteUrl + shareImage
  const imageAlt = 'Chhem Bunheng, Backend Developer & Team Lead in Phnom Penh, with a preview of his portfolio.'

  return {
    title: fullTitle,
    url,
    meta: {
      description,
      'og:type': 'website',
      'og:site_name': profile.name,
      'og:title': fullTitle,
      'og:description': description,
      'og:url': url,
      'og:image': image,
      'og:image:type': 'image/png',
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:alt': imageAlt,
      'og:locale': 'en_US',
      'twitter:card': 'summary_large_image',
      'twitter:title': fullTitle,
      'twitter:description': description,
      'twitter:image': image,
      'twitter:image:alt': imageAlt,
      'twitter:site': '@hengslytherinn',
      'twitter:creator': '@hengslytherinn'
    }
  }
}

export const profileSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: siteUrl + '/',
  mainEntity: {
    '@type': 'Person',
    '@id': siteUrl + '/#person',
    name: profile.name,
    jobTitle: profile.role,
    description: pages.home.description,
    url: siteUrl + '/',
    image: siteUrl + '/profile.png',
    sameAs: [profile.github, profile.linkedin, profile.telegram]
  }
}

export function metaAttribute(key) {
  return key.startsWith('og:') ? 'property' : 'name'
}

export function updatePageMetadata(name) {
  const { title, url, meta } = pageMetadata(name)
  document.title = title

  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.append(canonical)
  }
  canonical.href = url

  for (const [key, content] of Object.entries(meta)) {
    const attr = metaAttribute(key)
    let tag = document.head.querySelector(`meta[${attr}="${key}"]`)
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute(attr, key)
      document.head.append(tag)
    }
    tag.content = content
  }

  const schema = document.getElementById('profile-schema')
  if (name === 'home' && !schema) {
    const tag = document.createElement('script')
    tag.type = 'application/ld+json'
    tag.id = 'profile-schema'
    tag.textContent = JSON.stringify(profileSchema)
    document.head.append(tag)
  } else if (name !== 'home') {
    schema?.remove()
  }
}
