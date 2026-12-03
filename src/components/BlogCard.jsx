import '../pages/Blog.css'

export default function BlogCard({ post, onOpen }) {
  return (
    <div className="blog-card card" onClick={() => onOpen(post.slug)}>
      {post.thumbnail && (
        <div className="blog-card-image" style={{ backgroundImage: `url(${post.thumbnail})` }} />
      )}
      <div className="blog-card-body">
        <div className="blog-card-meta">
          <span>{post.dateLabel}</span>
          <span>{post.readingTime} min read</span>
        </div>
        {post.categories?.[0] && <div className="blog-card-category">{post.categories[0]}</div>}
        <h3>{post.title}</h3>
        <p>{post.description}</p>
        <div className="blog-card-tags">
          {post.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
