const postModules = import.meta.glob('/content/blog/*.md', { query: '?raw', import: 'default', eager: true })

const parseFrontmatter = (source) => {
  if (!source.startsWith('---')) return [{}, source]
  const end = source.indexOf('\n---', 3)
  if (end === -1) return [{}, source]
  const fmRaw = source.slice(3, end + 1).trim()
  const content = source.slice(end + 5).trim()
  const data = {}
  fmRaw.split(/\r?\n/).forEach((line) => {
    const idx = line.indexOf(':')
    if (idx === -1) return
    const key = line.slice(0, idx).trim()
    let val = line.slice(idx + 1).trim()
    if (!val) return
    // remove surrounding quotes
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    // arrays like ["a", "b"] or [a, b]
    if (val.startsWith('[') && val.endsWith(']')) {
      const inner = val.slice(1, -1)
      const items = inner.split(',').map((t) => t.trim().replace(/^\"|\"$/g, '').replace(/^'|'$/g, ''))
      data[key] = items.filter(Boolean)
      return
    }
    // booleans
    if (val === 'true' || val === 'false') {
      data[key] = val === 'true'
      return
    }
    data[key] = val
  })
  return [data, content]
}

const parsePost = (path, source) => {
  const slug = path.split('/').pop().replace('.md', '')
  const [data, content] = parseFrontmatter(source)
  const tags = Array.isArray(data.tags) ? data.tags : typeof data.tags === 'string' ? data.tags.split(',').map((t) => t.trim()) : []
  const date = data.date ? new Date(data.date) : new Date()
  const readingTime = data.readingTime || Math.max(1, Math.round(content.trim().split(/\s+/).length / 200))
  return {
    slug,
    title: data.title || slug.replace(/-/g, ' '),
    description: data.description || '',
    date,
    dateLabel: date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    tags,
    thumbnail: data.thumbnail || null,
    featured: Boolean(data.featured),
    categories: data.categories || [],
    readingTime,
    content,
    seo: {
      title: data.title,
      description: data.description,
      thumbnail: data.thumbnail,
    },
  }
}

const posts = Object.entries(postModules).map(([path, source]) => parsePost(path, source)).sort((a, b) => b.date - a.date)

export function getAllPosts() {
  return posts
}

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug)
}

export function getRelatedPosts(currentSlug, tags = []) {
  return posts
    .filter((post) => post.slug !== currentSlug)
    .map((post) => ({ ...post, score: post.tags.filter((tag) => tags.includes(tag)).length }))
    .sort((a, b) => b.score - a.score || b.date - a.date)
    .slice(0, 3)
}

export function getAllTags() {
  return Array.from(new Set(posts.flatMap((post) => post.tags))).sort()
}

