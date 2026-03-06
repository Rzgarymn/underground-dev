@import "tailwindcss";

@layer base {
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  body {
    font-family: 'Space Grotesk', 'Inter', sans-serif;
    background: #0a0a0f;
    color: #e2e8f0;
    overflow-x: hidden;
    min-height: 100vh;
  }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #0a0a0f; }
  ::-webkit-scrollbar-thumb { background: #3b3b5c; border-radius: 3px; }
}

/* ===== ANIMATIONS ===== */
@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
}
@keyframes floatReverse {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(20px) rotate(-5deg); }
}
@keyframes pulse3d {
  0%, 100% { transform: perspective(800px) rotateY(0deg) scale(1); text-shadow: 0 0 20px rgba(139,92,246,0.5); }
  25% { transform: perspective(800px) rotateY(5deg) scale(1.02); text-shadow: 0 0 40px rgba(139,92,246,0.8); }
  50% { transform: perspective(800px) rotateY(0deg) scale(1.05); text-shadow: 0 0 60px rgba(139,92,246,1); }
  75% { transform: perspective(800px) rotateY(-5deg) scale(1.02); text-shadow: 0 0 40px rgba(139,92,246,0.8); }
}
@keyframes rotateIn {
  0% { transform: perspective(800px) rotateX(90deg) scale(0); opacity: 0; }
  100% { transform: perspective(800px) rotateX(0deg) scale(1); opacity: 1; }
}
@keyframes slideUp {
  0% { transform: translateY(60px); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
}
@keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes scaleIn {
  0% { transform: scale(0) rotate(-180deg); opacity: 0; }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}
@keyframes glowPulse {
  0%, 100% { box-shadow: 0 0 5px rgba(139,92,246,0.3); }
  50% { box-shadow: 0 0 30px rgba(139,92,246,0.6), 0 0 60px rgba(139,92,246,0.3); }
}
@keyframes symbolFloat {
  0% { transform: translateY(100vh) rotate(0deg) scale(0); opacity: 0; }
  10% { opacity: 0.7; transform: translateY(80vh) rotate(36deg) scale(0.5); }
  90% { opacity: 0.7; }
  100% { transform: translateY(-10vh) rotate(360deg) scale(1); opacity: 0; }
}
@keyframes letterReveal {
  0% { transform: perspective(500px) rotateY(90deg) translateZ(-100px); opacity: 0; filter: blur(10px); }
  60% { transform: perspective(500px) rotateY(-10deg) translateZ(20px); opacity: 1; filter: blur(0); }
  100% { transform: perspective(500px) rotateY(0deg) translateZ(0); opacity: 1; filter: blur(0); }
}
@keyframes lineExpand {
  0% { width: 0; }
  100% { width: 100%; }
}
@keyframes diamondSpin {
  0% { transform: rotate(0deg) scale(1); }
  25% { transform: rotate(90deg) scale(1.2); }
  50% { transform: rotate(180deg) scale(1); }
  75% { transform: rotate(270deg) scale(1.2); }
  100% { transform: rotate(360deg) scale(1); }
}
@keyframes orbit {
  0% { transform: rotate(0deg) translateX(120px) rotate(0deg); }
  100% { transform: rotate(360deg) translateX(120px) rotate(-360deg); }
}
@keyframes orbit2 {
  0% { transform: rotate(120deg) translateX(160px) rotate(-120deg); }
  100% { transform: rotate(480deg) translateX(160px) rotate(-480deg); }
}
@keyframes orbit3 {
  0% { transform: rotate(240deg) translateX(100px) rotate(-240deg); }
  100% { transform: rotate(600deg) translateX(100px) rotate(-600deg); }
}
@keyframes ripple {
  0% { transform: scale(0.5); opacity: 0.8; border-width: 3px; }
  100% { transform: scale(3); opacity: 0; border-width: 1px; }
}
@keyframes progressBar {
  0% { width: 0%; }
  100% { width: 100%; }
}

.animate-float { animation: float 3s ease-in-out infinite; }
.animate-float-reverse { animation: floatReverse 3s ease-in-out infinite; }
.animate-pulse3d { animation: pulse3d 4s ease-in-out infinite; }
.animate-glow-pulse { animation: glowPulse 2s ease-in-out infinite; }
.animate-diamond-spin { animation: diamondSpin 8s linear infinite; }

.font-orbitron { font-family: 'Orbitron', sans-serif; }
.font-space { font-family: 'Space Grotesk', sans-serif; }

/* Glass effect */
.glass {
  background: rgba(15, 15, 30, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(139, 92, 246, 0.15);
}
.glass-light {
  background: rgba(20, 20, 40, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(139, 92, 246, 0.1);
}

/* Button styles */
.btn-primary {
  padding: 0.75rem 1.5rem;
  border-radius: 0.75rem;
  font-weight: 600;
  transition: all 0.3s;
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
  box-shadow: 0 4px 15px rgba(124, 58, 237, 0.3);
  cursor: pointer;
  border: none;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 25px rgba(124, 58, 237, 0.5);
}
.btn-secondary {
  padding: 0.75rem 1.5rem;
  border-radius: 0.75rem;
  font-weight: 600;
  transition: all 0.3s;
  background: rgba(30, 30, 60, 0.8);
  border: 1px solid rgba(139, 92, 246, 0.3);
  cursor: pointer;
}
.btn-secondary:hover {
  border-color: rgba(139, 92, 246, 0.6);
  transform: translateY(-2px);
}

/* Input styles */
.input-field {
  width: 100%;
  padding: 0.75rem 1rem;
  border-radius: 0.75rem;
  outline: none;
  transition: all 0.3s;
  background: rgba(15, 15, 35, 0.8);
  border: 1px solid rgba(139, 92, 246, 0.2);
  color: #e2e8f0;
  font-family: 'Space Grotesk', sans-serif;
}
.input-field:focus {
  border-color: rgba(139, 92, 246, 0.6);
  box-shadow: 0 0 20px rgba(139, 92, 246, 0.15);
}
.input-field::placeholder { color: #4a4a6a; }

select.input-field option {
  background: #0f0f1e;
  color: #e2e8f0;
}

/* Card hover effect */
.card-hover {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.card-hover:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 40px rgba(139, 92, 246, 0.15);
  border-color: rgba(139, 92, 246, 0.4);
}

/* Page transitions */
.page-enter {
  animation: slideUp 0.5s ease-out forwards;
}

/* Line clamp */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
