import React, { useState, useRef, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Mic, MicOff, Terminal, Volume2, VolumeX, X, Send, Radio } from 'lucide-react';

export const JarvisVoiceHUD = () => {
  const { currentPage, setCurrentPage, data } = usePortfolio();
  const [expanded, setExpanded] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceMuted, setVoiceMuted] = useState(false);
  const [commandInput, setCommandInput] = useState('');
  const [statusLog, setStatusLog] = useState('STANDBY // CLICK MIC OR ENTER COMMAND');
  const recognitionRef = useRef(null);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {}
      }
    };
  }, []);

  const speak = (text) => {
    if (voiceMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1.04;
      utter.pitch = 0.96;
      window.speechSynthesis.speak(utter);
    } catch (e) {}
  };

  const navigateToSection = (sectionId, spokenLabel) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 140);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setStatusLog(`NAVIGATING -> ${spokenLabel.toUpperCase()}`);
    speak(`Displaying ${spokenLabel}.`);
  };

  const executeCommand = (raw) => {
    const cmd = (raw || '').trim().toLowerCase();
    if (!cmd) return;

    if (cmd.includes('project') || cmd.includes('work') || cmd.includes('database')) {
      navigateToSection('projects-section', 'Project Database');
    } else if (cmd.includes('skill') || cmd.includes('tech') || cmd.includes('capabilit')) {
      navigateToSection('skills-section', 'Technical Capabilities Module');
    } else if (cmd.includes('about') || cmd.includes('profile')) {
      navigateToSection('about-section', 'Personal Profile Module');
    } else if (cmd.includes('experience') || cmd.includes('career') || cmd.includes('timeline')) {
      navigateToSection('experience-section', 'Experience Archive');
    } else if (cmd.includes('service') || cmd.includes('package')) {
      navigateToSection('services-section', 'Service Protocols');
    } else if (cmd.includes('cert') || cmd.includes('achiev')) {
      setCurrentPage('certificates');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setStatusLog('OPENING -> ACHIEVEMENT RECORDS');
      speak('Opening verified achievement records.');
    } else if (cmd.includes('hire') || cmd.includes('contact') || cmd.includes('email')) {
      setCurrentPage('hire');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setStatusLog('OPENING -> COMMUNICATION INTERFACE');
      speak('Opening communication interface.');
    } else if (cmd.includes('admin') || cmd.includes('cms')) {
      setCurrentPage('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setStatusLog('OPENING -> SYSTEM ADMIN PORTAL');
      speak('Opening admin control portal.');
    } else if (cmd.includes('home') || cmd.includes('top') || cmd.includes('start')) {
      setCurrentPage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setStatusLog('RETURNING -> COMMAND CENTER HOME');
      speak(`Welcome to ${data?.personalInfo?.name || 'Dinesh Kumar'}'s portfolio.`);
    } else {
      setStatusLog(`UNKNOWN CMD "${cmd.toUpperCase()}" // TRY: PROJECTS, SKILLS, HIRE`);
      speak('Command not recognized. Try projects, skills, certificates, or hire.');
    }
  };

  const toggleVoiceRecognition = () => {
    setExpanded(true);

    if (listening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
      setListening(false);
      setStatusLog('VOICE LINK PAUSED');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setStatusLog('SPEECH API UNAVAILABLE // USE TEXT OR QUICK COMMANDS');
      speak('Voice recognition is unavailable in this browser. Please use text commands.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setListening(true);
        setStatusLog('LISTENING // SAY "PROJECTS", "SKILLS", "CERTIFICATES", "HIRE"');
        speak('JARVIS voice interface online. Where would you like to navigate?');
      };

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        setCommandInput(transcript);
        executeCommand(transcript);
      };

      recognition.onerror = () => {
        setListening(false);
        setStatusLog('MIC STANDBY // USE TEXT COMMAND FALLBACK BELOW');
      };

      recognition.onend = () => {
        setListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      setListening(false);
      setStatusLog('VOICE INIT ERROR // USE TEXT COMMANDS');
    }
  };

  const handleTextSubmit = (e) => {
    e.preventDefault();
    if (!commandInput.trim()) return;
    executeCommand(commandInput);
    setCommandInput('');
  };

  const quickCommands = [
    { label: 'Home', cmd: 'home' },
    { label: 'About', cmd: 'about' },
    { label: 'Skills', cmd: 'skills' },
    { label: 'Projects', cmd: 'projects' },
    { label: 'Experience', cmd: 'experience' },
    { label: 'Certificates', cmd: 'certificates' },
    { label: 'Hire Me', cmd: 'hire' }
  ];

  return (
    <div className="jarvis-voice-dock">
      {expanded && (
        <div className="jarvis-cmd-panel glass-card">
          <div className="cmd-panel-header">
            <div className="cmd-title-row">
              <Radio size={14} className="cmd-pulse-icon" />
              <span>J.A.R.V.I.S. VOICE &amp; NAV TERMINAL</span>
            </div>
            <div className="cmd-header-actions">
              <button
                type="button"
                className="cmd-mini-btn"
                onClick={() => setVoiceMuted(!voiceMuted)}
                title={voiceMuted ? 'Unmute Voice Synthesis' : 'Mute Voice Synthesis'}
                aria-label="Toggle Voice Output"
              >
                {voiceMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>
              <button
                type="button"
                className="cmd-mini-btn"
                onClick={() => setExpanded(false)}
                title="Minimize Terminal"
                aria-label="Minimize Terminal"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          <div className="cmd-status-line">{statusLog}</div>

          <div className="cmd-quick-chips">
            {quickCommands.map((q) => (
              <button
                key={q.cmd}
                type="button"
                className="cmd-chip"
                onClick={() => executeCommand(q.cmd)}
              >
                {q.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleTextSubmit} className="cmd-input-row">
            <input
              type="text"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              placeholder="Type command (e.g. projects, hire)..."
              className="cmd-text-input"
              aria-label="JARVIS text command input"
            />
            <button type="submit" className="cmd-send-btn" title="Execute Command" aria-label="Execute Command">
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      <div className="jarvis-dock-triggers">
        <button
          type="button"
          className={`jarvis-mic-btn ${listening ? 'is-listening' : ''}`}
          onClick={toggleVoiceRecognition}
          title="Activate Optional JARVIS Voice Navigation"
          aria-label="Activate Optional JARVIS Voice Navigation"
        >
          {listening ? <MicOff size={17} /> : <Mic size={17} />}
        </button>

        <button
          type="button"
          className="jarvis-terminal-btn"
          onClick={() => setExpanded(!expanded)}
          title="Toggle JARVIS Command HUD"
        >
          <Terminal size={15} />
          <span>JARVIS HUD</span>
        </button>
      </div>

      <style>{`
        .jarvis-voice-dock {
          position: fixed;
          bottom: 24px;
          left: 24px;
          z-index: 99990;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.75rem;
        }
        .jarvis-dock-triggers {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.38rem;
          border-radius: 9999px;
          background: rgba(10, 10, 10, 0.9);
          backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.22);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.72);
          filter: grayscale(100%);
          transition: all var(--transition-fast);
        }
        .jarvis-dock-triggers:hover {
          filter: grayscale(0%);
          border-color: var(--pop-cyan);
          box-shadow: 0 12px 32px rgba(0, 240, 255, 0.35);
        }
        [data-theme="light"] .jarvis-dock-triggers {
          background: rgba(255, 255, 255, 0.92);
        }
        .jarvis-mic-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid var(--border-light);
          background: rgba(255, 255, 255, 0.06);
          color: var(--text-main);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .jarvis-mic-btn:hover, .jarvis-mic-btn.is-listening {
          background: var(--pop-btn-gradient);
          color: #ffffff;
          border-color: transparent;
          box-shadow: 0 0 22px rgba(0, 240, 255, 0.65);
        }
        .jarvis-terminal-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.5rem 0.95rem 0.5rem 0.65rem;
          border-radius: 9999px;
          background: transparent;
          border: none;
          color: var(--text-main);
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          cursor: pointer;
        }
        .jarvis-cmd-panel {
          width: 330px;
          max-width: calc(100vw - 32px);
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          border-radius: var(--radius-lg);
        }
        .cmd-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 0.55rem;
        }
        .cmd-title-row {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--accent-primary);
        }
        .cmd-pulse-icon {
          animation: pulseGlow 2s ease-in-out infinite;
        }
        .cmd-header-actions {
          display: flex;
          gap: 0.35rem;
        }
        .cmd-mini-btn {
          width: 26px;
          height: 26px;
          border-radius: 6px;
          border: 1px solid var(--border-light);
          background: var(--bg-input);
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .cmd-mini-btn:hover {
          color: var(--accent-primary);
          border-color: var(--accent-primary);
        }
        .cmd-status-line {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--accent-emerald);
          background: rgba(0, 240, 255, 0.05);
          border: 1px solid var(--border-light);
          padding: 0.45rem 0.65rem;
          border-radius: 6px;
        }
        .cmd-quick-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.38rem;
        }
        .cmd-chip {
          padding: 0.28rem 0.6rem;
          border-radius: 6px;
          background: var(--bg-input);
          border: 1px solid var(--border-light);
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .cmd-chip:hover {
          color: var(--accent-primary);
          border-color: var(--accent-primary);
          background: var(--accent-soft);
        }
        .cmd-input-row {
          display: flex;
          gap: 0.45rem;
        }
        .cmd-text-input {
          flex: 1;
          padding: 0.5rem 0.75rem;
          border-radius: 8px;
          background: var(--bg-input);
          border: 1px solid var(--border-light);
          color: var(--text-main);
          font-family: var(--font-mono);
          font-size: 0.76rem;
          outline: none;
        }
        .cmd-text-input:focus {
          border-color: var(--accent-primary);
        }
        .cmd-send-btn {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          border: none;
          background: var(--gradient-btn);
          color: var(--on-accent);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        @media (max-width: 640px) {
          .jarvis-voice-dock {
            bottom: 16px;
            left: 16px;
          }
          .jarvis-terminal-btn span {
            display: none;
          }
          .jarvis-terminal-btn {
            padding: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
};

