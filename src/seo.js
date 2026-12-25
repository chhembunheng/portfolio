import { caseStudyProjects, profile } from './data/portfolio.js'

export const siteUrl = 'https://chhembunheng.vercel.app'
export const shareImage = '/chhem-bunheng-developer-portfolio.png'

export const pages = {
  home: {
    path: '/',
    title: `${profile.name} | Backend Developer in Cambodia`,
    description: 'Chhem Bunheng is a backend software developer and team lead in Phnom Penh, Cambodia, building university systems, Laravel and Spring Boot APIs, and payment integrations.'
  },
  work: {
    path: '/work',
    title: 'Backend Development Projects',
    label: 'Work',
    description: 'Explore Chhem Bunheng’s selected projects, including university management systems, a Spring Boot banking API, and PHP server tools.'
  },
  experience: {
    path: '/experience',
    title: 'Software Development Experience',
    description: 'See Chhem Bunheng’s experience leading development teams and building university platforms, tuition payment systems, and digital academic credentials.'
  },
  skills: {
    path: '/skills',
    title: 'Technical Skills',
    description: 'Explore Chhem Bunheng’s technical skills in Laravel, Spring Boot, Node.js, REST APIs, databases, payment integrations, and technical leadership.'
  },
  resume: {
    path: '/resume',
    title: 'Software Developer Résumé',
    description: 'Read Chhem Bunheng’s résumé, including his backend and team leadership experience, selected projects, technical skills, and education.'
  },
  contact: {
    path: '/contact',
    title: 'Contact',
    description: 'Contact Chhem Bunheng, a backend developer and team lead in Phnom Penh, Cambodia, about projects and collaboration.'
  },
  ...Object.fromEntries(caseStudyProjects.map(project => [
    project.caseStudy.slug,
    {
      path: `/work/${project.caseStudy.slug}`,
      title: project.caseStudy.seoTitle,
      description: project.caseStudy.seoDescription,
      label: project.title,
      parent: 'work'
    }
  ]))
}

export function pageMetadata(name) {
  const { path, title, description } = pages[name] ?? pages.home
  const fullTitle = path === '/' ? title : `${title} | ${profile.name}`
  const url = siteUrl + path
  const image = siteUrl + shareImage
  const imageAlt = 'Chhem Bunheng, backend developer and team lead in Phnom Penh, Cambodia.'

  return {
    title: fullTitle,
    url,
    meta: {
      description,
      robots: 'index, follow, max-image-preview:large',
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
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': siteUrl + '/#website',
      name: profile.name,
      alternateName: profile.givenName,
      url: siteUrl + '/',
      inLanguage: 'en',
      publisher: { '@id': siteUrl + '/#person' }
    },
    {
      '@type': 'ProfilePage',
      '@id': siteUrl + '/#profile',
      name: pages.home.title,
      description: pages.home.description,
      url: siteUrl + '/',
      isPartOf: { '@id': siteUrl + '/#website' },
      mainEntity: {
        '@type': 'Person',
        '@id': siteUrl + '/#person',
        name: profile.name,
        givenName: profile.givenName,
        familyName: profile.familyName,
        alternateName: profile.givenName,
        jobTitle: profile.role,
        description: pages.home.description,
        url: siteUrl + '/',
        image: siteUrl + profile.image,
        sameAs: [profile.github, profile.linkedin, profile.telegram],
        worksFor: {
          '@type': 'Organization',
          name: profile.company,
          url: 'https://wintech.com.kh/'
        },
        workLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Phnom Penh',
            addressCountry: 'KH'
          }
        },
        knowsAbout: [
          'Backend development',
          'Software development',
          'REST APIs',
          'Laravel',
          'Spring Boot',
          'Node.js',
          'University management systems',
          'Payment integrations'
        ]
      }
    }
  ]
}

export function pageBreadcrumbs(name) {
  const page = pages[name]
  if (!page?.parent) return []

  return [
    { name: 'home', label: 'Home', path: pages.home.path },
    { name: page.parent, label: pages[page.parent].label, path: pages[page.parent].path },
    { name, label: page.label, path: page.path }
  ]
}

export function pageStructuredData(name) {
  if (name === 'home' || !pages[name]) return profileSchema

  const { title, url, meta } = pageMetadata(name)
  const person = { '@id': siteUrl + '/#person' }
  const webPage = {
    '@type': name === 'work' ? 'CollectionPage' : 'WebPage',
    '@id': url + '#webpage',
    name: title,
    url,
    description: meta.description,
    inLanguage: 'en',
    isPartOf: { '@id': siteUrl + '/#website' },
    about: person
  }
  const graph = [webPage]
  const project = caseStudyProjects.find(item => item.caseStudy.slug === name)

  if (name === 'work') {
    webPage.hasPart = caseStudyProjects.map(item => ({
      '@id': siteUrl + pages[item.caseStudy.slug].path + '#webpage'
    }))
  }

  if (project) {
    webPage.mainEntity = {
      '@type': project.url ? 'SoftwareSourceCode' : 'CreativeWork',
      name: project.title,
      description: project.description,
      url,
      contributor: person,
      ...(project.url && { codeRepository: project.url })
    }

    const breadcrumbId = url + '#breadcrumb'
    webPage.breadcrumb = { '@id': breadcrumbId }
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: pageBreadcrumbs(name).map(({ label, path }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: label,
        item: siteUrl + path
      }))
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}

export function sitemapXml() {
  const urls = Object.values(pages).map(page => `  <url><loc>${siteUrl + page.path}</loc></url>`)
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    ''
  ].join('\n')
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

  let schema = document.getElementById('page-schema')
  if (!schema) {
    schema = document.createElement('script')
    schema.type = 'application/ld+json'
    schema.id = 'page-schema'
    document.head.append(schema)
  }
  schema.textContent = JSON.stringify(pageStructuredData(name))
}
