import { useEffect } from 'react';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import Footer from '../../components/footer/Footer';
import SectionTitle from '../../components/sectionTitle/SectionTitle';
import { blogs } from '../../manifest';
import './BlogsLayout.css';
import '../../components/blogs/BlogLayoutContainer.css';

export default function BlogsLayout() {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top on route change
  }, []);

  return (
    <div className="blogs-layout">
      <div className="blogs-container standard-container">
        <SectionTitle>{blogs.sectionTitle}</SectionTitle>
        <p className="blogs-description">{blogs.description}</p>

        <div className="blog-posts-grid">
          {blogs.posts.map((post) => {
            const body = (
              <>
                <div className="blog-post-image">
                  <img src={post.image} alt={post.title} />
                </div>
                <div className="blog-post-content">
                  <div className="blog-post-meta">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="blog-post-title">{post.title}</h3>
                  <p className="blog-post-excerpt">{post.excerpt}</p>
                  <div className="blog-post-tags">
                    {post.tags.map((tag) => (
                      <span className="blog-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            );

            if (post.type === 'external') {
              return (
                <a
                  href={post.url}
                  className="blog-post-card"
                  target="_blank"
                  rel="noopener noreferrer"
                  key={post.url ?? post.title}
                >
                  {body}
                </a>
              );
            }

            return (
              <Link
                to={`/blogs/${post.slug}`}
                className="blog-post-card"
                key={post.slug ?? post.title}
              >
                {body}
              </Link>
            );
          })}
        </div>

        <div className="view-all-projects">
          <Link to="/" className="view-all-btn" aria-label="back to home">
            <HiArrowLeft className="arrow-icon" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/ventures"
            className="view-all-btn"
            aria-label="View Ventures"
          >
            <span>View Ventures</span>
            <HiArrowRight className="arrow-icon" />
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
