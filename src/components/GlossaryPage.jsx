import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, BookOpen, Search, ArrowRight } from 'lucide-react';
import ParticleBackground from './ParticleBackground';
import SEOHead from './SEOHead';
import { glossaryTerms } from '../data/glossary';
import './BlogHub.css';

const SITE_URL = 'https://flashcrypto-zeta.vercel.app';

export default function GlossaryPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const scriptId = 'glossary-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'DefinedTermSet',
      name: 'Flash USDT TRC20 & TRON Blockchain Glossary',
      url: `${SITE_URL}/glossary`,
      hasDefinedTerm: glossaryTerms.map((item) => ({
        '@type': 'DefinedTerm',
        name: item.term,
        description: item.definition,
      })),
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
  }, []);

  const filteredTerms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return glossaryTerms;
    return glossaryTerms.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.short.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className="blog-page-wrapper">
      <SEOHead
        title="USDT TRC20 & TRON Blockchain Glossary | Flash USDT TRC20"
        description="Clear, beginner-friendly A–Z definitions for USDT, TRC20, ERC20, BEP20, TronScan, TxID, Energy, Bandwidth, Address Poisoning, and Demo Simulations."
        path="/glossary"
      />

      <div className="aurora-bg">
        <div className="aurora-glow aurora-glow-1"></div>
        <div className="aurora-glow aurora-glow-2"></div>
        <div className="aurora-glow aurora-glow-3"></div>
      </div>
      <div className="animated-grid"></div>
      <ParticleBackground />

      <nav className="navbar navbar-scrolled">
        <div className="navbar-container">
          <Link to="/" className="logo-link">
            <Zap className="neon-text-cyan" size={24} fill="currentColor" />
            <span className="logo-text">FLASH CRYPTO</span>
          </Link>

          <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/guides" className="nav-link">Guides</Link>
            <Link to="/glossary" className="nav-link" style={{ color: 'var(--neon-cyan)', fontWeight: 600 }}>Glossary</Link>
            <Link to="/createflash" className="nav-link" style={{ color: 'var(--neon-green)', fontWeight: 600 }}>
              Create Flash
            </Link>
            <Link to="/reviews" className="nav-link">Reviews</Link>
          </div>
        </div>
      </nav>

      <main className="blog-container">
        <header className="blog-hero">
          <div className="blog-hero-badge">
            <BookOpen size={14} /> A–Z Crypto Glossary
          </div>
          <h1 className="blog-hero-title">
            USDT TRC20 &amp; <span className="neon-text-cyan">TRON Glossary</span>
          </h1>
          <p className="blog-hero-subtitle">
            Plain-English definitions for essential Tether, TRON, TRC20, ERC20, BEP20, and blockchain verification terms.
          </p>
        </header>

        <div className="blog-controls">
          <div className="blog-search-wrap">
            <Search size={18} className="blog-search-icon" />
            <input
              type="text"
              className="blog-search-input"
              placeholder="Search terms (e.g., Energy, TxID, Base58, ERC20)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="blog-grid">
          {filteredTerms.map((item) => (
            <div key={item.term} className="blog-card">
              <div>
                <h2 className="blog-card-title" style={{ color: 'var(--neon-cyan)' }}>
                  {item.term}
                </h2>
                <p style={{ fontSize: '0.88rem', color: '#fff', fontWeight: 600, marginBottom: '0.55rem' }}>
                  {item.short}
                </p>
                <p className="blog-card-excerpt">{item.definition}</p>
              </div>
              <Link to={`/guides/${item.relatedSlug}`} className="blog-card-link">
                Read Full Guide <ArrowRight size={15} />
              </Link>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button
            type="button"
            className="btn-glow btn-cyan"
            onClick={() => navigate('/guides')}
            style={{ padding: '0.8rem 1.75rem', fontSize: '0.95rem', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
          >
            Browse All 20 Guides
          </button>
        </div>
      </main>
    </div>
  );
}
