import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Zap,
  Shield,
  ShieldCheck,
  Clock,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Copy,
  Check,
  Terminal,
  Activity,
  Server,
  Cpu,
  Layers,
  RefreshCw,
  FastForward,
  Lock,
  Menu,
  X,
  Coins,
  Globe
} from 'lucide-react';
import ParticleBackground from './ParticleBackground';
import SEOHead from './SEOHead';
import './CreateFlash.css';

// Network Definitions
const NETWORKS = {
  TRC20: {
    id: 'TRC20',
    name: 'TRC20',
    chain: 'TRON Network (TVM)',
    speed: '3 - 5 sec',
    simGas: '~1.2 TRX ($0.14)',
    contract: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t',
    contractShort: 'TR7NHq...Lj6t',
    decimals: '6 Decimals',
    status: 'ONLINE',
    uptime: '99.98%',
    latency: '12ms',
    sampleAddress: 'TYDzsYUEpvnYmQk4zGP9sWWcTEd36dAtW6'
  },
  ERC20: {
    id: 'ERC20',
    name: 'ERC20',
    chain: 'Ethereum Mainnet (EVM)',
    speed: '12 - 25 sec',
    simGas: '~15 Gwei ($1.85)',
    contract: '0xdac17f958d2ee523a2206206994597c13d831ec7',
    contractShort: '0xdac1...1ec7',
    decimals: '6 Decimals',
    status: 'ONLINE',
    uptime: '99.94%',
    latency: '24ms',
    sampleAddress: '0x71C8360d8C811F188B67f40AcB2A108866160b51'
  },
  BEP20: {
    id: 'BEP20',
    name: 'BEP20',
    chain: 'BNB Smart Chain (BSC)',
    speed: '3 - 6 sec',
    simGas: '~3 Gwei ($0.08)',
    contract: '0x55d398326f99059ff775485246999027b3197955',
    contractShort: '0x55d3...7955',
    decimals: '18 Decimals',
    status: 'ONLINE',
    uptime: '99.99%',
    latency: '15ms',
    sampleAddress: '0x8894E0a0c962CB723c1976a4421c95949bE2D4E3'
  }
};

const PRESET_AMOUNTS = [3000, 5000, 10000, 25000, 50000, 100000];

