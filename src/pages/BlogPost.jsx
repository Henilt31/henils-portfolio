import { useEffect } from 'react'
import useReveal from '../components/useReveal.js'
import Footer from '../components/Footer.jsx'
import { getPostBySlug, getRelatedPosts } from '../utils/blog.js'
import './Blog.css'

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function simpleMarkdownToHtml(md) {
  if (!md) return ''
  // code blocks
  let html = md.replace(/```([\s\S]*?)```/g, (m, code) => `<pre><code>${escapeHtml(code)}</code></pre>`)
  // headings
  html = html.replace(/^###### (.*$)/gim, '<h6>$1</h6>')
  html = html.replace(/^##### (.*$)/gim, '<h5>$1</h5>')
  html = html.replace(/^#### (.*$)/gim, '<h4>$1</h4>')
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>')
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>')
  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>')
  // bold
  html = html.replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
  // inline code
  html = html.replace(/`([^`]+)`/gim, '<code>$1</code>')
  // unordered lists
  html = html.replace(/(^|\n)\s*-\s+(.*)/gim, (m, p1, item) => `${p1}<li>${item}</li>`)
  // wrap list items
  html = html.replace(/(<li>[\s\S]*?<\/li>)/gim, (all) => `<ul>${all}</ul>`)
  // paragraphs
  html = html.split(/\n\n+/).map(p => {
    if (p.match(/^<h\d|^<pre|^<ul|^<li/)) return p
    return `<p>${p.replace(/\n/g, '<br/>')}</p>`
  }).join('\n')
  return html
}

export default function BlogPost({ slug, setPage, openPost }) {
  useReveal('blog')
  const post = getPostBySlug(slug)

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | Henil Thakkar`
      const meta = document.querySelector('meta[name="description"]')
      if (meta) {
        meta.setAttribute('content', post.description)
      }
    }
  }, [post])

  if (!post) {
    return (
      <div className="blog-page page-enter">
        <div className="blog-hero reveal">
          <div>
            <p className="eyebrow">Blog article missing</p>
            <h1>Post not found</h1>
            <p>The story you are looking for does not exist yet. Return to the blog index and explore the latest posts.</p>
            <button className="btn-primary" onClick={() => setPage('blog')}>Back to Blog</button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const related = getRelatedPosts(slug, post.tags)
  const html = simpleMarkdownToHtml(post.content)

  return (
    <div className="blog-page page-enter">
      <div className="blog-post-hero reveal" style={{ backgroundImage: post.thumbnail ? `url(${post.thumbnail})` : 'none' }}>
        <div className="blog-post-hero-overlay" />
        <div className="blog-post-hero-copy">
          <p className="eyebrow">AI automation journal</p>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
          <div className="blog-post-meta">
            <span>{post.dateLabel}</span>
            <span>{post.readingTime} min read</span>
            {post.categories?.map((category) => <span key={category} className="blog-card-category">{category}</span>)}
            {post.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
          </div>
          <button className="btn-ghost" onClick={() => setPage('blog')}>Back to Blog</button>
        </div>
      </div>

      <div className="blog-post-content page-enter reveal" dangerouslySetInnerHTML={{ __html: html }} />

      {related.length > 0 && (
        <section className="blog-related reveal">
          <h2>Related articles</h2>
          <div className="blog-grid">
            {related.map((item) => (
              <div key={item.slug} className="blog-card card" onClick={() => openPost(item.slug)}>
                <div className="blog-card-body">
                  <p className="blog-card-meta">{item.dateLabel} · {item.readingTime} min read</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  )
}
