import { useState, useEffect, useCallback, useRef } from 'react';
import { Project, User, Lang, t } from './types';

// ==================== INTRO SCREEN ====================
function IntroScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showSkip, setShowSkip] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowSkip(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Particle system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number; color: string }[] = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
        color: ['#7c3aed', '#a78bfa', '#6d28d9', '#c4b5fd', '#ddd6fe'][Math.floor(Math.random() * 5)]
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });
      // Draw connections
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = '#7c3aed';
            ctx.globalAlpha = (1 - dist / 120) * 0.15;
            ctx.stroke();
          }
        });
      });
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animId);
  }, []);

  // Phase progression
  useEffect(() => {
    const phases = [
      { delay: 0 },     // Phase 0: Initial - symbols appear
      { delay: 4000 },  // Phase 1: Diamond logo
      { delay: 8000 },  // Phase 2: UNDERGROUND text
      { delay: 13000 }, // Phase 3: DEV text
      { delay: 17000 }, // Phase 4: Full logo glow
      { delay: 21000 }, // Phase 5: Created by Algor
      { delay: 25000 }, // Phase 6: Final animation
      { delay: 29000 }, // Phase 7: Fade out
    ];
    const timers = phases.map((p, i) =>
      setTimeout(() => setPhase(i), p.delay)
    );
    const completeTimer = setTimeout(onComplete, 31000);
    // Progress bar
    const progInterval = setInterval(() => {
      setProgress(prev => Math.min(prev + (100 / 310), 100));
    }, 100);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(completeTimer);
      clearInterval(progInterval);
    };
  }, [onComplete]);

  const symbols = ['◆', '▲', '●', '◇', '▼', '○', '⬡', '⬢', '✦', '⟐'];
  const floatingSymbols = Array.from({ length: 20 }, (_, i) => ({
    symbol: symbols[i % symbols.length],
    left: Math.random() * 100,
    delay: Math.random() * 15,
    duration: 8 + Math.random() * 12,
    size: 12 + Math.random() * 24,
  }));

  const undergroundLetters = 'UNDERGROUND'.split('');
  const devLetters = 'DEV'.split('');

  return (
    <div className="fixed inset-0 z-50 bg-[#06060c] flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Floating symbols */}
      {phase >= 0 && floatingSymbols.map((s, i) => (
        <div
          key={i}
          className="absolute text-violet-500/30 font-orbitron select-none pointer-events-none"
          style={{
            left: `${s.left}%`,
            fontSize: `${s.size}px`,
            animation: `symbolFloat ${s.duration}s ${s.delay}s linear infinite`,
          }}
        >
          {s.symbol}
        </div>
      ))}

      {/* Ripple rings */}
      {phase >= 1 && (
        <div className="absolute">
          {[0, 1, 2, 3, 4].map(i => (
            <div
              key={i}
              className="absolute rounded-full border border-violet-500/30"
              style={{
                width: '100px',
                height: '100px',
                top: '-50px',
                left: '-50px',
                animation: `ripple 3s ${i * 0.6}s ease-out infinite`,
              }}
            />
          ))}
        </div>
      )}

      {/* Central diamond logo */}
      {phase >= 1 && (
        <div
          className="absolute"
          style={{
            animation: 'scaleIn 1.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
          }}
        >
          <div
            className="w-20 h-20 border-2 border-violet-400 bg-violet-600/20"
            style={{
              transform: 'rotate(45deg)',
              animation: phase >= 4 ? 'diamondSpin 6s linear infinite' : 'none',
              boxShadow: phase >= 4 ? '0 0 40px rgba(139,92,246,0.5), 0 0 80px rgba(139,92,246,0.2)' : '0 0 20px rgba(139,92,246,0.3)',
              transition: 'box-shadow 1s ease',
            }}
          >
            <div className="w-full h-full flex items-center justify-center" style={{ transform: 'rotate(-45deg)' }}>
              <span className="text-violet-300 text-2xl font-orbitron font-bold">U</span>
            </div>
          </div>
        </div>
      )}

      {/* Orbiting elements */}
      {phase >= 4 && (
        <div className="absolute">
          <div className="absolute" style={{ animation: 'orbit 6s linear infinite' }}>
            <div className="w-3 h-3 bg-violet-400 rounded-full" style={{ boxShadow: '0 0 10px rgba(139,92,246,0.8)' }} />
          </div>
          <div className="absolute" style={{ animation: 'orbit2 8s linear infinite' }}>
            <div className="w-2 h-2 bg-purple-400 rounded-full" style={{ boxShadow: '0 0 10px rgba(168,85,247,0.8)' }} />
          </div>
          <div className="absolute" style={{ animation: 'orbit3 5s linear infinite' }}>
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full" style={{ boxShadow: '0 0 10px rgba(129,140,248,0.8)' }} />
          </div>
        </div>
      )}

      {/* UNDERGROUND text */}
      {phase >= 2 && (
        <div className="absolute flex gap-1 md:gap-2" style={{ top: 'calc(50% + 70px)' }}>
          {undergroundLetters.map((letter, i) => (
            <span
              key={i}
              className="text-3xl md:text-5xl lg:text-6xl font-orbitron font-black text-white"
              style={{
                animation: `letterReveal 0.8s ${i * 0.1}s cubic-bezier(0.34, 1.56, 0.64, 1) forwards`,
                opacity: 0,
                textShadow: phase >= 4 ? '0 0 30px rgba(139,92,246,0.6), 0 0 60px rgba(139,92,246,0.3)' : '0 0 10px rgba(139,92,246,0.3)',
                transition: 'text-shadow 1s ease',
              }}
            >
              {letter}
            </span>
          ))}
        </div>
      )}

      {/* DEV text */}
      {phase >= 3 && (
        <div className="absolute flex gap-2 md:gap-4" style={{ top: 'calc(50% + 130px)' }}>
          {devLetters.map((letter, i) => (
            <span
              key={i}
              className="text-4xl md:text-6xl lg:text-7xl font-orbitron font-black"
              style={{
                animation: `letterReveal 1s ${i * 0.15 + 0.3}s cubic-bezier(0.34, 1.56, 0.64, 1) forwards`,
                opacity: 0,
                background: 'linear-gradient(135deg, #a78bfa, #7c3aed, #6d28d9)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: phase >= 4 ? 'drop-shadow(0 0 20px rgba(139,92,246,0.5))' : 'none',
                transition: 'filter 1s ease',
              }}
            >
              {letter}
            </span>
          ))}
        </div>
      )}

      {/* Decorative lines */}
      {phase >= 3 && (
        <>
          <div className="absolute h-[1px] bg-gradient-to-r from-transparent via-violet-500/50 to-transparent"
            style={{
              top: 'calc(50% + 125px)',
              left: '15%',
              right: '15%',
              animation: 'lineExpand 1s 0.5s ease-out forwards',
              width: 0,
            }}
          />
          <div className="absolute h-[1px] bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"
            style={{
              top: 'calc(50% + 195px)',
              left: '20%',
              right: '20%',
              animation: 'lineExpand 1s 0.8s ease-out forwards',
              width: 0,
            }}
          />
        </>
      )}

      {/* Created by Algor */}
      {phase >= 5 && (
        <div
          className="absolute flex flex-col items-center gap-3"
          style={{
            top: 'calc(50% + 215px)',
            animation: 'slideUp 1s ease-out forwards',
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-violet-400/60" />
            <span className="text-sm md:text-base font-space tracking-[0.3em] text-violet-300/80 uppercase">
              Created by
            </span>
            <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-violet-400/60" />
          </div>
          <span
            className="text-2xl md:text-3xl font-orbitron font-bold text-white"
            style={{
              animation: 'fadeIn 1s 0.5s ease forwards, pulse3d 4s 1.5s ease-in-out infinite',
              opacity: 0,
              textShadow: '0 0 20px rgba(139,92,246,0.5)',
            }}
          >
            ALGOR
          </span>
        </div>
      )}

      {/* Hex corners decoration */}
      {phase >= 6 && (
        <>
          <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-violet-500/40"
            style={{ animation: 'fadeIn 1s ease forwards' }} />
          <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-violet-500/40"
            style={{ animation: 'fadeIn 1s 0.2s ease forwards', opacity: 0 }} />
          <div className="absolute bottom-20 left-8 w-16 h-16 border-b-2 border-l-2 border-violet-500/40"
            style={{ animation: 'fadeIn 1s 0.4s ease forwards', opacity: 0 }} />
          <div className="absolute bottom-20 right-8 w-16 h-16 border-b-2 border-r-2 border-violet-500/40"
            style={{ animation: 'fadeIn 1s 0.6s ease forwards', opacity: 0 }} />
        </>
      )}

      {/* Version / tagline */}
      {phase >= 6 && (
        <div
          className="absolute bottom-24 flex items-center gap-2 text-xs font-space tracking-widest text-violet-400/50"
          style={{ animation: 'fadeIn 1.5s ease forwards' }}
        >
          <span>◆</span>
          <span>SOFTWARE DEVELOPMENT PLATFORM</span>
          <span>◆</span>
        </div>
      )}

      {/* Progress bar */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-64 md:w-80">
        <div className="h-[2px] bg-violet-900/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet-600 to-purple-500 rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-[10px] font-space text-violet-500/50 tracking-wider">
          <span>LOADING</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>

      {/* Skip button */}
      {showSkip && (
        <button
          onClick={onComplete}
          className="absolute top-6 right-6 px-4 py-2 text-xs font-space tracking-widest text-violet-400/60 border border-violet-500/20 rounded-lg hover:border-violet-500/50 hover:text-violet-300 transition-all duration-300"
          style={{ animation: 'fadeIn 0.5s ease forwards' }}
        >
          SKIP ▸
        </button>
      )}

      {/* Fade out overlay */}
      {phase >= 7 && (
        <div
          className="absolute inset-0 bg-[#06060c]"
          style={{ animation: 'fadeIn 2s ease forwards' }}
        />
      )}
    </div>
  );
}

// ==================== LANGUAGE SELECT ====================
function LanguageSelect({ onSelect }: { onSelect: (lang: Lang) => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#06060c]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 text-center page-enter">
        {/* Logo */}
        <div className="mb-12">
          <div className="w-16 h-16 mx-auto mb-6 border-2 border-violet-400/50 bg-violet-600/10 flex items-center justify-center"
            style={{ transform: 'rotate(45deg)', boxShadow: '0 0 30px rgba(139,92,246,0.2)' }}>
            <span className="text-violet-300 text-xl font-orbitron font-bold" style={{ transform: 'rotate(-45deg)' }}>U</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-orbitron font-bold text-white mb-2">UNDERGROUND DEV</h1>
          <p className="text-violet-400/60 text-sm font-space tracking-[0.2em]">SELECT YOUR LANGUAGE</p>
        </div>

        {/* Language buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button
            onClick={() => onSelect('tr')}
            className="group glass rounded-2xl p-8 w-64 card-hover cursor-pointer"
          >
            <div className="text-5xl mb-4">🇹🇷</div>
            <h3 className="text-xl font-orbitron font-bold text-white mb-1">Türkçe</h3>
            <p className="text-violet-400/60 text-sm font-space">Devam et</p>
          </button>
          <button
            onClick={() => onSelect('en')}
            className="group glass rounded-2xl p-8 w-64 card-hover cursor-pointer"
          >
            <div className="text-5xl mb-4">🇬🇧</div>
            <h3 className="text-xl font-orbitron font-bold text-white mb-1">English</h3>
            <p className="text-violet-400/60 text-sm font-space">Continue</p>
          </button>
        </div>

        <p className="mt-12 text-violet-500/40 text-xs font-space tracking-widest">◆ CREATED BY ALGOR ◆</p>
      </div>
    </div>
  );
}

// ==================== AUTH SCREENS ====================
function AuthScreen({ lang, onLogin, onAdminLogin, page, setPage }: {
  lang: Lang;
  onLogin: (user: User) => void;
  onAdminLogin: () => void;
  page: 'auth' | 'login' | 'register' | 'adminLogin';
  setPage: (p: 'auth' | 'login' | 'register' | 'adminLogin' | 'lang') => void;
}) {
  const T = t[lang];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const getUsers = (): User[] => JSON.parse(localStorage.getItem('ud_users') || '[]');

  const handleRegister = () => {
    setError('');
    if (!name || !email || !password) {
      setError(lang === 'tr' ? 'Tüm alanları doldurun!' : 'Fill all fields!');
      return;
    }
    const users = getUsers();
    if (users.find(u => u.email === email)) {
      setError(T.registerError);
      return;
    }
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    localStorage.setItem('ud_users', JSON.stringify(users));
    setSuccess(T.registerSuccess);
    setTimeout(() => setPage('login'), 1500);
  };

  const handleLogin = () => {
    setError('');
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      setError(T.loginError);
      return;
    }
    onLogin(user);
  };

  const handleAdminLogin = () => {
    setError('');
    if (username === 'algor' && password === 'algor2026') {
      onAdminLogin();
    } else {
      setError(T.adminError);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      <div className="absolute inset-0 bg-[#06060c]">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-violet-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-purple-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-md page-enter">
        {/* Back button */}
        <button
          onClick={() => page === 'auth' ? setPage('lang') : setPage('auth')}
          className="mb-8 flex items-center gap-2 text-violet-400/60 hover:text-violet-300 transition-colors text-sm font-space"
        >
          <span>◂</span> {T.back}
        </button>

        {/* Auth menu */}
        {page === 'auth' && (
          <div className="text-center">
            <div className="w-14 h-14 mx-auto mb-6 border-2 border-violet-400/50 bg-violet-600/10 flex items-center justify-center"
              style={{ transform: 'rotate(45deg)', boxShadow: '0 0 20px rgba(139,92,246,0.2)' }}>
              <span className="text-violet-300 text-lg font-orbitron font-bold" style={{ transform: 'rotate(-45deg)' }}>U</span>
            </div>
            <h1 className="text-2xl font-orbitron font-bold text-white mb-2">{T.welcome}</h1>
            <p className="text-violet-400/50 text-sm font-space mb-10">Underground Dev</p>

            <div className="flex flex-col gap-4">
              <button onClick={() => setPage('login')} className="btn-primary w-full text-white">
                {T.login}
              </button>
              <button onClick={() => setPage('register')} className="btn-secondary w-full text-violet-300">
                {T.register}
              </button>
              <div className="flex items-center gap-3 my-2">
                <div className="flex-1 h-[1px] bg-violet-500/20" />
                <span className="text-violet-500/40 text-xs font-space">{T.or}</span>
                <div className="flex-1 h-[1px] bg-violet-500/20" />
              </div>
              <button onClick={() => setPage('adminLogin')}
                className="text-sm text-violet-400/50 hover:text-violet-300 transition-colors font-space">
                {T.adminLogin} →
              </button>
            </div>
          </div>
        )}

        {/* Login */}
        {page === 'login' && (
          <div className="glass rounded-2xl p-8">
            <h2 className="text-2xl font-orbitron font-bold text-white mb-6">{T.login}</h2>
            {error && <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</div>}
            <div className="space-y-4">
              <div>
                <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.email}</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                  className="input-field" placeholder="email@example.com" />
              </div>
              <div>
                <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.password}</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                  className="input-field" placeholder="••••••••" />
              </div>
              <button onClick={handleLogin} className="btn-primary w-full text-white mt-2">{T.loginBtn}</button>
            </div>
            <p className="text-center mt-4 text-sm text-violet-400/50">
              {lang === 'tr' ? 'Hesabınız yok mu?' : "Don't have an account?"}{' '}
              <button onClick={() => { setPage('register'); setError(''); }} className="text-violet-400 hover:text-violet-300">
                {T.register}
              </button>
            </p>
          </div>
        )}

        {/* Register */}
        {page === 'register' && (
          <div className="glass rounded-2xl p-8">
            <h2 className="text-2xl font-orbitron font-bold text-white mb-6">{T.register}</h2>
            {error && <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</div>}
            {success && <div className="mb-4 p-3 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-sm">{success}</div>}
            <div className="space-y-4">
              <div>
                <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.name}</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)}
                  className="input-field" placeholder={lang === 'tr' ? 'Adınız' : 'Your name'} />
              </div>
              <div>
                <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.email} (Gmail)</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                  className="input-field" placeholder="email@gmail.com" />
              </div>
              <div>
                <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.password}</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                  className="input-field" placeholder="••••••••" />
              </div>
              <button onClick={handleRegister} className="btn-primary w-full text-white mt-2">{T.registerBtn}</button>
            </div>
            <p className="text-center mt-4 text-sm text-violet-400/50">
              {lang === 'tr' ? 'Zaten hesabınız var mı?' : 'Already have an account?'}{' '}
              <button onClick={() => { setPage('login'); setError(''); setSuccess(''); }} className="text-violet-400 hover:text-violet-300">
                {T.login}
              </button>
            </p>
          </div>
        )}

        {/* Admin Login */}
        {page === 'adminLogin' && (
          <div className="glass rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-violet-600/20 border border-violet-500/30 flex items-center justify-center">
                <span className="text-violet-400">◆</span>
              </div>
              <h2 className="text-2xl font-orbitron font-bold text-white">{T.adminLogin}</h2>
            </div>
            {error && <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</div>}
            <div className="space-y-4">
              <div>
                <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.username}</label>
                <input type="text" value={username} onChange={e => setUsername(e.target.value)}
                  className="input-field" placeholder={T.username} />
              </div>
              <div>
                <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.password}</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                  className="input-field" placeholder="••••••••" />
              </div>
              <button onClick={handleAdminLogin} className="btn-primary w-full text-white mt-2">{T.loginBtn}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== DASHBOARD ====================