export default function CreateFlash() {
  const navigate = useNavigate();

  // Navigation scroll state
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Form State
  const [selectedNetwork, setSelectedNetwork] = useState('TRC20');
  const [amount, setAmount] = useState('10000');
  const [walletAddress, setWalletAddress] = useState('');
  const [validationErrors, setValidationErrors] = useState({});
  const [copiedContract, setCopiedContract] = useState(false);
  const [copiedRefId, setCopiedRefId] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);

  // Simulation State
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationProgress, setSimulationProgress] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [simulationLogs, setSimulationLogs] = useState([]);
  const [isGenerated, setIsGenerated] = useState(false);
  const [simulationResult, setSimulationResult] = useState(null);

  // Hash Verification & Release State
  const [txHash, setTxHash] = useState('');
  const [isVerifyingHash, setIsVerifyingHash] = useState(false);
  const [isHashVerified, setIsHashVerified] = useState(false);
  const [hashError, setHashError] = useState('');
  const [isReleasing, setIsReleasing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Telemetry Mock Metrics
  const [liveTps, setLiveTps] = useState(4280);
  const [liveBlockHeight, setLiveBlockHeight] = useState(68942100);

  // Refs
  const terminalLogRef = useRef(null);
  const simulationIntervalRef = useRef(null);
  const terminalSectionRef = useRef(null);
  const releaseGateRef = useRef(null);

  // Handle Navbar Scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update live TPS & Block Height
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveTps(prev => 4200 + Math.floor(Math.random() * 180));
      setLiveBlockHeight(prev => prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Real-time Address & Amount Validation
  useEffect(() => {
    validateInputs(false);
  }, [amount, walletAddress, selectedNetwork]);

  const validateInputs = (showAll = false) => {
    const errors = {};

    // Validate Amount
    const numAmt = parseFloat(amount);
    if (!amount || isNaN(numAmt)) {
      if (showAll || amount.length > 0) {
        errors.amount = 'Please enter a valid numeric amount.';
      }
    } else if (numAmt < 3000) {
      errors.amount = 'Minimum demo simulation amount is $3,000 USDT.';
    }

    // Validate Wallet Address
    const trimmedAddress = walletAddress.trim();
    if (!trimmedAddress) {
      if (showAll) {
        errors.wallet = 'Recipient wallet address is required.';
      }
    } else {
      const net = NETWORKS[selectedNetwork];
      if (net.id === 'TRC20') {
        if (trimmedAddress.startsWith('0x')) {
          errors.wallet = 'Network Mismatch: TRON TRC20 addresses must start with "T" (not "0x").';
        } else if (!trimmedAddress.startsWith('T')) {
          errors.wallet = 'Invalid TRC20 format: TRON addresses must start with capital letter "T".';
        } else if (trimmedAddress.length !== 34) {
          errors.wallet = `Invalid TRC20 length: Must be exactly 34 characters (current: ${trimmedAddress.length}).`;
        }
      } else if (net.id === 'ERC20' || net.id === 'BEP20') {
        if (trimmedAddress.startsWith('T')) {
          errors.wallet = `Network Mismatch: ${net.name} addresses must start with "0x" (EVM standard), not "T".`;
        } else if (!trimmedAddress.startsWith('0x')) {
          errors.wallet = `Invalid ${net.name} format: EVM addresses must start with "0x".`;
        } else if (trimmedAddress.length !== 42) {
          errors.wallet = `Invalid ${net.name} length: Must be exactly 42 characters (current: ${trimmedAddress.length}).`;
        } else if (!/^0x[0-9a-fA-F]{40}$/.test(trimmedAddress)) {
          errors.wallet = `Invalid ${net.name} hex format: Must be valid hexadecimal after "0x".`;
        }
      }
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Partially mask wallet address
  const maskAddress = (addr) => {
    if (!addr || addr.length < 10) return addr;
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
  };

  // Copy helpers
  const handleCopyContract = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedContract(true);
    setTimeout(() => setCopiedContract(false), 2000);
  };

  const handleCopyRefId = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedRefId(true);
    setTimeout(() => setCopiedRefId(false), 2000);
  };

  const handleCopyHash = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  const handlePasteAddress = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setWalletAddress(text.trim());
    } catch {
      const manual = prompt('Paste recipient wallet address:');
      if (manual) setWalletAddress(manual.trim());
    }
  };

  const handlePasteHash = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setTxHash(text.trim());
        setIsHashVerified(false);
        setHashError('');
      }
    } catch {
      const manual = prompt('Paste transaction hash:');
      if (manual) {
        setTxHash(manual.trim());
        setIsHashVerified(false);
        setHashError('');
      }
    }
  };

  // Start Generation (Generate Flash)
  const handleStartSimulation = () => {
    const isValid = validateInputs(true);
    if (!isValid) return;

    // Scroll to terminal smoothly
    setTimeout(() => {
      terminalSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);

    // Random duration between 30 and 50 seconds
    const duration = Math.floor(Math.random() * (50 - 30 + 1)) + 30;
    setTotalDuration(duration);
    setTimeRemaining(duration);
    setSimulationProgress(0);
    setIsSimulating(true);
    setIsGenerated(false);
    setIsHashVerified(false);
    setTxHash('');
    setHashError('');
    setIsCompleted(false);
    setSimulationLogs([]);

    const maskedAddr = maskAddress(walletAddress);
    const net = NETWORKS[selectedNetwork];
    const numAmt = parseFloat(amount).toLocaleString();

    // Scripted diagnostic log milestones (relative progress 0 - 100%)
    const milestones = [
      { pct: 2, type: 'kernel', msg: `[AI-KERNEL] Initializing Neural Flash Simulation Core v4.8 in isolation mode...` },
      { pct: 7, type: 'security', msg: `[SECURITY] Verifying sandbox parameters (Simulation Mode: ACTIVE)...` },
      { pct: 14, type: 'kernel', msg: `[SOCKET] Connecting to mock ${net.name} node cluster [latency: ${net.latency}]...` },
      { pct: 20, type: 'security', msg: `[VALIDATOR] Address checksum validated: ${maskedAddr}...` },
      { pct: 28, type: 'kernel', msg: `[GAS-ORACLE] Estimated simulated gas: ${net.simGas} | Processing: $30.00...` },
      { pct: 38, type: 'consensus', msg: `[ZK-PROVER] Synthesizing mock zero-knowledge state proof...` },
      { pct: 50, type: 'dispatch', msg: `[MEMORY] Allocating ephemeral buffer: ${numAmt} simulated USDT units...` },
      { pct: 62, type: 'dispatch', msg: `[SIM-MEMPOOL] Injecting mock payload into virtual sandbox mempool...` },
      { pct: 74, type: 'consensus', msg: `[CONSENSUS] Awaiting simulated node confirmations [Progress: 6/12]...` },
      { pct: 86, type: 'consensus', msg: `[CONSENSUS] 12/12 simulated validator signatures finalized on mock block #${liveBlockHeight}...` },
      { pct: 94, type: 'security', msg: `[AUDIT] Cryptographic ledger integrity check passed.` },
      { pct: 98, type: 'complete', msg: `[SUCCESS] Flash USDT generated. Awaiting Transaction Hash verification to release funds.` }
    ];

    let startTime = Date.now();
    let loggedIndices = new Set();

    if (simulationIntervalRef.current) clearInterval(simulationIntervalRef.current);

    simulationIntervalRef.current = setInterval(() => {
      const elapsedSeconds = (Date.now() - startTime) / 1000;
      const rawPct = (elapsedSeconds / duration) * 100;
      const currentPct = Math.min(100, Math.floor(rawPct));
      const remaining = Math.max(0, Math.ceil(duration - elapsedSeconds));

      setSimulationProgress(currentPct);
      setTimeRemaining(remaining);

      // Trigger logs based on progress
      milestones.forEach((item, idx) => {
        if (currentPct >= item.pct && !loggedIndices.has(idx)) {
          loggedIndices.add(idx);
          setSimulationLogs(prev => [...prev, item]);
          setTimeout(() => {
            if (terminalLogRef.current) {
              terminalLogRef.current.scrollTop = terminalLogRef.current.scrollHeight;
            }
          }, 50);
        }
      });

      // Generation Complete
      if (elapsedSeconds >= duration) {
        clearInterval(simulationIntervalRef.current);
        finishGeneration(duration, net, numAmt, walletAddress);
      }
    }, 200);
  };

  // Fast forward simulation for user testing convenience
  const handleFastForward = () => {
    if (!isSimulating) return;
    clearInterval(simulationIntervalRef.current);
    const net = NETWORKS[selectedNetwork];
    const numAmt = parseFloat(amount).toLocaleString();
    finishGeneration(totalDuration || 35, net, numAmt, walletAddress);
  };

  const finishGeneration = (duration, net, numAmt, addr) => {
    const refId = `SIM-${net.id}-${Math.floor(1000 + Math.random() * 9000)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    setSimulationProgress(100);
    setTimeRemaining(0);
    setIsSimulating(false);
    setIsGenerated(true); // Flash has been generated!

    const result = {
      network: `${net.name} (${net.chain})`,
      amount: `${numAmt} USDT`,
      recipient: addr,
      maskedRecipient: maskAddress(addr),
      duration: `${duration.toFixed(1)} seconds`,
      refId: refId
    };

    setSimulationResult(result);

    setTimeout(() => {
      releaseGateRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 200);
  };

  // Verify Transaction Hash
  const handleVerifyTransactionHash = () => {
    const trimmed = txHash.trim();
    if (!trimmed) {
      setHashError('Transaction Hash is required before you can release flash.');
      return;
    }
    if (trimmed.length < 20) {
      setHashError('Invalid Hash format. A valid transaction hash is typically 32-66 characters.');
      return;
    }

    setHashError('');
    setIsVerifyingHash(true);

    setTimeout(() => {
      setIsVerifyingHash(false);
      setIsHashVerified(true);
    }, 1500);
  };

  // Release Flash Transmission
  const handleReleaseFlash = () => {
    if (!isHashVerified) return; // Strict lock: click mt hone dena jab tk hash na daale or verify na kre

    setIsReleasing(true);
    setTimeout(() => {
      setIsReleasing(false);
      setIsCompleted(true);
      window.scrollTo({ top: 400, behavior: 'smooth' });
    }, 1500);
  };

  // Reset entire flow
  const handleResetSimulation = () => {
    setIsCompleted(false);
    setIsGenerated(false);
    setIsHashVerified(false);
    setTxHash('');
    setHashError('');
    setSimulationResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeNet = NETWORKS[selectedNetwork];

  return (
    <div className="flash-dashboard-wrapper">
      <SEOHead
        title="Create Flash USDT TRC20 | Demo Transaction Simulator"
        description="Interactive educational Flash USDT TRC20, ERC20, and BEP20 demo simulator. Test address compatibility and transaction flow without real blockchain transfers."
        path="/createflash"
      />
      {/* Background Gradients & Particles */}
      <div className="flash-aurora-bg"></div>
      <div className="flash-grid-overlay"></div>
      <ParticleBackground />

      {/* Navigation Header */}
      <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container">
          <a href="/" className="logo-link" onClick={(e) => { e.preventDefault(); navigate('/'); }}>
            <Zap className="neon-text-cyan" size={24} fill="currentColor" />
            <span className="logo-text">FLASH CRYPTO</span>
          </a>

          <div className="nav-links">
            <a href="/" className="nav-link" onClick={(e) => { e.preventDefault(); navigate('/', { state: { page: 'home' } }); }}>
              Services
            </a>
            <a href="/" className="nav-link" onClick={(e) => { e.preventDefault(); navigate('/', { state: { page: 'license' } }); }}>
              License & Verification
            </a>
            <a href="/" className="nav-link" onClick={(e) => { e.preventDefault(); navigate('/', { state: { page: 'software' } }); }}>
              Flash USDT Software
            </a>
            <a href="/guides" className="nav-link" style={{ color: 'var(--neon-cyan)', fontWeight: 600 }} onClick={(e) => { e.preventDefault(); navigate('/guides'); }}>
              Guides
            </a>
            <a 
              href="/createflash" 
              className="nav-link active" 
              style={{ 
                color: 'var(--neon-green)', 
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                textShadow: '0 0 12px rgba(57, 255, 20, 0.4)'
              }}
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              <Zap size={14} className="neon-text-green" fill="currentColor" />
              Create Flash
            </a>
            <a href="/reviews" className="nav-link" onClick={(e) => { e.preventDefault(); navigate('/reviews'); }}>
              Reviews
            </a>
            <a 
              href="https://whatsapp.com/channel/0029Vakbup91Hspodzr8Gj0u"
              target="_blank"
              rel="noreferrer"
              className="btn-glow btn-cyan" 
              style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem', textDecoration: 'none' }}
            >
              Community
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-toggle" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ display: 'none', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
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
                zIndex: 99
              }}
            >
              <a href="/" className="nav-link" onClick={(e) => { e.preventDefault(); navigate('/', { state: { page: 'home' } }); setMobileMenuOpen(false); }}>
                Services
              </a>
              <a href="/" className="nav-link" onClick={(e) => { e.preventDefault(); navigate('/', { state: { page: 'license' } }); setMobileMenuOpen(false); }}>
                License & Verification
              </a>
              <a href="/" className="nav-link" onClick={(e) => { e.preventDefault(); navigate('/', { state: { page: 'software' } }); setMobileMenuOpen(false); }}>
                Flash USDT Software
              </a>
              <a href="/createflash" className="nav-link" style={{ color: 'var(--neon-green)', fontWeight: 700 }} onClick={() => setMobileMenuOpen(false)}>
                ⚡ Create Flash (Active)
              </a>
              <a href="/reviews" className="nav-link" onClick={(e) => { e.preventDefault(); navigate('/reviews'); setMobileMenuOpen(false); }}>
                Reviews
              </a>
              <a 
                href="https://whatsapp.com/channel/0029Vakbup91Hspodzr8Gj0u"
                target="_blank"
                rel="noreferrer"
                className="btn-glow btn-cyan" 
                onClick={() => setMobileMenuOpen(false)}
                style={{ padding: '0.75rem', fontSize: '1rem', textDecoration: 'none', textAlign: 'center' }}
              >
                Community
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Dashboard Content */}
      <main className="flash-container">
        
        {/* Top AI Status Bar */}
        <div className="ai-status-bar">
          <div className="ai-status-left">
            <div className="ai-status-pulse"></div>
            <div className="ai-status-text">
              <span className="ai-badge-highlight">AI Flash Core v4.8</span>
              <span>— Virtual Sandbox Mode</span>
            </div>
          </div>
          <div className="ai-status-metrics">
            <div className="ai-metric-item">
              <Activity size={14} className="neon-text-cyan" />
              <span>Simulated TPS:</span>
              <span className="ai-metric-value">{liveTps.toLocaleString()}/s</span>
            </div>
            <div className="ai-metric-item">
              <Server size={14} className="neon-text-green" />
              <span>Block Height:</span>
              <span className="ai-metric-value">#{liveBlockHeight.toLocaleString()}</span>
            </div>
            <div className="ai-metric-item">
              <Globe size={14} style={{ color: '#38bdf8' }} />
              <span>Node Ping:</span>
              <span className="ai-metric-value">{activeNet.latency}</span>
            </div>
          </div>
        </div>

        {/* Clear DEMO / SIMULATION ONLY Indicator */}
        <div className="demo-disclaimer-banner">
          <div className="disclaimer-icon-wrap">
            <AlertTriangle size={22} />
          </div>
          <div className="disclaimer-content">
            <h4>DEMO / SIMULATION ENVIRONMENT ONLY</h4>
            <p>
              This interface is an interactive visual simulator for exploring Flash USDT transaction workflows. 
              <strong> No real blockchain transaction is broadcast, no gas is spent, and no actual cryptocurrency is generated or transferred.</strong>
            </p>
          </div>
        </div>

        {/* Hero Section */}
        <header className="flash-hero">
          <div className="flash-hero-badge">
            <Zap size={15} className="neon-text-green" />
            PREMIUM AI FLASH SIMULATOR
          </div>
          <h1 className="flash-hero-title">
            Create Flash <span className="gradient-title-text">USDT Simulator</span>
          </h1>
          <p className="flash-hero-desc">
            Experience modern multi-chain flash transaction simulation with clean, real-time diagnostic proofs.
          </p>
        </header>

        {/* Section 2: Animated Blockchain Network Graphic */}
        <div className="network-topology-card">
          <div className="topology-header">
            <div className="topology-title">
              <Cpu size={16} />
              <span>Simulated Network Architecture</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--neon-green)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--neon-green)' }}></div>
              Consensus Cluster Active
            </div>
          </div>

          <div className="topology-grid">
            <div className="topology-node active-node">
              <div className="node-icon-box">
                <Cpu size={22} />
              </div>
              <div className="node-label">Quantum AI Core</div>
              <div className="node-sub">Node Engine v4.8</div>
            </div>

            <div className="topology-node active-node">
              <div className="node-icon-box" style={{ color: 'var(--neon-cyan)', borderColor: 'rgba(0, 240, 255, 0.4)' }}>
                <Layers size={22} />
              </div>
              <div className="node-label">ZK Mempool Router</div>
              <div className="node-sub">STARK Proof Verified</div>
            </div>

            <div className="topology-node active-node">
              <div className="node-icon-box" style={{ color: '#c084fc', borderColor: 'rgba(192, 132, 252, 0.4)' }}>
                <Coins size={22} />
              </div>
              <div className="node-label">Flash Liquidity Pool</div>
              <div className="node-sub">{activeNet.chain}</div>
            </div>

            <div className="topology-node active-node">
              <div className="node-icon-box" style={{ color: 'var(--neon-green)', borderColor: 'rgba(57, 255, 20, 0.4)' }}>
                <Lock size={22} />
              </div>
              <div className="node-label">Recipient Ledger</div>
              <div className="node-sub">{walletAddress ? maskAddress(walletAddress) : 'Awaiting Address'}</div>
            </div>
          </div>
        </div>

        {/* Section 3: Select Flash Network */}
        <section className="flash-glass-card">
          <div className="section-badge-step">Step 01</div>
          <h2 className="section-heading">
            <Coins className="neon-text-cyan" size={24} />
            Select Flash Network
          </h2>
          <p className="section-desc">
            Choose your target blockchain protocol. Each network provides simulated gas estimates and node confirmation parameters.
          </p>

          <div className="network-cards-grid">
            {Object.values(NETWORKS).map((net) => {
              const isSelected = selectedNetwork === net.id;
              return (
                <button
                  key={net.id}
                  type="button"
                  className={`network-select-btn ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedNetwork(net.id)}
                  disabled={isSimulating || isGenerated}
                >
                  <div className="network-btn-header">
                    <span className="network-badge-pill">{net.id}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: isSelected ? 'var(--neon-green)' : 'var(--text-muted)' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: isSelected ? 'var(--neon-green)' : '#9ca3af' }}></div>
                      {net.status}
                    </div>
                  </div>

                  <div className="network-name">{net.name}</div>
                  <div className="network-chain">{net.chain}</div>

                  <div className="network-specs-list">
                    <div className="spec-row">
                      <span className="spec-title">Simulation Speed:</span>
                      <span className="spec-val">{net.speed}</span>
                    </div>
                    <div className="spec-row">
                      <span className="spec-title">Simulated Gas:</span>
                      <span className="spec-val">{net.simGas}</span>
                    </div>
                    <div className="spec-row">
                      <span className="spec-title">Network Latency:</span>
                      <span className="spec-val">{net.latency}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Network Status Banner */}
          <div className="selected-network-banner">
            <div className="selected-net-info">
              <div className="selected-net-icon-ring">
                <Coins size={24} />
              </div>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span>{activeNet.name} — {activeNet.chain}</span>
                  <span style={{ fontSize: '0.75rem', background: 'rgba(0, 240, 255, 0.15)', color: 'var(--neon-cyan)', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                    Active Network
                  </span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  Standard: {activeNet.id} • Uptime: {activeNet.uptime} • Node Latency: {activeNet.latency}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--neon-green)', background: 'rgba(57, 255, 20, 0.1)', border: '1px solid rgba(57, 255, 20, 0.25)', padding: '0.35rem 0.75rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
                <Check size={14} /> Ready for Simulation
              </div>
            </div>
          </div>

          {/* Dedicated Smart Contract Section (Alag Box) */}
          <div className="dedicated-contract-card">
            <div className="contract-card-header">
              <div className="contract-header-left">
                <div className="contract-verified-icon">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <div className="contract-card-title">
                    Official {activeNet.name} Smart Contract
                  </div>
                  <div className="contract-card-subtitle">
                    Tether USD (USDT) • {activeNet.chain} • {activeNet.decimals}
                  </div>
                </div>
              </div>

              <div className="contract-status-tag">
                <Check size={14} />
                Verified Token Contract
              </div>
            </div>

            <div className="contract-address-display-row">
              <div className="contract-full-hash">
                <span className="contract-prefix-label">CONTRACT</span>
                <span className="contract-value-text">{activeNet.contract}</span>
              </div>
              <button 
                type="button" 
                className="btn-copy-contract-prominent" 
                onClick={() => handleCopyContract(activeNet.contract)}
                title="Copy official smart contract address"
              >
                {copiedContract ? (
                  <>
                    <Check size={16} color="#39ff14" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} />
                    <span>Copy Contract</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Section 4: Enter Amount */}
        <section className="flash-glass-card">
          <div className="section-badge-step">Step 02</div>
          <h2 className="section-heading">
            <Zap className="neon-text-green" size={24} />
            Enter Simulation Amount
          </h2>
          <p className="section-desc">
            Specify the test flash volume for your demonstration. Minimum simulated amount is $3,000 USDT.
          </p>

          <div className="amount-input-wrapper">
            <span className="amount-currency-symbol">$</span>
            <input
              type="number"
              min="3000"
              step="500"
              className={`amount-input-field ${validationErrors.amount ? 'input-error' : ''}`}
              value={amount}
              placeholder="10000"
              onChange={(e) => setAmount(e.target.value)}
              disabled={isSimulating || isGenerated}
            />
            <span className="amount-badge-unit">USDT ({activeNet.name})</span>
          </div>

          {validationErrors.amount ? (
            <div className="input-validation-msg error">
              <AlertCircle size={15} />
              <span>{validationErrors.amount}</span>
            </div>
          ) : (
            <div className="input-validation-msg success">
              <CheckCircle2 size={15} />
              <span>Valid simulation volume: ${parseFloat(amount || 0).toLocaleString()} USDT</span>
            </div>
          )}

          {/* Quick Preset Buttons */}
          <div className="quick-amounts-row" style={{ marginTop: '1.25rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', alignSelf: 'center', marginRight: '0.25rem' }}>
              Quick Presets:
            </span>
            {PRESET_AMOUNTS.map((val) => (
              <button
                key={val}
                type="button"
                className={`quick-amount-pill ${amount === String(val) ? 'active' : ''}`}
                onClick={() => setAmount(String(val))}
                disabled={isSimulating || isGenerated}
              >
                ${val.toLocaleString()}
              </button>
            ))}
          </div>

          {/* Demo Processing Estimate of $30 */}
          <div className="simulated-fee-card">
            <div className="fee-left">
              <Clock size={20} className="neon-text-cyan" />
              <div>
                <div className="fee-tag">Simulated Gas & Processing Estimate</div>
                <div className="fee-disclaimer-note">
                  Demo calculation only — this is simulated pricing, not an actual payment request or fee.
                </div>
              </div>
            </div>
            <div className="fee-amount-badge">$30.00 USDT</div>
          </div>
        </section>

        {/* Section 5: Receive Wallet Address */}
        <section className="flash-glass-card">
          <div className="section-badge-step">Step 03</div>
          <h2 className="section-heading">
            <Shield className="neon-text-cyan" size={24} />
            Enter Recipient Wallet Address
          </h2>
          <p className="section-desc">
            Provide the destination address for the simulated test transmission. Automated compatibility validation checks network standards.
          </p>

          <div className="wallet-address-input-wrap">
            <input
              type="text"
              className={`wallet-input ${
                validationErrors.wallet
                  ? 'input-error'
                  : walletAddress && !validationErrors.wallet
                  ? 'input-success'
                  : ''
              }`}
              placeholder={
                activeNet.id === 'TRC20'
                  ? 'e.g. TYDzsYUEpvnYmQk4zGP9sWWcTEd36dAtW6'
                  : 'e.g. 0x71C8360d8C811F188B67f40AcB2A108866160b51'
              }
              value={walletAddress}
              onChange={(e) => setWalletAddress(e.target.value)}
              disabled={isSimulating || isGenerated}
            />

            <div className="wallet-actions-inline">
              <button
                type="button"
                className="wallet-inline-btn"
                onClick={handlePasteAddress}
                title="Paste from clipboard"
                disabled={isSimulating || isGenerated}
              >
                Paste
              </button>
              {walletAddress && (
                <button
                  type="button"
                  className="wallet-inline-btn"
                  onClick={() => setWalletAddress('')}
                  title="Clear input"
                  disabled={isSimulating || isGenerated}
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Validation Feedback */}
          {validationErrors.wallet ? (
            <div className="input-validation-msg error">
              <AlertCircle size={15} />
              <span>{validationErrors.wallet}</span>
            </div>
          ) : walletAddress ? (
            <div className="input-validation-msg success">
              <CheckCircle2 size={15} />
              <span>✓ Valid {activeNet.name} address checksum verified for simulation</span>
            </div>
          ) : null}

          {/* Helper buttons to quickly fill sample address */}
          <div className="quick-address-helpers">
            <span className="helper-text">Quick Test Address:</span>
            <button
              type="button"
              className="test-addr-pill"
              onClick={() => {
                setWalletAddress(activeNet.sampleAddress);
              }}
              disabled={isSimulating || isGenerated}
            >
              Fill Sample {activeNet.name} Address
            </button>
          </div>

          {/* Main Action: Generate Flash Button */}
          {!isGenerated && (
            <div className="simulation-cta-wrap">
              <button
                type="button"
                className="btn-start-simulation"
                onClick={handleStartSimulation}
                disabled={isSimulating || Object.keys(validationErrors).length > 0}
              >
                <Zap size={20} fill="currentColor" />
                {isSimulating ? 'Generating Flash...' : 'Generate Flash'}
              </button>
            </div>
          )}
        </section>

        {/* Section 6: Animated Terminal Console Simulation */}
        <div ref={terminalSectionRef}>
          {isSimulating && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="terminal-console-container"
            >
              {/* Terminal Header */}
              <div className="terminal-top-header">
                <div className="terminal-dots">
                  <span className="terminal-dot dot-red"></span>
                  <span className="terminal-dot dot-yellow"></span>
                  <span className="terminal-dot dot-green"></span>
                </div>
                <div className="terminal-title-center">
                  <Terminal size={15} />
                  <span>SIMULATED SANDBOX CONSOLE :: VIRTUAL DEMO ONLY</span>
                </div>
                <div className="terminal-controls">
                  <button
                    type="button"
                    className="fast-forward-btn"
                    onClick={handleFastForward}
                    title="Skip remaining timer for fast demo testing"
                  >
                    <FastForward size={14} />
                    Fast Forward Demo
                  </button>
                </div>
              </div>

              {/* Progress & Countdown Bar */}
              <div className="simulation-progress-bar-wrap">
                <div className="progress-info-row">
                  <div>
                    <span style={{ color: 'var(--neon-green)', fontWeight: 700 }}>{simulationProgress}%</span>
                    <span style={{ color: 'var(--text-muted)', marginLeft: '0.5rem' }}>GENERATING FLASH BUFFER</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Time remaining: </span>
                    <span style={{ color: 'var(--neon-cyan)', fontWeight: 700 }}>{timeRemaining}s</span>
                  </div>
                </div>

                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${simulationProgress}%` }}></div>
                </div>
              </div>

              {/* Logs Window */}
              <div className="terminal-logs-window" ref={terminalLogRef}>
                <div style={{ color: 'var(--neon-cyan)', marginBottom: '0.75rem', fontWeight: 600 }}>
                  [AI-SIMULATOR-HOST] Isolated Virtual Sandbox Initialized.
                </div>
                <div style={{ color: '#eab308', marginBottom: '1rem', fontSize: '0.8rem' }}>
                  ** NOTICE: All outputs below are synthetic demonstrations. No real blockchain network is contacted. **
                </div>

                {simulationLogs.map((log, index) => (
                  <div key={index} className="log-line">
                    <span className={`log-prefix-${log.type}`}>{log.msg}</span>
                  </div>
                ))}

                <span className="terminal-blinking-cursor"></span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Step: Flash Generated — Verification & Release Gate */}
        <AnimatePresence>
          {isGenerated && simulationResult && !isCompleted && (
            <motion.section
              ref={releaseGateRef}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="release-gate-card"
            >
              <div className="release-gate-header">
                <div>
                  <div className="release-gate-title">
                    <Zap className="neon-text-green" size={24} />
                    Flash USDT Generated
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Flash payload synthesized • Verification required before Release Flash can be activated
                  </div>
                </div>

                <div className={`release-gate-status-pill ${isHashVerified ? 'status-pill-verified' : 'status-pill-locked'}`}>
                  {isHashVerified ? (
                    <>
                      <Check size={14} /> Hash Verified (Unlocked)
                    </>
                  ) : (
                    <>
                      <Lock size={14} /> Release Flash Locked
                    </>
                  )}
                </div>
              </div>

              {/* Summary Stats */}
              <div className="generated-summary-row">
                <div className="gen-stat-tile">
                  <div className="gen-stat-label">Generated Volume</div>
                  <div className="gen-stat-val" style={{ color: 'var(--neon-green)' }}>
                    {simulationResult.amount}
                  </div>
                </div>

                <div className="gen-stat-tile">
                  <div className="gen-stat-label">Target Network</div>
                  <div className="gen-stat-val" style={{ color: 'var(--neon-cyan)' }}>
                    {simulationResult.network}
                  </div>
                </div>

                <div className="gen-stat-tile">
                  <div className="gen-stat-label">Recipient Wallet</div>
                  <div className="gen-stat-val">
                    {simulationResult.maskedRecipient}
                  </div>
                </div>
              </div>

              {/* Step: Transaction Hash Verification Box */}
              <div className={`hash-input-container ${isHashVerified ? 'verified' : ''}`}>
                <div className="hash-input-label-row">
                  <label className="hash-input-label">
                    <ShieldCheck size={18} className="neon-text-cyan" />
                    Enter Transaction Hash to Unlock Release Flash
                  </label>

                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <button
                      type="button"
                      className="test-addr-pill"
                      onClick={handlePasteHash}
                      disabled={isHashVerified || isVerifyingHash}
                    >
                      Paste
                    </button>
                    <button
                      type="button"
                      className="test-addr-pill"
                      onClick={() => {
                        const sample = activeNet.id === 'TRC20'
                          ? '7f9a8b1c4e5d6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f12'
                          : '0x8f2d6c1b3a4e5d6c7b8a9f0e1d2c3b4a5f6e7d8c9b0a1f2e3d4c5b6a7f8e9d0c';
                        setTxHash(sample);
                        setHashError('');
                      }}
                      disabled={isHashVerified || isVerifyingHash}
                    >
                      Fill Sample Hash
                    </button>
                  </div>
                </div>

                <div className="hash-input-actions-bar">
                  <input
                    type="text"
                    className="hash-text-field"
                    placeholder={
                      activeNet.id === 'TRC20'
                        ? 'Enter Tron TxID (e.g. 7f9a8b1c4e5d...)'
                        : 'Enter EVM TxHash (e.g. 0x8f2d6c1b...)'
                    }
                    value={txHash}
                    onChange={(e) => {
                      setTxHash(e.target.value);
                      setIsHashVerified(false);
                      setHashError('');
                    }}
                    disabled={isHashVerified || isVerifyingHash}
                  />

                  <button
                    type="button"
                    className="btn-verify-hash-action"
                    onClick={handleVerifyTransactionHash}
                    disabled={isVerifyingHash || isHashVerified || !txHash.trim()}
                  >
                    {isVerifyingHash ? (
                      <>
                        <RefreshCw size={16} className="spin-icon" />
                        Verifying...
                      </>
                    ) : isHashVerified ? (
                      <>
                        <Check size={16} color="#39ff14" />
                        Verified
                      </>
                    ) : (
                      <>
                        <ShieldCheck size={16} />
                        Verify Hash
                      </>
                    )}
                  </button>
                </div>

                {/* Hash Status Feedback Messages */}
                {hashError && (
                  <div className="hash-feedback-box error">
                    <AlertCircle size={16} />
                    <span>{hashError}</span>
                  </div>
                )}

                {isHashVerified && (
                  <div className="hash-feedback-box success">
                    <CheckCircle2 size={16} />
                    <span>✓ Transaction Hash verified on {activeNet.chain}! Release Flash is now unlocked.</span>
                  </div>
                )}

                {!isHashVerified && !hashError && (
                  <div className="hash-feedback-box pending">
                    <Lock size={15} />
                    <span>Release Flash is locked. Pehle transaction hash enter karein aur "Verify Hash" par click karein.</span>
                  </div>
                )}
              </div>

              {/* Release Flash Button - Locked until hash verified */}
              <div className="release-action-wrapper">
                {!isHashVerified ? (
                  <button
                    type="button"
                    className="btn-release-flash-locked"
                    disabled={true}
                    title="Transaction hash daal kar verify karein tabhi release hoga"
                  >
                    <Lock size={18} />
                    Release Flash (Locked - Verify Hash First)
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-release-flash-unlocked"
                    onClick={handleReleaseFlash}
                    disabled={isReleasing}
                  >
                    {isReleasing ? (
                      <>
                        <RefreshCw size={22} className="spin-icon" />
                        Releasing Flash USDT...
                      </>
                    ) : (
                      <>
                        <Zap size={22} fill="currentColor" />
                        Release Flash
                      </>
                    )}
                  </button>
                )}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Final Screen: Flash Released Confirmation */}
        <AnimatePresence>
          {isCompleted && simulationResult && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="simulation-success-card"
            >
              <div className="success-icon-badge">
                <CheckCircle2 size={44} />
              </div>

              <h2 className="success-headline">Flash USDT Released Successfully</h2>
              <p className="success-subheadline">
                The synthetic transaction transmission has been verified and released.
              </p>

              {/* Key Data Summary Grid */}
              <div className="success-summary-grid">
                <div className="summary-tile">
                  <div className="summary-tile-label">Selected Network</div>
                  <div className="summary-tile-value" style={{ color: 'var(--neon-cyan)' }}>
                    {simulationResult.network}
                  </div>
                </div>

                <div className="summary-tile">
                  <div className="summary-tile-label">Released Flash Volume</div>
                  <div className="summary-tile-value" style={{ color: 'var(--neon-green)' }}>
                    {simulationResult.amount}
                  </div>
                </div>

                <div className="summary-tile">
                  <div className="summary-tile-label">Recipient Address</div>
                  <div className="summary-tile-value" style={{ fontSize: '0.95rem' }}>
                    {simulationResult.maskedRecipient}
                  </div>
                </div>

                <div className="summary-tile">
                  <div className="summary-tile-label">Processing Duration</div>
                  <div className="summary-tile-value">
                    {simulationResult.duration}
                  </div>
                </div>

                {/* Verified Transaction Hash */}
                <div className="summary-tile" style={{ gridColumn: 'span 2' }}>
                  <div className="summary-tile-label">Verified Transaction Hash</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <span className="summary-tile-value" style={{ color: 'var(--neon-green)', fontSize: '0.9rem', wordBreak: 'break-all' }}>
                      {txHash}
                    </span>
                    <button
                      type="button"
                      className="copy-mini-btn"
                      onClick={() => handleCopyHash(txHash)}
                      style={{ background: 'rgba(255,255,255,0.08)', padding: '0.35rem 0.75rem', borderRadius: '6px', color: '#fff' }}
                    >
                      {copiedHash ? <Check size={14} color="#39ff14" /> : <Copy size={14} />}
                      <span style={{ fontSize: '0.75rem', marginLeft: '0.3rem' }}>{copiedHash ? 'Copied' : 'Copy Hash'}</span>
                    </button>
                  </div>
                </div>

                {/* Simulation Reference ID */}
                <div className="summary-tile" style={{ gridColumn: 'span 2' }}>
                  <div className="summary-tile-label">Simulation Reference ID</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <span className="summary-tile-value" style={{ color: '#38bdf8', fontSize: '1.05rem' }}>
                      {simulationResult.refId}
                    </span>
                    <button
                      type="button"
                      className="copy-mini-btn"
                      onClick={() => handleCopyRefId(simulationResult.refId)}
                      style={{ background: 'rgba(255,255,255,0.08)', padding: '0.35rem 0.75rem', borderRadius: '6px', color: '#fff' }}
                    >
                      {copiedRefId ? <Check size={14} color="#39ff14" /> : <Copy size={14} />}
                      <span style={{ fontSize: '0.75rem', marginLeft: '0.3rem' }}>{copiedRefId ? 'Copied' : 'Copy ID'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Crucial Mandatory State Disclaimer */}
              <div className="mandatory-no-transfer-box">
                <Shield size={28} className="shield-icon" />
                <div>
                  <div className="no-transfer-title">MANDATORY DEMO DISCLAIMER</div>
                  <p className="no-transfer-desc">
                    <strong>No blockchain transaction was broadcast and no funds were transferred.</strong>
                    <br />
                    This simulated transaction was created inside an isolated demo sandbox for UI demonstration purposes only.
                  </p>
                </div>
              </div>

              {/* Clean Single Action Button */}
              <div className="success-actions-row">
                <button
                  type="button"
                  className="btn-start-simulation"
                  onClick={handleResetSimulation}
                  style={{ padding: '1rem 2.5rem', fontSize: '1.05rem' }}
                >
                  <RefreshCw size={18} />
                  Generate Another Flash
                </button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

      </main>

      {/* Footer matching existing style */}
      <footer className="footer" style={{ marginTop: '4rem' }}>
        <div className="container">
          <div className="footer-grid-layout">
            <div className="footer-left-info">
              <div className="footer-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                <Zap className="neon-text-cyan" size={22} fill="currentColor" style={{ marginRight: '0.5rem', display: 'inline-block', verticalAlign: 'middle' }} />
                <span className="logo-text" style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '0.05em', verticalAlign: 'middle' }}>FLASH CRYPTO</span>
              </div>
              <p className="footer-left-desc">
                Professional Over-The-Counter (OTC) cryptocurrency clearance solutions and interactive simulation dashboards.
              </p>
            </div>

            <div>
              <h4 className="footer-col-title">Navigation</h4>
              <div className="footer-col-links">
                <a onClick={() => navigate('/', { state: { page: 'home' } })} className="footer-col-link-item" style={{ cursor: 'pointer' }}>
                  Services
                </a>
                <a onClick={() => navigate('/', { state: { page: 'license' } })} className="footer-col-link-item" style={{ cursor: 'pointer' }}>
                  License & Verification
                </a>
                <a onClick={() => navigate('/', { state: { page: 'software' } })} className="footer-col-link-item" style={{ cursor: 'pointer' }}>
                  Flash USDT Software
                </a>
                <a onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="footer-col-link-item" style={{ cursor: 'pointer', color: 'var(--neon-green)' }}>
                  Create Flash (Simulator)
                </a>
                <a onClick={() => navigate('/reviews')} className="footer-col-link-item" style={{ cursor: 'pointer' }}>
                  Reviews
                </a>
              </div>
            </div>

            <div>
              <h4 className="footer-col-title">Community</h4>
              <div className="footer-col-links">
                <button onClick={() => navigate('/chat')} className="footer-col-link-item" style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}>
                  Chat Now
                </button>
                <a href="https://whatsapp.com/channel/0029Vakbup91Hspodzr8Gj0u" target="_blank" rel="noreferrer" className="footer-col-link-item">
                  WhatsApp Channel
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <div>
              © {new Date().getFullYear()} Flash Crypto. Simulation Sandbox Only — No Real Blockchain Transactions Broadcast.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
