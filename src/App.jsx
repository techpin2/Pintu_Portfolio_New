import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gamepad2, 
  Headphones, 
  Cpu, 
  Code2, 
  Layers, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Mail, 
  ChevronRight,
  Menu,
  X,
  Download,
  Calendar,
  Briefcase,
  GraduationCap,
  MapPin,
  Sparkles,
  MessageSquare,
  Twitter,
  Phone,
  Monitor,
  Play
} from 'lucide-react';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  const projects = [
    {
      title: "CosmoCorp",
      client: "Ediiie / Meta",
      tech: "TypeScript, Meta Horizon Editor, VR Scripting",
      platform: "Meta Quest, Mobile, Web",
      description: "Social VR world with complex game mechanics and cross-platform synchronization.",
      details: "Spearheaded the development of interactive world mechanics using the Meta Horizon Desktop Editor. Implemented complex game logic in TypeScript, ensuring a seamless social experience across standalone VR and mobile platforms.",
      videoUrl: "#",
      link: "#"
    },
    {
      title: "CogniHab Amblyopia VR",
      client: "Ediiie Healthcare",
      tech: "Unity, C#, Shader Graph, XR Toolkit",
      platform: "Oculus Quest 2, HTC Vive, iOS/Android VR",
      description: "Medical-grade VR therapy suite for lazy eye treatment with real-time data tracking.",
      details: "Leading the development of the Amblyopia VR therapeutic suite. Created custom shaders to simulate specific visual conditions and optimized the experience for mobile VR performance on iOS and Android.",
      videoUrl: "#",
      link: "https://play.google.com/store/apps/developer?id=Cognihab"
    },
    {
      title: "Edverse Grandprix",
      client: "Edverse Group",
      tech: "Unity, Photon Fusion, ReadyPlayerMe",
      platform: "PC VR, Standalone VR, Desktop",
      description: "Multiplayer kart racing in a metaverse environment with dynamic educational sync.",
      details: "Developed high-speed multiplayer synchronization using Photon Fusion. Integrated ReadyPlayerMe avatars with custom IK and a real-time educational quiz system integrated into the race mechanic.",
      videoUrl: "#",
      link: "https://www.edverse.com/grand-prix"
    },
    {
      title: "Maritime-XR",
      client: "Industrial Solutions",
      tech: "Unity, Autohand, Final IK, C#",
      platform: "Meta Quest 3, HTC Vive Pro",
      description: "Physics-based industrial training for maritime safety and emergency drills.",
      details: "Engineered a realistic physics-interaction layer using Autohand. Focused on high-fidelity object handling and emergency procedure simulation to build procedural muscle memory for ship crews.",
      videoUrl: "#",
      link: "#"
    }
  ];

  const experience = [
    {
      role: "Unity Developer",
      company: "Ediiie., Jaipur",
      period: "Oct 2022 - Present",
      desc: "Architecting high-end XR solutions for healthcare, education, and social metaverses. Key projects include leading the Amblyopia VR medical suite (iOS/Android/Standalone) and developing 'CosmoCorp' for the Meta Horizon Store using TypeScript."
    },
    {
      role: "Game Programmer",
      company: "Nwints Pvt Ltd, Delhi",
      period: "Dec 2019 - Oct 2020",
      desc: "Focused on high-performance mobile UI systems and optimized game loops for performance."
    }
  ];

  const skills = [
    { title: "Unity 3D / C#", level: 98, icon: <Gamepad2 size={20} /> },
    { title: "Meta Horizon / TypeScript", level: 90, icon: <Code2 size={20} /> },
    { title: "XR Interaction", level: 95, icon: <Headphones size={20} /> },
    { title: "Multiplayer Tech", level: 85, icon: <Monitor size={20} /> },
    { title: "Mobile VR", level: 92, icon: <Cpu size={20} /> }
  ];

  return (
    <div className="portfolio">
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              className="modal-content glass"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{ padding: '2.5rem', background: '#000', borderRadius: '12px' }}
            >
              <button className="close-modal" onClick={() => setSelectedProject(null)}>
                <X size={24} />
              </button>
              
              <div className="video-container">
                <div className="video-placeholder">
                  <Play size={48} style={{ color: 'var(--accent-primary)' }} />
                  <span style={{ color: '#888', marginTop: '15px' }}>Project Video Preview</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold', fontSize: '0.8rem', textTransform: 'uppercase' }}>{selectedProject.client}</span>
                  <h2 style={{ fontSize: '2.2rem', marginTop: '0.5rem', color: '#fff' }}>{selectedProject.title}</h2>
                </div>
                {selectedProject.link !== "#" && (
                  <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ background: 'var(--accent-primary)', borderColor: 'var(--accent-primary)' }}>
                    Live Demo <ExternalLink size={18} />
                  </a>
                )}
              </div>

              <div style={{ margin: '1.5rem 0', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                {selectedProject.tech.split(',').map(t => (
                  <span key={t} className="glass" style={{ padding: '6px 14px', fontSize: '0.75rem', color: '#fff' }}>{t.trim()}</span>
                ))}
              </div>

              <div style={{ lineHeight: '1.8', color: '#aaa' }}>
                <h4 style={{ color: '#fff', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Technical Breakdown</h4>
                <p>{selectedProject.details}</p>
                
                <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem', background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '8px' }}>
                  <div>
                    <p style={{ fontSize: '0.7rem', color: '#666', textTransform: 'uppercase' }}>Platform</p>
                    <p style={{ color: '#fff', fontSize: '0.9rem' }}>{selectedProject.platform}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.7rem', color: '#666', textTransform: 'uppercase' }}>Stack</p>
                    <p style={{ color: '#fff', fontSize: '0.9rem' }}>{selectedProject.tech.split(',')[0]} + XR</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button 
        className="fab"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
      >
        <Mail />
      </motion.button>

      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass mx-auto mt-4 max-w-[95%] left-1/2 -translate-x-1/2 px-8' : 'py-8 px-12'}`} 
           style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.5s' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }} className="gradient-text">
          PINTU.DEV
        </div>

        <div className="hidden md:flex" style={{ display: 'flex', gap: '2rem' }}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500' }}>
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex gap-4 items-center">
          <a href="/resume.pdf" download className="btn btn-secondary py-2 px-4 text-sm hidden md:flex">
            Resume <Download size={14} />
          </a>
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} style={{ background: 'none', border: 'none', color: 'white' }}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <div style={{ maxWidth: '800px' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span style={{ color: 'var(--accent-primary)', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={16} /> 4.5+ YEARS SPECIALIZED UNITY/XR EXPERIENCE
            </span>
            <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', marginTop: '1rem', marginBottom: '1.5rem', lineHeight: '1.1' }}>
              Turning <span className="gradient-text">Virtual Visions</span> Into Interactive Reality.
            </h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '600px', lineHeight: '1.7' }}>
              Pintu Kumar — Unity & XR Specialist. I architect high-performance solutions for medical therapy, social metaverses, and industrial training using the power of Unity C#.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })} className="btn btn-primary">Our Portfolo <ChevronRight size={18} /></button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills / About */}
      <section id="about" className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Unity <span className="gradient-text">Mastery</span></h2>
            <div style={{ display: 'flex', marginBottom: '2rem', gap: '2rem' }}>
              <div className="glass" style={{ padding: '1.5rem', flex: 1, textAlign: 'center' }}>
                <h4 style={{ color: 'var(--accent-primary)', fontSize: '2rem', marginBottom: '5px' }}>4.8</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Years Total Exp.</p>
              </div>
              <div className="glass" style={{ padding: '1.5rem', flex: 1, textAlign: 'center' }}>
                <h4 style={{ color: 'var(--accent-secondary)', fontSize: '2rem', marginBottom: '5px' }}>3.5+</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Unity/VR Specific</p>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {skills.map((skill, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>{skill.icon} {skill.title}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="skill-bar-container">
                    <motion.div className="skill-bar-fill" initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} transition={{ duration: 1 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Expertise in Unity3D</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
              Nearly **5 years** of professional game development, with **3.5 years exclusively dedicated to Unity and XR**. I've delivered solutions for **Quest 2/3**, **Meta Horizon**, and high-end **Multiplayer VR** environments. I focus on highly performant C# architecture and optimized rendering pipelines.
            </p>
            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <span className="glass" style={{ padding: '8px 15px' }}>Adv. Unity C#</span>
              <span className="glass" style={{ padding: '8px 15px' }}>Photon Fusion</span>
              <span className="glass" style={{ padding: '8px 15px' }}>URP/HDRP</span>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio / Projects Timeline */}
      <section id="projects" className="container">
        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '4rem' }}>Portfolo <span className="gradient-text">Timeline</span></h2>
        
        <div className="project-timeline">
          {projects.map((p, i) => (
            <motion.div key={i} className={`p-timeline-item ${i % 2 === 0 ? 'p-left' : 'p-right'}`} {...fadeIn}>
              <div className="company-tag">{p.client}</div>
              <div className="p-card" onClick={() => setSelectedProject(p)}>
                <h3>{p.title}</h3>
                <ul>
                  <li><strong>Technologies:</strong> {p.tech}</li>
                  <li><strong>Target platform:</strong> {p.platform}</li>
                  <li className="p-desc"><strong>Description:</strong> {p.description}</li>
                </ul>
                <a 
                  href={p.link} 
                  className="p-cta" 
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedProject(p);
                  }}
                >
                  Click Here &rarr;
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="container">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '4rem', textAlign: 'center' }}>Career <span className="gradient-text">Journey</span></h2>
        <div className="timeline">
          {experience.map((item, i) => (
            <motion.div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`} {...fadeIn}>
              <div className="timeline-content glass" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-primary)', fontWeight: 'bold', marginBottom: '10px' }}>
                   <Calendar size={14} /> {item.period}
                </div>
                <h3>{item.role}</h3>
                <p style={{ color: 'var(--accent-secondary)', marginBottom: '1rem' }}>{item.company}</p>
                <p style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container" style={{ textAlign: 'center' }}>
        <div className="glass" style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Hire <span className="gradient-text">Me</span></h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <a href="mailto:pintupk18122000@gmail.com" className="btn btn-secondary"><Mail size={20} /> Email</a>
              <a href="tel:+917667133950" className="btn btn-secondary"><Phone size={20} /> Call</a>
            </div>
            <a href="/resume.pdf" download className="btn btn-primary" style={{ padding: '18px 50px' }}>
              Download Resume <Download size={22} />
            </a>
          </div>
        </div>
      </section>

      <style>{`
        .portfolio { background-color: var(--bg-dark); color: var(--text-main); scroll-behavior: smooth; }
        @media (max-width: 768px) { .hidden { display: none !important; } }
      `}</style>
    </div>
  );
};

export default App;
