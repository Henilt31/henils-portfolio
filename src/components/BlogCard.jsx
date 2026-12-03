import '../pages/Blog.css'

export default function BlogCard({ post, onOpen }) {
  return (
    <button type="button" className="blog-card card" onClick={() => onOpen(post.slug)} aria-label={`Read ${post.title}`}>
      {post.thumbnail && <span className="blog-card-image" style={{ backgroundImage: `url(${post.thumbnail})` }} aria-hidden="true"/>}
      <span className="blog-card-body">
        <span className="blog-card-meta"><span>{post.dateLabel}</span><span>{post.readingTime} min read</span></span>
        {post.categories?.[0] && <span className="blog-card-category">{post.categories[0]}</span>}
        <span className="blog-card-title">{post.title}</span>
        <span className="blog-card-description">{post.description}</span>
        <span className="blog-card-tags">{post.tags.slice(0, 3).map(tag => <span className="tag" key={tag}>{tag}</span>)}</span>
      </span>
    </button>
  )
}
