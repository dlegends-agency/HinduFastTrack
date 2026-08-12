import { Link } from 'react-router-dom'
import ScrollReveal, { ScrollRevealGroup, ScrollRevealText } from './ScrollReveal'
import BlogCard from './BlogCard'
import { blogPosts } from '../data/blogPosts'
import './Blog.css'

const featuredPosts = blogPosts.slice(0, 3)

export default function Blog() {
  return (
    <section id="blog" className="blog section-dark">
      <div className="container">
        <ScrollReveal className="blog-header">
          <span className="section-label">Learn &amp; Practice</span>
        </ScrollReveal>
        <ScrollRevealText
          text="Latest from Our Blog"
          className="section-title section-title--light blog-header-title"
        />
        <ScrollReveal className="blog-header-sub" delay={120}>
          <p className="section-subtitle section-subtitle--light">
            Guides on Ekadashi, fast types, sankalp, parana, and the lunar calendar — written for clear daily practice.
          </p>
        </ScrollReveal>

        <ScrollRevealGroup className="blog-grid" stagger={120}>
          {featuredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </ScrollRevealGroup>

        <ScrollReveal className="blog-view-all" delay={200}>
          <Link to="/blog" className="blog-view-all-link">
            View All Blogs
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}
