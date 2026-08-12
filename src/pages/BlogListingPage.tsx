import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import BlogCard from '../components/BlogCard'
import PageMeta from '../components/PageMeta'
import { blogPosts } from '../data/blogPosts'
import { pageMeta } from '../data/pageMeta'
import { blogIndexSchema } from '../data/schema'
import './BlogPages.css'
import '../components/Blog.css'

export default function BlogListingPage() {
  return (
    <>
      <PageMeta
        title={pageMeta.blog.title}
        description={pageMeta.blog.description}
        path={pageMeta.blog.path}
        jsonLd={blogIndexSchema()}
      />
      <Header />
      <div className="blog-page">
        <section className="blog-page-hero">
          <div className="container">
            <span className="section-label">Learn &amp; Practice</span>
            <h1>All Blog Posts</h1>
            <p>
              Clear guides on Ekadashi, fast types, sankalp, parana timing, and the Hindu lunar calendar.
            </p>
          </div>
        </section>

        <section className="container">
          <div className="blog-page-grid">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>

          <div className="blog-post-nav">
            <Link to="/">← Back to homepage</Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
