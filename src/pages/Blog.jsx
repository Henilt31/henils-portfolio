import { useEffect, useMemo } from 'react'
import useReveal from '../components/useReveal.js'
import Footer from '../components/Footer.jsx'
import BlogCard from '../components/BlogCard.jsx'
import { getAllPosts, getAllTags } from '../utils/blog.js'
import './Blog.css'

export default function Blog({ openPost }) {
  useReveal('blog')

  const posts = useMemo(() => getAllPosts(), [])
  const tags = useMemo(() => getAllTags(), [])
  const featured = posts.filter((post) => post.featured)

  useEffect(() => {
    document.title = 'Blog | Henil Thakkar'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        'content',
        'AI automation, content systems, and workflow-driven blog posts from Henil Thakkar.'
      )
    }
  }, [])

  return (
    <div className="blog-page page-enter">
      <div className="blog-hero reveal">
        <div>
          <p className="eyebrow">AI automation content</p>
          <h1>AI Automation & Content Platform</h1>
          <p>Explore featured articles, workflow insights, and automation case studies that show how AI can power systems, content, and real products.</p>
        </div>
      </div>

      <section className="blog-section">
        <div className="blog-section-header reveal">
          <h2>Featured Stories</h2>
          <p>Handpicked AI automation and content posts to showcase the platform.</p>
        </div>
        <div className="blog-grid reveal">
          {featured.length ? featured.map((post) => <BlogCard key={post.slug} post={post} onOpen={openPost} />) : <p>No featured posts yet.</p>}
        </div>
      </section>

      <section className="blog-section">
        <div className="blog-section-header reveal">
          <h2>Latest Posts</h2>
          <p>Browse the latest content updates and automation write-ups.</p>
        </div>
        <div className="blog-tags reveal">
          {tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
        </div>
        <div className="blog-grid reveal">
          {posts.map((post) => <BlogCard key={post.slug} post={post} onOpen={openPost} />)}
        </div>
      </section>

      <Footer />
    </div>
  )
}
