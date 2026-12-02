// Makes the portfolio readable by AI agents and crawlers that do not run JavaScript.
// At build time it loads the same data the pages use and writes:
//   - llms.txt and llms-full.txt (https://llmstxt.org) next to index.html
//   - JSON-LD (schema.org Person + the projects) and a <noscript> summary inside index.html
// Everything is generated from src/data, so it never drifts from the site.
import { createServer } from 'vite'

const DATA_MODULES = ['/src/data/profile.js', '/src/data/projects.js', '/src/data/skills.js']

// Strip the small HTML used in project descriptions into plain text / Markdown
function toText(html = '') {
  return html
    .replace(/<li>\s*-\s*/g, '- ')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<\/(p|li|ul)>/g, '\n')
    .replace(/<strong>(.*?)<\/strong>/g, '**$1**')
    .replace(/<code>(.*?)<\/code>/g, '`$1`')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/[ \t]+/g, ' ')
    .split('\n').map(line => line.trim()).filter(Boolean).join('\n')
}

const escapeHtml = (s = '') => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

async function loadData(root) {
  // A throwaway Vite server resolves the data modules (including their image imports)
  const server = await createServer({
    root,
    configFile: false,
    logLevel: 'silent',
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null },
  })
  try {
    const [{ profile }, { projects, FEATURED }, { skillGroups }] = await Promise.all(DATA_MODULES.map(m => server.ssrLoadModule(m)))
    const projectUrl = p => `${profile.site}#/projects/${p.slug}`
    const ordered = [
      ...FEATURED.map(slug => projects.find(p => p.slug === slug)).filter(Boolean),
      ...projects.filter(p => !FEATURED.includes(p.slug)),
    ]
    return { profile, projects: ordered, FEATURED, skillGroups, projectUrl }
  } finally {
    await server.close()
  }
}

function projectLines(p, { projectUrl }) {
  const links = [`[Details](${projectUrl(p)})`]
  if (p.demoLink) links.push(`[Live demo](${p.demoLink})`)
  if (p.externalLink) links.push(`[Source code](${p.externalLink})`)
  return `- **${p.title}** (${p.subtitle}): ${p.summary} Stack: ${p.tags.join(', ')}. ${links.join(' · ')}`
}

function llmsTxt(d) {
  const { profile, projects, FEATURED, skillGroups } = d
  const featured = projects.filter(p => FEATURED.includes(p.slug))
  const others = projects.filter(p => !FEATURED.includes(p.slug))
  return `# ${profile.name}

> ${profile.role}. ${profile.tagline}

Portfolio of ${profile.name}, based in ${profile.location}. ${profile.education}. Open to: ${profile.openTo}.

## Contact

- [Email](mailto:${profile.email})
- [GitHub](${profile.github})
- [LinkedIn](${profile.linkedin})
- [CV (PDF)](${profile.site}${profile.cv})

## Featured projects

${featured.map(p => projectLines(p, d)).join('\n')}

## More projects

${others.map(p => projectLines(p, d)).join('\n')}

## Skills

${skillGroups.map(g => `- ${g.title}: ${g.skills.map(s => s.name).join(', ')}`).join('\n')}

## Optional

- [Full project write-ups](${profile.site}llms-full.txt): every project's description, technical highlights and stack
`
}

function llmsFullTxt(d) {
  const { profile, projects, projectUrl } = d
  const sections = projects.map(p => {
    const parts = [`## ${p.title}`, `${p.subtitle}. ${p.summary}`, `URL: ${projectUrl(p)}`]
    if (p.demoLink) parts.push(`Live demo: ${p.demoLink}`)
    if (p.externalLink) parts.push(`Source code: ${p.externalLink}`)
    parts.push(`### Overview\n\n${toText(p.description)}`)
    if (p.decisions?.length) {
      parts.push(`### ${p.decisionsTitle || 'Technical decisions'}\n\n${p.decisions.map(x => `- **${x.title}:** ${x.text}`).join('\n')}`)
    }
    parts.push(`### Stack\n\n${p.technologies.map(t => t.name).join(', ')}`)
    return parts.join('\n\n')
  })
  return `# ${profile.name}: projects in full

> ${profile.role}. Contact: ${profile.email} · ${profile.github} · ${profile.linkedin}

${sections.join('\n\n')}
`
}

function jsonLd(d) {
  const { profile, projects, skillGroups, projectUrl } = d
  const person = {
    '@type': 'Person',
    '@id': `${profile.site}#person`,
    name: profile.name,
    jobTitle: profile.role,
    description: profile.tagline,
    url: profile.site,
    email: `mailto:${profile.email}`,
    sameAs: [profile.github, profile.linkedin],
    address: { '@type': 'PostalAddress', addressCountry: 'PT' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'ESMAD, Polytechnic Institute of Porto' },
    knowsAbout: skillGroups.flatMap(g => g.skills.map(s => s.name)),
  }
  const works = projects.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': p.externalLink ? 'SoftwareSourceCode' : 'CreativeWork',
      name: p.title,
      description: p.summary,
      url: projectUrl(p),
      ...(p.externalLink && { codeRepository: p.externalLink }),
      keywords: p.tags.join(', '),
      author: { '@id': `${profile.site}#person` },
    },
  }))
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      { '@type': 'WebSite', name: `${profile.name} · Portfolio`, url: profile.site, author: { '@id': `${profile.site}#person` } },
      { '@type': 'ItemList', name: 'Projects', itemListElement: works },
    ],
  }
}

function noscript(d) {
  const { profile, projects, projectUrl } = d
  return `<noscript>
      <main>
        <h1>${escapeHtml(profile.name)}</h1>
        <p>${escapeHtml(profile.role)}. ${escapeHtml(profile.tagline)}</p>
        <h2>Projects</h2>
        <ul>
${projects.map(p => `          <li><a href="${projectUrl(p)}">${escapeHtml(p.title)}</a>: ${escapeHtml(p.summary)}</li>`).join('\n')}
        </ul>
        <p>Contact: <a href="mailto:${profile.email}">${profile.email}</a> · <a href="${profile.github}">GitHub</a> · <a href="${profile.linkedin}">LinkedIn</a></p>
        <p>A plain-text version for AI agents is at <a href="llms.txt">llms.txt</a>.</p>
      </main>
    </noscript>`
}

export function agentReady() {
  let root
  let data
  const getData = async () => (data ??= await loadData(root))

  return {
    name: 'agent-ready',
    apply: 'build',
    configResolved(config) { root = config.root },
    async transformIndexHtml(html) {
      const d = await getData()
      const ld = JSON.stringify(jsonLd(d), null, 2).replace(/</g, '\\u003c')
      return html
        .replace('</head>', `    <script type="application/ld+json">\n${ld}\n    </script>\n  </head>`)
        .replace('<div id="app"></div>', `<div id="app"></div>\n    ${noscript(d)}`)
    },
    async generateBundle() {
      const d = await getData()
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt(d) })
      this.emitFile({ type: 'asset', fileName: 'llms-full.txt', source: llmsFullTxt(d) })
    },
  }
}
