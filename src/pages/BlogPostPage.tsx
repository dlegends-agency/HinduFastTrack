import { Link, Navigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { blogPosts, getPostBySlug } from '../data/blogPosts'
import { blogPageMeta, pageMeta } from '../data/pageMeta'
import { blogPostSchema } from '../data/schema'
import './BlogPages.css'

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)
  const meta = slug ? blogPageMeta[slug] : undefined

  if (!post) {
    return (
      <>
        <PageMeta
          title={`Post not found | ${pageMeta.blog.title}`}
          description={pageMeta.blog.description}
          path={pageMeta.blog.path}
          noindex
        />
        <Navigate to="/blog" replace />
      </>
    )
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2)

  return (
    <>
      <PageMeta
        title={meta?.title ?? post.title}
        description={meta?.description ?? post.excerpt}
        path={meta?.path ?? `/blog/${post.slug}`}
        image={post.image}
        jsonLd={blogPostSchema(post, meta)}
      />
      <Header />
      <div className="blog-page">
        <section className="container blog-post-hero">
          <img
            src={post.image}
            alt={post.imageAlt}
            className="blog-post-hero-image"
          />

          <div className="blog-post-header">
            <span className="blog-post-tag">{post.tag}</span>
            <h1>{post.title}</h1>
            <div className="blog-post-meta">
              <span>{post.date}</span>
              <span>{post.readTime}</span>
            </div>
          </div>

          <article className="blog-post-content">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
                {section.list && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <aside className="blog-post-related" aria-label="Continue your vrat practice">
              <h2>Continue Your Vrat Practice</h2>
              <p>
                Put this guide into action before the next tithi begins. Open the{' '}
                <Link to="/vrat-calendar">2027 Ekadashi &amp; Vrat Calendar</Link> to mark
                upcoming fasting dates, estimate your sunrise window with the{' '}
                <Link to="/tools/parana-calculator">Parana Time Calculator</Link>, or check the{' '}
                <Link to="/fasting-guide">Nirjala &amp; Phalahar Fasting Guide</Link> for
                permitted foods and medical safety notes.
              </p>
              <ul>
                {relatedPosts.map((related) => (
                  <li key={related.slug}>
                    <Link to={`/blog/${related.slug}`}>{related.title}</Link>
                  </li>
                ))}
              </ul>
            </aside>
          </article>

          <div className="blog-post-nav">
            <Link to="/blog">← All blog posts</Link>
            <Link to="/">Back to homepage</Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
