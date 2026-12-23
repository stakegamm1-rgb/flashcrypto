import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  BookOpen,
  Clock,
  Search,
  ArrowRight,
  ArrowLeft,
  Calendar,
  AlertTriangle,
  Menu,
  X,
} from 'lucide-react';
import ParticleBackground from './ParticleBackground';
import SEOHead from './SEOHead';
import {
  BLOG_CATEGORIES,
  blogPosts,
  getPostBySlug,
  getRelatedPosts,
} from '../data/blogs';
import './BlogHub.css';

const SITE_URL = 'https://flashcrypto-zeta.vercel.app';

function BlogSchema({ post }) {
  useEffect(() => {
    const scriptId = 'blog-posting-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    if (!post) return undefined;

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.metaDescription,
      datePublished: post.publishedDate,
      dateModified: post.publishedDate,
      keywords: post.keywords.join(', '),
      author: {
        '@type': 'Organization',
        name: 'Flash USDT TRC20',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Flash USDT TRC20',
        url: `${SITE_URL}/`,
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/guides/${post.slug}`,
      },
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = scriptId;
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const tag = document.getElementById(scriptId);
      if (tag) tag.remove();
    };
  }, [post]);

  return null;
}

export default function BlogHub() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentPost = slug ? getPostBySlug(slug) : null;
  const relatedPosts = slug ? getRelatedPosts(slug, 3) : [];

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.keywords.some((k) => k.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="blog-page-wrapper">
      {currentPost ? (
        <>
          <SEOHead
            title={currentPost.metaTitle}
            description={currentPost.metaDescription}
            path={`/guides/${currentPost.slug}`}
          />
          <BlogSchema post={currentPost} />
        </>
      ) : (
        <SEOHead
          title="Flash USDT TRC20 Guides & Blog | TRON Blockchain Education"
          description="Read practical, ethical guides on USDT TRC20, TronScan transaction verification, official Tether contract addresses, TRC20 vs ERC20 vs BEP20, and scam prevention."
          path="/guides"
        />
      )}

      <div className="aurora-bg">
        <div className="aurora-glow aurora-glow-1"></div>
        <div className="aurora-glow aurora-glow-2"></div>
        <div className="aurora-glow aurora-glow-3"></div>
      </div>
      <div className="animated-grid"></div>
      <ParticleBackground />

      {/* Navigation Header */}
      <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container">
          <a
            href="/"
            className="logo-link"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
          >
            <Zap className="neon-text-cyan" size={24} fill="currentColor" />
            <span className="logo-text">FLASH CRYPTO</span>
          </a>

          <div className="nav-links">
            <a
              href="/"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                navigate('/', { state: { page: 'home' } });
              }}
            >
              Services
            </a>
            <a
              href="/guides"
              className="nav-link"
              style={{ color: 'var(--neon-cyan)', fontWeight: 600 }}
              onClick={(e) => {
                e.preventDefault();
                navigate('/guides');
              }}
            >
              Guides
            </a>
            <a
              href="/createflash"
              className="nav-link"
              style={{
                color: 'var(--neon-green)',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
              onClick={(e) => {
                e.preventDefault();
                navigate('/createflash');
              }}
            >
              <Zap size={14} className="neon-text-green" fill="currentColor" />
              Create Flash
            </a>
            <a
              href="/reviews"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                navigate('/reviews');
              }}
            >
              Reviews
            </a>
            <a
              href="https://whatsapp.com/channel/0029Vakbup91Hspodzr8Gj0u"
              target="_blank"
              rel="noreferrer"
              className="btn-glow btn-cyan"
              style={{
                padding: '0.5rem 1.25rem',
                fontSize: '0.85rem',
                textDecoration: 'none',
              }}
            >
              Community
            </a>
          </div>

          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
            }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <style>{`
          @media (max-width: 968px) {
            .mobile-toggle { display: block !important; }
          }
        `}</style>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{
                position: 'fixed',
                top: '80px',
                left: 0,
                right: 0,
                background: 'rgba(6, 8, 20, 0.98)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid var(--border-glass)',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                zIndex: 99,
              }}
            >
              <a
                href="/"
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/', { state: { page: 'home' } });
                  setMobileMenuOpen(false);
                }}
              >
                Services
              </a>
              <a
                href="/guides"
                className="nav-link"
                style={{ color: 'var(--neon-cyan)', fontWeight: 700 }}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/guides');
                  setMobileMenuOpen(false);
                }}
              >
                Guides
              </a>
              <a
                href="/createflash"
                className="nav-link"
                style={{ color: 'var(--neon-green)', fontWeight: 600 }}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/createflash');
                  setMobileMenuOpen(false);
                }}
              >
                ⚡ Create Flash
              </a>
              <a
                href="/reviews"
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/reviews');
                  setMobileMenuOpen(false);
                }}
              >
                Reviews
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="blog-container">
        {slug && currentPost ? (
          /* Single Article View */
          <article className="blog-article-container">
            <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/guides">Guides</Link>
              <span>/</span>
              <span>{currentPost.category}</span>
            </nav>

            <div className="blog-article-card">
              <span className="blog-card-category">{currentPost.category}</span>
              <h1 className="blog-article-title">{currentPost.title}</h1>

              <div className="blog-article-meta">
                <span className="blog-card-readtime">
                  <Calendar size={15} /> {currentPost.publishedDate}
                </span>
                <span className="blog-card-readtime">
                  <Clock size={15} /> {currentPost.readTime}
                </span>
                <span>By Flash USDT TRC20 Editorial</span>
              </div>

              {currentPost.sections.map((section, idx) => (
                <section key={idx} className="blog-article-section">
                  <h2>{section.heading}</h2>
                  {section.paragraphs?.map((text, pIdx) => (
                    <p key={pIdx}>{text}</p>
                  ))}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((item, bIdx) => (
                        <li key={bIdx}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="blog-disclaimer-box">
                <AlertTriangle size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Educational Notice:</strong> This guide is strictly for
                  blockchain education and safety. Simulated or unconfirmed
                  transactions are never real, spendable, or transferable Tether
                  (USDT). Always verify real transfers directly on official block
                  explorers.
                </div>
              </div>

              <div className="blog-cta-box">
                <div>
                  <h3>Want to practice the workflow safely?</h3>
                  <p>
                    Try our interactive, demo-only TRC20 / ERC20 / BEP20 address
                    and transaction flow simulator.
                  </p>
                </div>
                <Link
                  to="/createflash"
                  className="btn-glow btn-cyan"
                  style={{
                    padding: '0.75rem 1.4rem',
                    fontSize: '0.9rem',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                >
                  Open Demo Simulator <ArrowRight size={16} />
                </Link>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <Link
                  to="/guides"
                  className="blog-card-link"
                  style={{ textDecoration: 'none' }}
                >
                  <ArrowLeft size={16} /> Back to All Guides
                </Link>
              </div>
            </div>

            {relatedPosts.length > 0 && (
              <section className="blog-related-section">
                <h2>Related Guides</h2>
                <div className="blog-grid">
                  {relatedPosts.map((post) => (
                    <Link
                      key={post.slug}
                      to={`/guides/${post.slug}`}
                      className="blog-card"
                    >
                      <div>
                        <div className="blog-card-meta">
                          <span className="blog-card-category">
                            {post.category}
                          </span>
                          <span className="blog-card-readtime">
                            <Clock size={13} /> {post.readTime}
                          </span>
                        </div>
                        <h3 className="blog-card-title">{post.title}</h3>
                        <p className="blog-card-excerpt">{post.excerpt}</p>
                      </div>
                      <span className="blog-card-link">
                        Read Guide <ArrowRight size={15} />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>
        ) : (
          /* Blog Listing View */
          <>
            <header className="blog-hero">
              <div className="blog-hero-badge">
                <BookOpen size={14} /> Knowledge Hub
              </div>
              <h1 className="blog-hero-title">
                Flash USDT TRC20{' '}
                <span className="neon-text-cyan">Guides &amp; Blog</span>
              </h1>
              <p className="blog-hero-subtitle">
                Practical, easy-to-follow guides on USDT TRC20, TRON blockchain
                verification, official Tether smart contracts, network fee
                optimization, and scam prevention.
              </p>
            </header>

            <div className="blog-controls">
              <div className="blog-search-wrap">
                <Search size={18} className="blog-search-icon" />
                <input
                  type="text"
                  className="blog-search-input"
                  placeholder="Search guides (e.g., TronScan, TRC20, fees, contract)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="blog-category-row">
                {BLOG_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`blog-category-pill ${
                      selectedCategory === category ? 'active' : ''
                    }`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {filteredPosts.length === 0 ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '3rem 1rem',
                  color: 'var(--text-muted)',
                }}
              >
                No guides matched your search. Try another keyword or select
                &quot;All&quot;.
              </div>
            ) : (
              <div className="blog-grid">
                {filteredPosts.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/guides/${post.slug}`}
                    className="blog-card"
                  >
                    <div>
                      <div className="blog-card-meta">
                        <span className="blog-card-category">
                          {post.category}
                        </span>
                        <span className="blog-card-readtime">
                          <Clock size={13} /> {post.readTime}
                        </span>
                      </div>
                      <h2 className="blog-card-title">{post.title}</h2>
                      <p className="blog-card-excerpt">{post.excerpt}</p>
                    </div>
                    <span className="blog-card-link">
                      Read Guide <ArrowRight size={15} />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="footer" style={{ marginTop: '4rem' }}>
        <div className="container">
          <div className="footer-grid-layout">
            <div className="footer-left-info">
              <div
                className="footer-logo"
                onClick={() => navigate('/')}
                style={{ cursor: 'pointer' }}
              >
                <Zap
                  className="neon-text-cyan"
                  size={22}
                  fill="currentColor"
                  style={{
                    marginRight: '0.5rem',
                    display: 'inline-block',
                    verticalAlign: 'middle',
                  }}
                />
                <span
                  className="logo-text"
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    letterSpacing: '0.05em',
                    verticalAlign: 'middle',
                  }}
                >
                  FLASH CRYPTO
                </span>
              </div>
              <p className="footer-left-desc">
                Educational resources on USDT TRC20, TRON blockchain
                verification, and clearly labeled demo simulations.
              </p>
            </div>

            <div>
              <h4 className="footer-col-title">Navigation</h4>
              <div className="footer-col-links">
                <Link to="/" className="footer-col-link-item">
                  Home
                </Link>
                <Link to="/guides" className="footer-col-link-item">
                  Guides &amp; Blog
                </Link>
                <Link
                  to="/createflash"
                  className="footer-col-link-item"
                  style={{ color: 'var(--neon-green)' }}
                >
                  Create Flash (Demo)
                </Link>
                <Link to="/reviews" className="footer-col-link-item">
                  Reviews
                </Link>
              </div>
            </div>

            <div>
              <h4 className="footer-col-title">Community</h4>
              <div className="footer-col-links">
                <button
                  onClick={() => navigate('/chat')}
                  className="footer-col-link-item"
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontFamily: 'inherit',
                  }}
                >
                  Chat Now
                </button>
                <a
                  href="https://whatsapp.com/channel/0029Vakbup91Hspodzr8Gj0u"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-col-link-item"
                >
                  WhatsApp Channel
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <div>
              © {new Date().getFullYear()} Flash USDT TRC20. Educational
              Content &amp; Demo Simulations Only.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
