function SocialPost({ post, platform }) {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', options)
  }

  return (
    <div className="social-post">
      {post.image && platform === 'instagram' && (
        <img 
          src={post.image} 
          alt="Social media post" 
          className="post-image"
          onError={(e) => {
            e.target.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22400%22%3E%3Crect fill=%22%23003366%22 width=%22400%22 height=%22400%22/%3E%3Ctext fill=%22%23d4af37%22 font-size=%2220%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22%3ELASD%3C/text%3E%3C/svg%3E'
          }}
        />
      )}
      <p className="post-text">{post.text}</p>
      <span className="post-date">{formatDate(post.date)}</span>
    </div>
  )
}

export default SocialPost
