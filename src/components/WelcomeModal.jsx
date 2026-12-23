import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Globe, MessageCircle, Zap } from 'lucide-react';
import './WelcomeModal.css';

const STORAGE_KEY = 'fc_welcome_modal_seen';
const DATA_KEY = 'fc_welcome_lead_data';
const WHATSAPP_NUMBER = '919588705078';

const POPULAR_COUNTRIES = [
  'India',
  'United Arab Emirates',
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Pakistan',
  'Bangladesh',
  'Saudi Arabia',
  'Qatar',
  'Kuwait',
  'Oman',
  'Singapore',
  'Malaysia',
  'Indonesia',
  'Philippines',
  'Nigeria',
  'South Africa',
  'Kenya',
  'Turkey',
  'Germany',
  'France',
  'Spain',
  'Italy',
  'Russia',
  'Brazil',
];

function markModalSeen(leadData) {
  try {
    localStorage.setItem(STORAGE_KEY, 'true');
    if (leadData) {
      localStorage.setItem(DATA_KEY, JSON.stringify(leadData));
    }
  } catch {
    // Ignore storage quota/privacy errors
  }
}

function hasSeenModal() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export default function WelcomeModal() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // Never show on /admin or if already dismissed/submitted
    if (location.pathname.startsWith('/admin')) return;
    if (hasSeenModal()) return;

    const timer = setTimeout(() => {
      if (!hasSeenModal()) {
        setIsOpen(true);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  const handleClose = () => {
    markModalSeen();
    setIsOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanCountry = country.trim();

    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
    if (!cleanCountry) {
      setError('Please enter or select your country.');
      return;
    }

    setError('');
    markModalSeen({
      name: cleanName,
      country: cleanCountry,
      submittedAt: new Date().toISOString(),
    });
    setIsOpen(false);

    const message = `Hello, my name is ${cleanName} from ${cleanCountry}. I visited Flash Crypto website and would like more information.`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="welcome-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-modal-heading"
        >
          <motion.div
            className="welcome-modal-card"
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="welcome-modal-close"
              onClick={handleClose}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <div className="welcome-modal-badge">
              <Zap size={12} fill="currentColor" />
              Welcome
            </div>

            <h2 id="welcome-modal-heading" className="welcome-modal-title">
              Connect With Us on WhatsApp
            </h2>
            <p className="welcome-modal-subtitle">
              Enter your name and country to get quick details directly on WhatsApp.
            </p>

            <form className="welcome-modal-form" onSubmit={handleSubmit}>
              <div className="welcome-field">
                <label className="welcome-label" htmlFor="welcome-name-input">
                  <User size={14} /> Your Name
                </label>
                <input
                  id="welcome-name-input"
                  type="text"
                  className="welcome-input"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  autoFocus
                />
              </div>

              <div className="welcome-field">
                <label className="welcome-label" htmlFor="welcome-country-input">
                  <Globe size={14} /> Country
                </label>
                <input
                  id="welcome-country-input"
                  type="text"
                  list="welcome-countries-list"
                  className="welcome-input"
                  placeholder="Select or type your country"
                  value={country}
                  onChange={(e) => {
                    setCountry(e.target.value);
                    if (error) setError('');
                  }}
                />
                <datalist id="welcome-countries-list">
                  {POPULAR_COUNTRIES.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </div>

              {error && <div className="welcome-error">{error}</div>}

              <button type="submit" className="welcome-submit-btn">
                <MessageCircle size={18} />
                Submit &amp; Chat on WhatsApp
              </button>
            </form>

            <p className="welcome-modal-note">
              This popup will only appear once.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