function Dashboard({ lang, user, onLogout }: {
  lang: Lang;
  user: User;
  onLogout: () => void;
}) {
  const T = t[lang];
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['all', 'web', 'mobile', 'desktop', 'game', 'tool', 'ai', 'other'];

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('ud_projects') || '[]');
    setProjects(stored);
  }, []);

  const filteredProjects = projects.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'all' || p.category === category;
    return matchSearch && matchCategory;
  });

  const handleDownload = (project: Project) => {
    // Increment download count
    const updated = projects.map(p =>
      p.id === project.id ? { ...p, downloads: p.downloads + 1 } : p
    );
    setProjects(updated);
    localStorage.setItem('ud_projects', JSON.stringify(updated));

    // Trigger download
    if (project.downloadUrl) {
      const a = document.createElement('a');
      a.href = project.downloadUrl;
      a.download = project.fileName || 'download';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const handleView = (project: Project) => {
    const updated = projects.map(p =>
      p.id === project.id ? { ...p, views: p.views + 1 } : p
    );
    setProjects(updated);
    localStorage.setItem('ud_projects', JSON.stringify(updated));
    setSelectedProject({ ...project, views: project.views + 1 });
  };

  return (
    <div className="min-h-screen bg-[#06060c] relative">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/3 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/3 rounded-full blur-[150px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 glass border-b border-violet-500/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 border border-violet-400/50 bg-violet-600/10 flex items-center justify-center"
              style={{ transform: 'rotate(45deg)' }}>
              <span className="text-violet-300 text-xs font-orbitron font-bold" style={{ transform: 'rotate(-45deg)' }}>U</span>
            </div>
            <div>
              <h1 className="text-lg font-orbitron font-bold text-white">UNDERGROUND DEV</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-violet-600/10 border border-violet-500/20">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-sm text-violet-300/80 font-space">{user.name}</span>
            </div>
            <button onClick={onLogout}
              className="px-4 py-2 text-sm text-violet-400/60 hover:text-violet-300 border border-violet-500/20 hover:border-violet-500/40 rounded-lg transition-all font-space">
              {T.logout}
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 py-8 page-enter">
        {/* Welcome */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-orbitron font-bold text-white mb-2">
            {T.welcome}, <span className="text-violet-400">{user.name}</span>
          </h2>
          <p className="text-violet-400/50 font-space">{T.projects}</p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-400/40">⌕</span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field pl-10"
              placeholder={T.search}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-space transition-all ${
                  category === cat
                    ? 'bg-violet-600 text-white'
                    : 'bg-violet-600/10 text-violet-400/60 hover:text-violet-300 border border-violet-500/20'
                }`}
              >
                {cat === 'all' ? T.all : T[cat] || cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4 opacity-20">◇</div>
            <p className="text-violet-400/40 font-space text-lg">{T.noProjects}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
              <div key={project.id} className="glass rounded-2xl overflow-hidden card-hover group">
                {/* Image */}
                <div className="relative h-48 bg-violet-900/20 overflow-hidden">
                  {project.imageUrl ? (
                    <img src={project.imageUrl} alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-5xl text-violet-500/20 font-orbitron">◆</span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-violet-600/80 text-[10px] font-space text-white uppercase">
                    {T[project.category] || project.category}
                  </div>
                  {project.version && (
                    <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-black/60 text-[10px] font-space text-violet-300">
                      v{project.version}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-orbitron font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-violet-400/60 text-sm font-space mb-4 line-clamp-2">{project.description}</p>

                  {/* Tags */}
                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.filter(tag => tag).map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-full bg-violet-600/10 text-[10px] text-violet-400/70 font-space border border-violet-500/10">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Stats */}
                  <div className="flex items-center gap-4 mb-4 text-xs text-violet-400/40 font-space">
                    <span>↓ {project.downloads}</span>
                    <span>◉ {project.views}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleView(project)}
                      className="flex-1 btn-secondary text-sm text-violet-300 py-2"
                    >
                      {T.details}
                    </button>
                    <button
                      onClick={() => handleDownload(project)}
                      className="flex-1 btn-primary text-sm text-white py-2"
                    >
                      ↓ {T.download}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}>
          <div className="glass rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
            style={{ animation: 'slideUp 0.3s ease-out' }}>
            {/* Image */}
            {selectedProject.imageUrl && (
              <div className="h-56 overflow-hidden rounded-t-2xl">
                <img src={selectedProject.imageUrl} alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
              </div>
            )}
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-orbitron font-bold text-white mb-1">{selectedProject.title}</h2>
                  <div className="flex items-center gap-3 text-xs text-violet-400/50 font-space">
                    <span className="px-2 py-0.5 rounded bg-violet-600/20">{T[selectedProject.category] || selectedProject.category}</span>
                    {selectedProject.version && <span>v{selectedProject.version}</span>}
                  </div>
                </div>
                <button onClick={() => setSelectedProject(null)}
                  className="text-violet-400/40 hover:text-violet-300 text-xl">✕</button>
              </div>

              <p className="text-violet-300/70 font-space mb-4">{selectedProject.description}</p>
              {selectedProject.longDescription && (
                <p className="text-violet-400/50 font-space text-sm mb-6 whitespace-pre-wrap">{selectedProject.longDescription}</p>
              )}

              {/* Tags */}
              {selectedProject.tags && selectedProject.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.filter(tag => tag).map((tag, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-violet-600/10 text-xs text-violet-400/70 font-space border border-violet-500/10">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Stats */}
              <div className="flex items-center gap-6 mb-6 text-sm text-violet-400/50 font-space">
                <span>↓ {selectedProject.downloads} {T.downloads}</span>
                <span>◉ {selectedProject.views} {T.views}</span>
                <span>{T.date}: {new Date(selectedProject.createdAt).toLocaleDateString()}</span>
              </div>

              {/* Download button */}
              <button
                onClick={() => handleDownload(selectedProject)}
                className="btn-primary w-full text-white text-lg"
              >
                ↓ {T.download} {selectedProject.fileName && `(${selectedProject.fileName})`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-xs text-violet-500/30 font-space tracking-widest">
        ◆ UNDERGROUND DEV — CREATED BY ALGOR ◆
      </footer>
    </div>
  );
}

// ==================== ADMIN PANEL ====================
function AdminPanel({ lang, onLogout }: {
  lang: Lang;
  onLogout: () => void;
}) {
  const T = t[lang];
  const [activeTab, setActiveTab] = useState<string>('stats');
  const [projects, setProjects] = useState<Project[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // Form states
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formLongDesc, setFormLongDesc] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formDownload, setFormDownload] = useState('');
  const [formFileName, setFormFileName] = useState('');
  const [formCategory, setFormCategory] = useState('web');
  const [formVersion, setFormVersion] = useState('');
  const [formTags, setFormTags] = useState('');

  const categories = ['web', 'mobile', 'desktop', 'game', 'tool', 'ai', 'other'];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setProjects(JSON.parse(localStorage.getItem('ud_projects') || '[]'));
    setUsers(JSON.parse(localStorage.getItem('ud_users') || '[]'));
  };

  const resetForm = () => {
    setFormTitle('');
    setFormDesc('');
    setFormLongDesc('');
    setFormImage('');
    setFormDownload('');
    setFormFileName('');
    setFormCategory('web');
    setFormVersion('');
    setFormTags('');
    setEditingProject(null);
  };

  const handleSaveProject = () => {
    if (!formTitle || !formDesc) return;

    const projectData: Project = {
      id: editingProject ? editingProject.id : Date.now().toString(),
      title: formTitle,
      description: formDesc,
      longDescription: formLongDesc,
      imageUrl: formImage,
      downloadUrl: formDownload,
      fileName: formFileName,
      category: formCategory,
      version: formVersion,
      tags: formTags.split(',').map(t => t.trim()).filter(Boolean),
      createdAt: editingProject ? editingProject.createdAt : new Date().toISOString(),
      downloads: editingProject ? editingProject.downloads : 0,
      views: editingProject ? editingProject.views : 0,
    };

    let updated;
    if (editingProject) {
      updated = projects.map(p => p.id === editingProject.id ? projectData : p);
    } else {
      updated = [...projects, projectData];
    }

    localStorage.setItem('ud_projects', JSON.stringify(updated));
    setProjects(updated);
    resetForm();
    setActiveTab('projects');
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setFormTitle(project.title);
    setFormDesc(project.description);
    setFormLongDesc(project.longDescription || '');
    setFormImage(project.imageUrl || '');
    setFormDownload(project.downloadUrl || '');
    setFormFileName(project.fileName || '');
    setFormCategory(project.category);
    setFormVersion(project.version || '');
    setFormTags(project.tags ? project.tags.join(', ') : '');
    setActiveTab('edit');
  };

  const handleDeleteProject = (id: string) => {
    if (!confirm(T.confirmDelete)) return;
    const updated = projects.filter(p => p.id !== id);
    localStorage.setItem('ud_projects', JSON.stringify(updated));
    setProjects(updated);
  };

  const handleDeleteUser = (id: string) => {
    if (!confirm(T.confirmDelete)) return;
    const updated = users.filter(u => u.id !== id);
    localStorage.setItem('ud_users', JSON.stringify(updated));
    setUsers(updated);
  };

  const totalDownloads = projects.reduce((sum, p) => sum + p.downloads, 0);
  const totalViews = projects.reduce((sum, p) => sum + p.views, 0);

  return (
    <div className="min-h-screen bg-[#06060c] relative">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-violet-600/3 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/3 rounded-full blur-[150px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 glass border-b border-violet-500/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 border border-violet-400/50 bg-violet-600/10 flex items-center justify-center"
              style={{ transform: 'rotate(45deg)' }}>
              <span className="text-violet-300 text-xs font-orbitron font-bold" style={{ transform: 'rotate(-45deg)' }}>U</span>
            </div>
            <div>
              <h1 className="text-lg font-orbitron font-bold text-white">{T.adminPanel}</h1>
              <p className="text-[10px] text-violet-400/40 font-space tracking-wider">ALGOR</p>
            </div>
          </div>
          <button onClick={onLogout}
            className="px-4 py-2 text-sm text-violet-400/60 hover:text-violet-300 border border-violet-500/20 hover:border-violet-500/40 rounded-lg transition-all font-space">
            {T.logout}
          </button>
        </div>
      </header>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 page-enter">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {(['stats', 'projects', 'add', 'users'] as string[]).map(tab => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); if (tab !== 'edit') resetForm(); }}
              className={`px-5 py-2.5 rounded-xl text-sm font-space transition-all ${
                activeTab === tab
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30'
                  : 'glass text-violet-400/60 hover:text-violet-300'
              }`}
            >
              {tab === 'stats' && `◈ ${T.stats}`}
              {tab === 'projects' && `◇ ${T.manageProjects}`}
              {tab === 'add' && `+ ${T.addProject}`}
              {tab === 'users' && `◎ ${T.manageUsers}`}
            </button>
          ))}
        </div>

        {/* Stats Tab */}
        {activeTab === 'stats' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: T.totalProjects, value: projects.length, icon: '◇', color: 'violet' },
              { label: T.totalUsers, value: users.length, icon: '◎', color: 'purple' },
              { label: T.totalDownloads, value: totalDownloads, icon: '↓', color: 'indigo' },
              { label: T.totalViews, value: totalViews, icon: '◉', color: 'fuchsia' },
            ].map((stat, i) => (
              <div key={i} className="glass rounded-2xl p-6 card-hover">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl text-violet-400/60">{stat.icon}</span>
                </div>
                <p className="text-3xl font-orbitron font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-violet-400/50 font-space">{stat.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="space-y-4">
            {projects.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-violet-400/40 font-space">{T.noProjects}</p>
              </div>
            ) : (
              projects.map(project => (
                <div key={project.id} className="glass rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center gap-4">
                  {/* Thumbnail */}
                  <div className="w-full md:w-20 h-32 md:h-20 rounded-xl overflow-hidden bg-violet-900/20 flex-shrink-0">
                    {project.imageUrl ? (
                      <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-violet-500/20">◆</div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-orbitron font-bold text-white truncate">{project.title}</h3>
                    <p className="text-sm text-violet-400/50 font-space truncate">{project.description}</p>
                    <div className="flex items-center gap-4 mt-1 text-xs text-violet-400/40 font-space">
                      <span>{T[project.category] || project.category}</span>
                      <span>v{project.version || '1.0'}</span>
                      <span>↓ {project.downloads}</span>
                      <span>◉ {project.views}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 w-full md:w-auto">
                    <button onClick={() => handleEditProject(project)}
                      className="flex-1 md:flex-none px-4 py-2 rounded-lg bg-violet-600/20 text-violet-300 text-sm font-space hover:bg-violet-600/30 transition-all">
                      {T.edit}
                    </button>
                    <button onClick={() => handleDeleteProject(project.id)}
                      className="flex-1 md:flex-none px-4 py-2 rounded-lg bg-red-500/10 text-red-400 text-sm font-space hover:bg-red-500/20 transition-all border border-red-500/20">
                      {T.deleteProject}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Add / Edit Project Tab */}
        {(activeTab === 'add' || activeTab === 'edit') && (
          <div className="glass rounded-2xl p-6 max-w-2xl">
            <h2 className="text-xl font-orbitron font-bold text-white mb-6">
              {activeTab === 'edit' ? T.editProject : T.addProject}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.title} *</label>
                <input type="text" value={formTitle} onChange={e => setFormTitle(e.target.value)}
                  className="input-field" placeholder={T.title} />
              </div>
              <div>
                <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.description} *</label>
                <input type="text" value={formDesc} onChange={e => setFormDesc(e.target.value)}
                  className="input-field" placeholder={T.description} />
              </div>
              <div>
                <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.longDescription}</label>
                <textarea value={formLongDesc} onChange={e => setFormLongDesc(e.target.value)}
                  className="input-field h-32 resize-none" placeholder={T.longDescription} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.imageUrl}</label>
                  <input type="text" value={formImage} onChange={e => setFormImage(e.target.value)}
                    className="input-field" placeholder="https://..." />
                </div>
                <div>
                  <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.downloadUrl}</label>
                  <input type="text" value={formDownload} onChange={e => setFormDownload(e.target.value)}
                    className="input-field" placeholder="https://..." />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.fileName}</label>
                  <input type="text" value={formFileName} onChange={e => setFormFileName(e.target.value)}
                    className="input-field" placeholder="app.zip" />
                </div>
                <div>
                  <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.category}</label>
                  <select value={formCategory} onChange={e => setFormCategory(e.target.value)}
                    className="input-field">
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{T[cat] || cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.version}</label>
                  <input type="text" value={formVersion} onChange={e => setFormVersion(e.target.value)}
                    className="input-field" placeholder="1.0.0" />
                </div>
              </div>
              <div>
                <label className="text-xs text-violet-400/60 font-space mb-1 block">{T.tags} ({lang === 'tr' ? 'virgülle ayırın' : 'comma separated'})</label>
                <input type="text" value={formTags} onChange={e => setFormTags(e.target.value)}
                  className="input-field" placeholder="react, typescript, web" />
              </div>

              {/* Image preview */}
              {formImage && (
                <div className="rounded-xl overflow-hidden h-40 bg-violet-900/20">
                  <img src={formImage} alt="Preview" className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button onClick={handleSaveProject} className="btn-primary text-white flex-1">
                  {T.save}
                </button>
                <button onClick={() => { resetForm(); setActiveTab('projects'); }}
                  className="btn-secondary text-violet-300">
                  {T.cancel}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            {users.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-violet-400/40 font-space">{T.noUsers}</p>
              </div>
            ) : (
              <div className="glass rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-violet-500/10">
                        <th className="text-left p-4 text-xs text-violet-400/50 font-space font-normal">{T.name}</th>
                        <th className="text-left p-4 text-xs text-violet-400/50 font-space font-normal">{T.email}</th>
                        <th className="text-left p-4 text-xs text-violet-400/50 font-space font-normal">{T.date}</th>
                        <th className="text-right p-4 text-xs text-violet-400/50 font-space font-normal">{T.actions}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(user => (
                        <tr key={user.id} className="border-b border-violet-500/5 hover:bg-violet-500/5 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-violet-600/20 border border-violet-500/20 flex items-center justify-center text-sm text-violet-300 font-bold">
                                {user.name.charAt(0).toUpperCase()}
                              </div>
                              <span className="text-white font-space">{user.name}</span>
                            </div>
                          </td>
                          <td className="p-4 text-violet-400/60 font-space text-sm">{user.email}</td>
                          <td className="p-4 text-violet-400/40 font-space text-sm">{new Date(user.createdAt).toLocaleDateString()}</td>
                          <td className="p-4 text-right">
                            <button onClick={() => handleDeleteUser(user.id)}
                              className="px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 text-xs font-space hover:bg-red-500/20 transition-all border border-red-500/20">
                              {T.deleteUser}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <footer className="relative z-10 text-center py-8 text-xs text-violet-500/30 font-space tracking-widest">
        ◆ UNDERGROUND DEV — ADMIN PANEL ◆
      </footer>
    </div>
  );
}

// ==================== MAIN APP ====================
type AppPage = 'intro' | 'lang' | 'auth' | 'login' | 'register' | 'adminLogin' | 'dashboard' | 'admin';

export default function App() {
  const [page, setPage] = useState<AppPage>('intro');
  const [lang, setLang] = useState<Lang>('tr');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Check for saved session
  useEffect(() => {
    const savedLang = localStorage.getItem('ud_lang') as Lang;
    if (savedLang) setLang(savedLang);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setPage('lang');
  }, []);

  const handleLanguageSelect = (selectedLang: Lang) => {
    setLang(selectedLang);
    localStorage.setItem('ud_lang', selectedLang);
    setPage('auth');
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('ud_currentUser', JSON.stringify(user));
    setPage('dashboard');
  };

  const handleAdminLogin = () => {
    setIsAdmin(true);
    localStorage.setItem('ud_isAdmin', 'true');
    setPage('admin');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAdmin(false);
    localStorage.removeItem('ud_currentUser');
    localStorage.removeItem('ud_isAdmin');
    setPage('auth');
  };

  const handleAuthPageChange = (p: 'auth' | 'login' | 'register' | 'adminLogin' | 'lang') => {
    if (p === 'lang') {
      setPage('lang');
    } else {
      setPage(p);
    }
  };

  return (
    <div className="min-h-screen bg-[#06060c]">
      {page === 'intro' && <IntroScreen onComplete={handleIntroComplete} />}
      {page === 'lang' && <LanguageSelect onSelect={handleLanguageSelect} />}
      {(page === 'auth' || page === 'login' || page === 'register' || page === 'adminLogin') && (
        <AuthScreen
          lang={lang}
          onLogin={handleLogin}
          onAdminLogin={handleAdminLogin}
          page={page as 'auth' | 'login' | 'register' | 'adminLogin'}
          setPage={handleAuthPageChange}
        />
      )}
      {page === 'dashboard' && currentUser && (
        <Dashboard lang={lang} user={currentUser} onLogout={handleLogout} />
      )}
      {page === 'admin' && isAdmin && (
        <AdminPanel lang={lang} onLogout={handleLogout} />
      )}
    </div>
  );
}
