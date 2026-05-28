import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import {
  Mail,
  ExternalLink,
  GraduationCap,
  Code2,
  Database,
  Laptop,
  Terminal,
  Sparkles,
  BookOpen,
  ChevronRight,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';

const Github = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" rx="1" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const CopyIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className || "w-4 h-4"}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

const CheckIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className || "w-4 h-4"}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

// HTML5 Canvas Kinetic Particle System (Dark Constellation)
function ParticleBackground({ mouseRef, isMobile }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };

    const particleCount = isMobile ? 35 : 100;
    const maxDistance = 75;

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        const size = Math.random() * 1.5 + 1; // tiny crisp particles
        const baseVx = (Math.random() - 0.5) * 0.45; // constant autonomous movement
        const baseVy = (Math.random() - 0.5) * 0.45;
        const isBlue = Math.random() < 0.7; // 70% neon cyan-blue (#00D2FF), 30% neon emerald green (#10B981)
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: baseVx,
          vy: baseVy,
          baseVx,
          baseVy,
          size,
          color: isBlue ? 'blue' : 'green',
          colorHex: isBlue ? '#00D2FF' : '#10B981'
        });
      }
    };

    initParticles();
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      
      // Decay velocity momentum
      mouse.vx *= 0.94;
      mouse.vy *= 0.94;

      particles.forEach((p) => {
        // Base drift glide movement
        p.x += p.vx;
        p.y += p.vy;

        // Canvas wrap
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Mouse force field interactions
        if (!isMobile) {
          const dx = p.x - mouse.x;
          const dby = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dby * dby);

          if (dist < 200) {
            const force = (200 - dist) / 200; // 0 to 1

            const angle = Math.atan2(dby, dx);
            const attractForce = force * 0.4;
            const swirlForce = force * 1.25;

            // Swirl perpendicular + attraction pull
            p.vx += Math.cos(angle) * attractForce + Math.sin(angle) * swirlForce * 0.15;
            p.vy += Math.sin(angle) * attractForce - Math.cos(angle) * swirlForce * 0.15;

            // Carry mouse movement momentum vector
            p.vx += mouse.vx * force * 0.07;
            p.vy += mouse.vy * force * 0.07;
          }
        }

        // Friction decay back to base velocities
        p.vx += (p.baseVx - p.vx) * 0.04;
        p.vy += (p.baseVy - p.vy) * 0.04;

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.colorHex;
        ctx.fill();
      });

      // Connections: thin lines (1px) at 10% transparent opacity matching particle color
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.1;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p1.color === 'blue' ? `rgba(0, 210, 255, ${alpha})` : `rgba(16, 185, 129, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isMobile]);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-0 hardware-accel" 
      style={{
        transform: 'translate3d(0,0,0)',
        willChange: 'transform',
        backfaceVisibility: 'hidden',
        pointerEvents: 'none'
      }}
    />
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [cursorType, setCursorType] = useState('default');
  const [snapTarget, setSnapTarget] = useState(null);
  const [isMobileDevice, setIsMobileDevice] = useState(true);

  // Custom Cursor Spring Coordinate Trail
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const cursorSpringConfig = { damping: 28, stiffness: 220, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, cursorSpringConfig);
  const cursorYSpring = useSpring(cursorY, cursorSpringConfig);

  // Mouse velocity tracker ref for particle physics
  const mouseRef = useRef({ x: -1000, y: -1000, vx: 0, vy: 0, lastX: 0, lastY: 0 });
  const rAFRef = useRef(null);

  // Device & Pointer detection for mobile safeguard
  useEffect(() => {
    const checkDevice = () => {
      const hasMouse = window.matchMedia('(pointer: fine)').matches;
      const isLargeScreen = window.innerWidth >= 1024;
      const isMobile = !hasMouse || !isLargeScreen;
      setIsMobileDevice(isMobile);
      
      if (!isMobile) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => {
      window.removeEventListener('resize', checkDevice);
      document.body.classList.remove('custom-cursor-active');
      if (rAFRef.current) {
        cancelAnimationFrame(rAFRef.current);
      }
    };
  }, []);

  // Track Mouse movement relative to viewport
  const handleMouseMove = (e) => {
    const currentX = e.clientX;
    const currentY = e.clientY;
    
    if (rAFRef.current) {
      cancelAnimationFrame(rAFRef.current);
    }

    rAFRef.current = requestAnimationFrame(() => {
      // Calculate velocities (speed of mouse movement)
      const dx = currentX - mouseRef.current.lastX;
      const dy = currentY - mouseRef.current.lastY;
      
      mouseRef.current.x = currentX;
      mouseRef.current.y = currentY;
      mouseRef.current.vx = dx;
      mouseRef.current.vy = dy;
      mouseRef.current.lastX = currentX;
      mouseRef.current.lastY = currentY;

      setMousePos({ x: currentX, y: currentY });
    });
  };

  // Update target coordinates of the spring outer ring
  useEffect(() => {
    if (snapTarget) {
      cursorX.set(snapTarget.x);
      cursorY.set(snapTarget.y);
    } else {
      cursorX.set(mousePos.x);
      cursorY.set(mousePos.y);
    }
  }, [mousePos, snapTarget, cursorX, cursorY]);

  // Hover helpers for custom morphing effects
  const hoverLink = {
    onMouseEnter: (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      setSnapTarget({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      });
      setCursorType('link');
    },
    onMouseLeave: () => {
      setSnapTarget(null);
      setCursorType('default');
    }
  };

  const hoverProject = {
    onMouseEnter: () => setCursorType('project'),
    onMouseLeave: () => setCursorType('default')
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("vishwasnellikoppa.17@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Snappy Animation Transitions
  const transitionConfig = {
    type: "spring",
    stiffness: 120,
    damping: 18,
    mass: 0.8
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  const containerVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const projectCardVariant = {
    hidden: { opacity: 0, scale: 0.92, y: 25 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' }
  ];

  const skillCategories = [
    {
      title: "Languages",
      icon: <Code2 className="w-5 h-5 text-blue-500" />,
      skills: ["Java (Primary)", "Python", "C"]
    },
    {
      title: "Web Development",
      icon: <Laptop className="w-5 h-5 text-blue-500" />,
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Express.js"]
    },
    {
      title: "Databases & Backend",
      icon: <Database className="w-5 h-5 text-emerald-500" />,
      skills: ["MySQL / SQL", "MongoDB", "Firebase"]
    },
    {
      title: "Core CS Fundamentals",
      icon: <BookOpen className="w-5 h-5 text-emerald-500" />,
      skills: ["DSA", "OOP", "DBMS", "Operating Systems", "Software Engineering"]
    },
    {
      title: "Tools & Platforms",
      icon: <Terminal className="w-5 h-5 text-slate-400" />,
      skills: ["Git", "GitHub", "VS Code", "CLI"]
    },
    {
      title: "AI & Emerging Tech",
      icon: <Sparkles className="w-5 h-5 text-blue-400" />,
      skills: ["AI APIs", "Prompt Engineering", "RAG Models"]
    }
  ];

  const projects = [
    {
      title: "CampusMart",
      category: "Full Stack E-commerce Platform",
      tagline: "A specialized peer-to-peer campus marketplace.",
      details: "My foundational full-stack project. Features a custom product recommendation and query chatbot powered by a TF-IDF and Cosine Similarity model. The machine learning pipeline is integrated as a secure endpoint service communicating directly with the React client and Express/Node.js backend.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "TF-IDF", "Machine Learning"],
      color: "border-l-4 border-l-blue-500"
    },
    {
      title: "AI Receptionist",
      category: "Voice Automated AI Agent",
      tagline: "Autonomous voice agent for automated appointment scheduling via phone calls.",
      details: "Developed entirely within 2 months. Integrates Vapi for real-time voice streaming and n8n workflows for automated appointment orchestration. Webhook receivers manage real-time payload transfers to push data updates instantly into a MongoDB persistence layer. Includes a custom Retrieval-Augmented Generation (RAG) agent for UI chatbot interactions.",
      tags: ["Vapi", "n8n", "Webhooks", "MongoDB", "Python", "RAG Models", "Node.js"],
      color: "border-l-4 border-l-emerald-500"
    },
    {
      title: "MicroInternship",
      category: "Mobile APK Application",
      tagline: "Intra-campus application tracking placement and internship drives.",
      details: "Designed to streamline campus recruitment data. Successfully bridged the gap between web backend development and mobile environments by compiling python logic into native Android packages (APKs).",
      tags: ["Python", "Android APK Generation", "Mobile Development", "Databases"],
      color: "border-l-4 border-l-indigo-500"
    }
  ];

  return (
    <div 
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-black text-[#E2E8F0] selection:bg-blue-600/30 selection:text-white font-sans relative"
    >
      
      {/* B. KINETIC PARTICLE BACKGROUND SYSTEM */}
      <ParticleBackground mouseRef={mouseRef} isMobile={isMobileDevice} />

      {/* 2. STICKY NAVIGATION BAR */}
      <nav className="sticky top-0 z-50 w-full bg-black/70 backdrop-blur-md border-b border-white/5 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo / Brand - Elevate to z-50 and instantly glows green on hover */}
            <a 
              href="#" 
              className="relative z-50 text-white font-bold transition-all duration-150 hover:text-[#10B981] hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.7)]" 
              {...hoverLink}
            >
              <span className="text-xl tracking-tight">
                Vishwas<span className="text-[#3B82F6]">.</span>N
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative z-50 text-sm font-medium text-slate-300 transition-all duration-150 hover:text-[#10B981] hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.7)]"
                  {...hoverLink}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="relative z-50 inline-flex items-center justify-center px-4 h-9 text-sm font-medium text-white bg-blue-600 border border-blue-600/20 rounded-md transition-all duration-150 hover:bg-[#10B981] hover:border-[#10B981] hover:shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                {...hoverLink}
              >
                Hire Me
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="relative z-50 p-2 text-slate-300 transition-all duration-150 hover:text-[#10B981] hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.7)] focus:outline-none"
                aria-label="Toggle Menu"
                {...hoverLink}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-b border-white/5 bg-black"
            >
              <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="relative z-50 block px-3 py-2 rounded-md text-base font-medium text-slate-300 transition-all duration-150 hover:text-[#10B981] hover:bg-slate-900"
                    {...hoverLink}
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="relative z-50 block text-center w-full px-4 py-2 mt-4 text-base font-medium text-white bg-blue-600 hover:bg-[#10B981] rounded-md shadow-sm transition-colors duration-150"
                  {...hoverLink}
                >
                  Hire Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 3. HERO SECTION */}
      <section className="relative z-10 overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            variants={containerVariant}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Title / Name */}
            <motion.h1 
              variants={fadeUpVariant}
              className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-none select-none cursor-default"
            >
              Vishwas N Nellikoppa
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              variants={fadeUpVariant}
              className="text-lg sm:text-2xl font-semibold text-[#3B82F6] uppercase tracking-widest select-none cursor-default"
            >
              Full Stack Web Developer
            </motion.p>

            {/* Headline */}
            <motion.p 
              variants={fadeUpVariant}
              className="text-lg sm:text-xl text-[#E2E8F0] max-w-2xl mx-auto font-normal leading-relaxed select-none cursor-default"
            >
              "Engineering robust full-stack applications and intelligent AI integrations with a client-first approach."
            </motion.p>

            {/* Core Values Badge Row */}
            <motion.div 
              variants={fadeUpVariant}
              className="flex flex-wrap justify-center gap-3 pt-4"
            >
              {[
                { label: "Client-Centric Solutions", icon: <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> },
                { label: "Deep Project Ownership", icon: <CheckCircle2 className="w-4 h-4 text-[#3B82F6]" /> },
                { label: "Transparent Communication", icon: <CheckCircle2 className="w-4 h-4 text-blue-400" /> }
              ].map((value, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center space-x-1.5 px-3 py-1.5 bg-black/50 backdrop-blur-sm border border-white/5 rounded-full text-xs font-semibold text-slate-300 shadow-sm cursor-default select-none"
                >
                  {value.icon}
                  <span>{value.label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons - Elevate to z-50 and instantly glows green/blue on hover */}
            <motion.div 
              variants={fadeUpVariant}
              className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6"
            >
              <motion.a
                href="#projects"
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 0 20px rgba(16, 185, 129, 0.5)"
                }}
                transition={transitionConfig}
                className="relative z-50 w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-blue-600/30 hover:border-[#10B981] text-base font-semibold rounded-lg text-white bg-blue-600 hover:bg-[#10B981] transition-all duration-150 shadow-sm"
                {...hoverLink}
              >
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(16, 185, 129, 0.2)"
                }}
                transition={transitionConfig}
                className="relative z-50 w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-slate-700 hover:border-[#10B981] hover:text-[#10B981] text-slate-300 bg-transparent transition-all duration-150 shadow-sm"
                {...hoverLink}
              >
                Contact Me
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. ABOUT & EDUCATION SECTION */}
      <section id="about" className="py-20 md:py-28 border-b border-white/5 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            
            {/* Header Column */}
            <div className="md:col-span-4 text-white">
              <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6] block mb-2">About & Education</span>
              <h2 className="text-3xl font-extrabold">Background & Academic Foundation</h2>
              <div className="w-12 h-1 bg-[#3B82F6] mt-4 rounded-full" />
            </div>

            {/* Content Column */}
            <div className="md:col-span-8 space-y-8">
              {/* About Me Card (Pure Black Glassmorphism) */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeUpVariant}
                className="bg-black/50 backdrop-blur-md p-6 sm:p-8 rounded-xl border border-white/10 shadow-xl"
              >
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Laptop className="w-5 h-5 text-[#3B82F6]" /> Professional Summary
                </h3>
                <p className="text-[#E2E8F0] text-base leading-relaxed font-normal">
                  Building, learning, and experimenting with code. Currently pursuing Computer Science studies while exploring software development, web technologies, and AI tools. Passionate about problem-solving and turning ideas into functional applications, with a mindset focused on continuous learning and growth through projects and real-world challenges.
                </p>
              </motion.div>

              {/* Education Card (Pure Black Glassmorphism) */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeUpVariant}
                className="bg-black/50 backdrop-blur-md p-6 sm:p-8 rounded-xl border border-white/10 shadow-xl"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-900 text-[#3B82F6] rounded-lg">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">BMS College of Engineering</h3>
                      <p className="text-sm text-slate-300 font-medium">Bachelor of Engineering (B.E.) in Computer Science</p>
                    </div>
                  </div>
                  <span className="mt-2 sm:mt-0 text-xs font-semibold px-2.5 py-1 bg-slate-900 text-slate-300 rounded-full w-max cursor-default select-none">
                    2024 – 2028
                  </span>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 select-none cursor-default">Focus Areas & Coursework</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Data Structures & Algorithms", "Object-Oriented Programming", "DBMS", "Operating Systems", "Software Engineering"].map((subject, idx) => (
                      <span 
                        key={idx} 
                        className="relative z-50 text-xs font-semibold px-3 py-1 bg-black/60 text-slate-200 border border-white/5 rounded shadow-sm transition-all duration-150 hover:text-[#10B981] hover:border-[#10B981] hover:drop-shadow-[0_0_6px_rgba(16,185,129,0.5)] cursor-default" 
                        {...hoverLink}
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
            
          </div>
        </div>
      </section>

      {/* 5. PROJECTS SECTION */}
      <section id="projects" className="py-20 md:py-28 border-b border-white/5 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6] block mb-2">Featured Projects</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Engineering Functional Solutions</h2>
            <p className="text-slate-300 mt-3">A selection of platforms, automation agents, and applications built to solve direct challenges.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                variants={projectCardVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ 
                  y: -8, 
                  borderColor: "#3B82F6",
                  boxShadow: "0 0 25px rgba(59, 130, 246, 0.35)",
                  backgroundColor: "rgba(0, 0, 0, 0.7)"
                }}
                transition={transitionConfig}
                className={`bg-black/50 backdrop-blur-md rounded-xl border border-white/10 flex flex-col justify-between overflow-hidden shadow-xl h-full relative z-50 cursor-pointer ${project.color}`}
                {...hoverProject}
              >
                <div className="p-6">
                  {/* Category */}
                  <span className="text-xs font-bold text-[#3B82F6] uppercase tracking-wider block mb-1">
                    {project.category}
                  </span>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  
                  {/* Tagline */}
                  <p className="text-sm font-semibold text-slate-300 italic mb-4">
                    "{project.tagline}"
                  </p>
                  
                  {/* Details */}
                  <p className="text-sm text-slate-200 leading-relaxed font-normal mb-6">
                    {project.details}
                  </p>
                </div>

                <div className="p-6 pt-0 mt-auto">
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {project.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="text-[10px] font-bold px-2 py-0.5 rounded bg-black/60 text-slate-300 border border-white/5 shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SKILLS SECTION */}
      <section id="skills" className="py-20 md:py-28 border-b border-white/5 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6] block mb-2">Technical Expertise</span>
            <h2 className="text-3xl font-extrabold text-white">Skills & Core Competencies</h2>
            <p className="text-slate-300 mt-2">Classified map of technologies, patterns, and development environments.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUpVariant}
                className="bg-black/50 backdrop-blur-md p-6 rounded-xl border border-white/10 shadow-xl flex flex-col h-full"
              >
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
                  {category.icon}
                  <h3 className="font-bold text-white text-sm tracking-wide uppercase">{category.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-2">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.span
                      key={skillIdx}
                      whileHover={{ 
                        y: -4, 
                        borderColor: '#10B981',
                        boxShadow: "0 0 12px rgba(16, 185, 129, 0.3)",
                        color: '#10B981'
                      }}
                      className="relative z-50 text-xs font-semibold px-3 py-1.5 bg-black/60 text-slate-300 border border-white/5 rounded-md cursor-default transition-all duration-150 shadow-sm hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.7)] hover:border-[#10B981]"
                      {...hoverLink}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FOOTER / CONTACT SECTION */}
      <section id="contact" className="py-20 md:py-28 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6] block mb-2 select-none cursor-default">Get in Touch</span>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight select-none cursor-default">Let's Build Something Together</h2>
            
            <p className="text-slate-300 max-w-lg mx-auto text-base select-none cursor-default">
              I am open to engineering projects, internships, collaboration, and conversations on AI architectures and web engineering.
            </p>

            {/* Copy to Clipboard Email Container (Pure Black Glassmorphism) */}
            <div className="pt-6 flex justify-center">
              <div className="inline-flex items-center gap-1 p-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-xl shadow-xl hover:border-white/20 transition-colors">
                <a
                  href="mailto:vishwasnellikoppa.17@gmail.com"
                  className="relative z-50 inline-flex items-center gap-2 px-5 py-3 hover:bg-[#111827]/50 rounded-lg text-base sm:text-lg font-bold text-white transition-all duration-150 hover:text-[#10B981] hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.7)]"
                  {...hoverLink}
                >
                  <Mail className="w-5 h-5 text-[#3B82F6]" />
                  <span>vishwasnellikoppa.17@gmail.com</span>
                </a>
                <div className="w-px h-6 bg-white/10 mx-1" />
                <button
                  onClick={handleCopyEmail}
                  className="relative z-50 p-3 text-slate-400 hover:text-[#10B981] hover:bg-[#111827]/50 rounded-lg transition-all focus:outline-none cursor-pointer flex items-center justify-center"
                  title="Copy email address"
                  {...hoverLink}
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.div
                        key="check"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <CheckIcon className="w-5 h-5 text-[#10B981]" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="copy"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <CopyIcon className="w-5 h-5" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  {/* Tooltip confirmation */}
                  {copied && (
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-900 text-white text-xs font-semibold rounded shadow-md pointer-events-none whitespace-nowrap">
                      Copied!
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Social Icons with custom hover animations - elevated to z-50 and instantly glows green on hover */}
            <div className="flex justify-center items-center gap-6 pt-8">
              {[
                {
                  icon: <Mail className="w-6 h-6" />,
                  href: "mailto:vishwasnellikoppa.17@gmail.com",
                  label: "Email"
                },
                {
                  icon: <Linkedin className="w-6 h-6" />,
                  href: "https://linkedin.com",
                  label: "LinkedIn"
                },
                {
                  icon: <Github className="w-6 h-6" />,
                  href: "https://github.com",
                  label: "GitHub"
                }
              ].map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ 
                    scale: 1.15, 
                    rotate: 5, 
                    boxShadow: "0 0 15px rgba(16, 185, 129, 0.4)",
                    borderColor: '#10B981'
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  className="relative z-50 p-3 bg-black/50 backdrop-blur-md hover:bg-[#111827]/50 text-slate-400 hover:text-[#10B981] border border-white/10 rounded-full transition-all shadow-xl hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.7)] hover:border-[#10B981]"
                  aria-label={social.label}
                  {...hoverLink}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-xs text-slate-500 pt-16 border-t border-white/5 mt-12 cursor-default select-none">
              &copy; 2026 Vishwas N Nellikoppa. All rights reserved.
            </p>
          </div>

        </div>
      </section>

      {/* A. DUAL ELEMENT CUSTOM CURSOR (Hidden on mobile/touch screens) - Placed at z-[9999] so it is absolute highest layer */}
      {!isMobileDevice && (
        <>
          {/* Inner Dot: Solid 6px Circle, Emerald Green, Fades to 0% opacity on hover */}
          <motion.div
            className="fixed top-0 left-0 rounded-full bg-[#10B981] pointer-events-none z-[9999] mix-blend-normal hardware-accel"
            style={{
              x: mousePos.x - 3,
              y: mousePos.y - 3,
              width: 6,
              height: 6,
              transform: 'translate3d(0,0,0)',
              willChange: 'transform',
              backfaceVisibility: 'hidden',
              pointerEvents: 'none'
            }}
            animate={{
              scale: cursorType === 'link' || cursorType === 'project' ? 0 : 1,
              opacity: cursorType === 'link' || cursorType === 'project' ? 0 : 1,
            }}
            transition={{ duration: 0.15 }}
          />

          {/* Outer Ring: Spring Physics Trailing, Interactive Morphing to Cyan-Blue at 50% idle, 15% hover */}
          <motion.div
            className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center hardware-accel"
            style={{
              x: cursorXSpring,
              y: cursorYSpring,
              translateX: '-50%',
              translateY: '-50%',
              transform: 'translate3d(0,0,0)',
              willChange: 'transform',
              backfaceVisibility: 'hidden',
              pointerEvents: 'none'
            }}
            animate={{
              width: cursorType === 'link' ? 58 : cursorType === 'project' ? 80 : 32,
              height: cursorType === 'link' ? 58 : cursorType === 'project' ? 32 : 32,
              borderRadius: cursorType === 'project' ? '9999px' : '50%',
              backgroundColor: cursorType === 'link' ? 'rgba(0, 210, 255, 0)' : cursorType === 'project' ? 'rgba(0, 0, 0, 0.8)' : 'rgba(0, 0, 0, 0)',
              borderColor: cursorType === 'link' ? 'rgba(0, 210, 255, 0.15)' : cursorType === 'project' ? 'rgba(0, 210, 255, 0.5)' : 'rgba(0, 210, 255, 0.5)',
              borderWidth: 1,
              mixBlendMode: 'normal',
              backdropFilter: cursorType === 'project' ? 'blur(4px)' : 'none',
            }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 24,
            }}
          >
            {cursorType === 'project' && (
              <span className="text-[9px] font-black tracking-widest text-white uppercase block">
                VIEW
              </span>
            )}
          </motion.div>
        </>
      )}

    </div>
  );
}
