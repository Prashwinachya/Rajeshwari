import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Code2, Sparkles, Heart, Zap, Star, BookOpen, Target, Award, Home, User, Briefcase, Wrench, Mail, MapPin, GraduationCap, Trophy, BadgeCheck } from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from './useScrollAnimation';

/* ━━━ Button ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
const MagneticButton = ({ children, onClick, className = '', primary = false }) => {
  return (
    <motion.button
      onClick={onClick}
      className={`relative px-8 py-3.5 rounded-lg font-semibold transition-all duration-300 overflow-hidden cursor-pointer ${primary
        ? 'bg-gray-900 text-white hover:bg-gray-800 shadow-soft hover:shadow-soft-md'
        : 'border border-gray-300 text-gray-700 hover:border-accent hover:text-accent hover:shadow-accent-sm'
        } ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </motion.button>
  );
};

/* ━━━ Project Card ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
const ProjectCard = ({ project, index, isVisible }) => {
  const isFeatured = index === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className={`group relative bg-white rounded-2xl p-0 overflow-hidden border transition-all duration-500 shadow-soft hover:shadow-soft-lg ${isFeatured
        ? 'border-accent/25'
        : 'border-gray-100 hover:border-accent/20'
        }`}
    >
      <div className="relative">
        {/* Card header */}
        <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
          {/* Subtle pattern */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.3)_1px,transparent_1px)] bg-[size:20px_20px]" />

          {isFeatured && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: index * 0.15 + 0.1 }}
              className="absolute top-4 right-4 bg-white text-accent text-xs font-bold px-3 py-1 rounded-full shadow-soft"
            >
              ✦ FEATURED
            </motion.div>
          )}

          <motion.div
            initial={{ scale: 0 }}
            animate={isVisible ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 + 0.2 }}
            className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 border border-white/20"
          >
            <Sparkles className="w-7 h-7 text-white/90" />
          </motion.div>
        </div>

        {/* Card body */}
        <div className="p-8">
          <h3 className="text-2xl font-bold font-display mb-3 text-gray-900 group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>

          <p className="text-sm font-semibold text-accent-dark mb-4">{project.timeline}</p>

          <ul className="space-y-2 mb-6">
            {project.details.map((detail, i) => (
              <li key={i} className="text-gray-500 text-sm leading-relaxed flex gap-2">
                <span className="text-accent mt-1">•</span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-semibold text-gray-600 bg-gray-50 border border-gray-100 rounded-full px-4 py-2 transition-all duration-300 hover:bg-accent/5 hover:text-accent hover:border-accent/20 hover:scale-105"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/* ━━━ Skills Card ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
const categoryAccents = {
  Languages: { icon: '💻' },
  'Developer Tools': { icon: '🛠️' },
  'Technologies / Frameworks': { icon: '⚙️' },
  'Soft Skills': { icon: '🤝' },
};

const SkillsCard = ({ skillGroup, index, isVisible }) => {
  const accent = categoryAccents[skillGroup.category] || { icon: '📦' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -3 }}
      className="bg-white rounded-2xl p-8 border border-gray-100 shadow-soft hover:shadow-soft-lg hover:border-accent/15 transition-all duration-500"
    >
      <h3 className="text-xl font-bold font-display mb-6 pb-4 border-b border-gray-100 flex items-center gap-3 text-gray-900">
        <span className="text-lg">{accent.icon}</span>
        {skillGroup.category}
      </h3>
      <ul className="space-y-3">
        {skillGroup.items.map((skill) => (
          <li
            key={skill}
            className="text-gray-600 font-medium flex items-center gap-3 hover:text-gray-900 transition-colors duration-300 group/skill"
          >
            <span className="w-2 h-2 bg-accent rounded-full transition-all duration-300 group-hover/skill:scale-150" />
            {skill}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

/* ━━━ Section Heading ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
const SectionHeading = ({ title, subtitle, isVisible }) => (
  <div className="text-center mb-16">
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="text-4xl md:text-5xl font-bold font-display mb-4 text-gray-900"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-gray-500 text-lg max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
/* ━━━ MAIN PORTFOLIO COMPONENT ━━━━━━━━━━━━━━━━━━━━━━ */
/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isNavScrolled, setIsNavScrolled] = useState(false);
  const { scrollY } = useScroll();

  const [aboutRef, isAboutVisible] = useScrollAnimation();
  const [experienceRef, isExperienceVisible] = useScrollAnimation();
  const [projectsRef, isProjectsVisible] = useScrollAnimation();
  const [skillsRef, isSkillsVisible] = useScrollAnimation();
  const [contactRef, isContactVisible] = useScrollAnimation();

  const progressX = useTransform(scrollY, [0, 3000], [0, 1]);

  useEffect(() => {
    let frameId = null;
    let lastScrolled = null;

    const onScroll = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        const nextScrolled = window.scrollY > 80;
        if (nextScrolled !== lastScrolled) {
          lastScrolled = nextScrolled;
          setIsNavScrolled(nextScrolled);
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const projects = [
    {
      title: "Knee Cap Fracture Detection System",
      timeline: "Present",
      details: [
        "Designed to extract the knee cap region from knee X-ray images and pre-process it for analysis.",
        "Implemented a soft-voting ensemble classifier that achieved 91.5% accuracy and 0.95 ROC-AUC, outperforming individual models.",
        "Performed model evaluation using Accuracy, Precision, Recall, F1-Score, and ROC-AUC metrics."
      ],
      color: "from-accent-500 to-accent-700",
      tags: ["Python", "OpenCV", "Scikit-learn"]
    },
    {
      title: "Voice-First Telemedicine System",
      timeline: "December 2025",
      details: [
        "Designed and implemented a telemedicine system for rural villages.",
        "Speech-to-Text APIs to improve accessible rural healthcare communication and secure patient records.",
        "Built AI chatbot, appointment, queue, and telehealth workflows with accessible patient records."
      ],
      color: "from-accent-500 to-accent-700",
      tags: ["Figma", "Node.js", "Express.js", "MongoDB"]
    },
    {
      title: "Interactive Animated Web Page",
      timeline: "October 2025",
      details: [
        "Developed a responsive and interactive webpage using HTML, CSS, and JavaScript.",
        "Implemented animated image transitions, fade effects, and dynamic user interface interactions to enhance user experience."
      ],
      color: "from-accent-500 to-accent-700",
      tags: ["HTML", "CSS", "JavaScript"]
    }
  ];

  const skills = [
    { category: "Languages", items: ["Python", "HTML", "CSS", "SQL", "REST APIs"] },
    { category: "Developer Tools", items: ["VS Code", "GitHub"] },
    { category: "Technologies / Frameworks", items: ["Express.js", "Node.js", "MySQL"] },
    { category: "Soft Skills", items: ["Administration", "Leadership", "Partnership", "Effective Communication", "Creative Thinking"] }
  ];

  const experience = [
    { title: "Intern at NuESG", period: "Since August", detail: null }
  ];

  const leadership = [
    { title: "Toastmasters Leadership and Communication Journey", period: "Present", detail: "Port Town Advanced Toast Masters, Mangalore" }
  ];

  const education = [
    {
      title: "Sahyadri College of Engineering and Management",
      period: "2023 - 2027",
      detail: "Bachelor of Engineering in Information Science",
      location: "Mangalore, Karnataka"
    },
    {
      title: "Reva PU College",
      period: "2021 - 2023",
      detail: "Pre-University Education - Science (PCMB)",
      location: "Bangalore, Karnataka"
    }
  ];

  const certifications = [
    { title: "Cyber Security Foundation Certification", detail: "SpringBoard, Online", period: "Feb 2026" },
    { title: "Programming For Data Science", detail: "Coursera, Online", period: "Nov 2025" }
  ];

  const resumeGroups = [
    { title: "Experience", icon: Briefcase, entries: experience },
    { title: "Organization & Leadership", icon: Trophy, entries: leadership },
    { title: "Education", icon: GraduationCap, entries: education },
    { title: "Certifications", icon: BadgeCheck, entries: certifications }
  ];

  const scrollToSection = (id) => {
    setActiveSection(id);
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-accent-50 text-gray-900 overflow-x-hidden font-sans">
      {/* ━━━ NAVIGATION ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 w-full z-50"
      >
        {/* Scroll progress bar */}
        <motion.div
          className="absolute top-0 left-0 z-[60] h-[2px] bg-gradient-to-r from-accent via-accent-light to-gray-900 origin-left"
          style={{ scaleX: progressX }}
        />

        <div
          className={
            'w-full border-b transition-all duration-300 ease-out ' +
            (isNavScrolled
              ? 'bg-white/95 border-accent/25'
              : 'bg-white/70 border-gray-200/60')
          }
          style={{
            boxShadow: isNavScrolled
              ? '0 8px 24px -12px rgba(184, 86, 121, 0.18), 0 4px 12px -6px rgba(74, 38, 51, 0.05)'
              : '0 0px 0px rgba(0,0,0,0)',
          }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div
              className="flex justify-between items-center w-full transition-all duration-300 ease-out"
              style={{ height: isNavScrolled ? '56px' : '64px' }}
            >
              {/* ━━━ LOGO ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
              <motion.button
                onClick={() => scrollToSection('home')}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 cursor-pointer group"
              >
                  {/* Monogram */}
                <motion.div
                  className="relative w-10 h-10 flex items-center justify-center"
                >
                    <div className="w-10 h-10 rounded-full bg-accent-200 flex items-center justify-center border border-accent-300">
                      <span className="text-accent-800 font-black font-display text-lg tracking-tight select-none">R</span>
                    </div>
                </motion.div>

                {/* Name text */}
                <div className="flex flex-col items-start leading-none">
                  <span className="font-black font-display tracking-wide text-base md:text-lg text-gray-900 group-hover:text-accent-dark transition-colors duration-300">
                    Rajeshwari Shetty
                  </span>
                  <span className="hidden sm:block text-[10px] uppercase tracking-[0.18em] text-gray-400 font-semibold mt-1 group-hover:text-accent transition-colors duration-300">
                    Information Science Engineering Student
                  </span>
                </div>
              </motion.button>

              {/* ━━━ DESKTOP NAV LINKS ━━━━━━━━━━━━━━━ */}
              <div className="hidden md:flex items-center gap-1">
                {[
                  { id: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
                  { id: 'about', label: 'About', icon: <User className="w-4 h-4" /> },
                  { id: 'experience', label: 'Experience', icon: <Briefcase className="w-4 h-4" /> },
                  { id: 'projects', label: 'Projects', icon: <Code2 className="w-4 h-4" /> },
                  { id: 'skills', label: 'Skills', icon: <Wrench className="w-4 h-4" /> },
                  { id: 'contact', label: 'Contact', icon: <Mail className="w-4 h-4" /> },
                ].map((item, idx) => (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    initial={{ opacity: 0, y: -18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.3 + idx * 0.06 }}
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 0, scale: 0.97 }}
                    className={`relative group px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${activeSection === item.id
                      ? 'bg-gradient-to-r from-accent to-accent-dark text-white shadow-md shadow-accent/30'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/70'
                      }`}
                  >
                    <span className={activeSection === item.id ? 'text-white' : 'text-gray-400 group-hover:text-accent transition-colors duration-300'}>
                      {item.icon}
                    </span>
                    {item.label}

                    {/* Tooltip indicator dot on hover (inactive only) */}
                    {activeSection !== item.id && (
                      <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent scale-0 group-hover:scale-100 transition-transform duration-300" />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* ━━━ RIGHT SIDE: CTA + MOBILE TOGGLE ━━━ */}
              <div className="flex items-center gap-3">

                {/* Mobile menu toggle */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="md:hidden relative w-10 h-10 rounded-xl flex items-center justify-center text-gray-700 hover:text-gray-900 hover:bg-gray-100 cursor-pointer transition-colors overflow-hidden group"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/8 group-hover:to-accent/0 transition-all duration-300" />
                  <div className="relative">
                    {isMenuOpen ? <X size={22} strokeWidth={2.4} /> : <Menu size={22} strokeWidth={2.4} />}
                  </div>
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* ━━━ MOBILE MENU ━━━━━━━━━━━━━━━━━━━━━━━ */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -12, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden px-4 sm:px-6 pb-4"
            >
              <div className="rounded-3xl overflow-hidden border border-accent/15 shadow-xl shadow-gray-900/5 bg-white">
                <div className="p-3 space-y-1">
                  {[
                    { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
                    { id: 'about', label: 'About', icon: <User className="w-5 h-5" /> },
                    { id: 'experience', label: 'Experience', icon: <Briefcase className="w-5 h-5" /> },
                    { id: 'projects', label: 'Projects', icon: <Code2 className="w-5 h-5" /> },
                    { id: 'skills', label: 'Skills', icon: <Wrench className="w-5 h-5" /> },
                    { id: 'contact', label: 'Contact', icon: <Mail className="w-5 h-5" /> },
                  ].map((item, idx) => (
                    <motion.button
                      key={item.id}
                      onClick={() => { scrollToSection(item.id); setIsMenuOpen(false); }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ delay: idx * 0.05, duration: 0.3 }}
                      whileHover={{ x: 6 }}
                      className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-left transition-all duration-200 group ${activeSection === item.id
                        ? 'bg-gradient-to-r from-accent to-accent-dark text-white shadow-accent-md'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                        }`}
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-sm ${activeSection === item.id
                        ? 'bg-white/18 text-white'
                        : 'bg-accent/8 text-accent-dark group-hover:bg-accent/15 transition-colors'
                        }`}>
                        {item.icon}
                      </div>
                      <span className="font-bold capitalize tracking-tight">{item.label}</span>
                      {activeSection === item.id && (
                        <motion.span
                          className="ml-auto flex items-center gap-1 text-xs font-semibold"
                          initial={{ opacity: 0, x: -4 }}
                          animate={{ opacity: 1, x: 0 }}
                        >
                          Active
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        </motion.span>
                      )}
                    </motion.button>
                  ))}
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ━━━ HERO SECTION ━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <motion.section
        id="home"
        className="min-h-screen flex items-center justify-center pt-16 px-6 lg:px-12 relative overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-6xl mx-auto text-left relative z-10 w-full"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 inline-flex items-center gap-2"
          >
            <span className="text-sm font-medium text-accent tracking-widest px-5 py-2.5 bg-accent/5 rounded-full border border-accent/15">
              Information Science Engineering Student • Mangalore, Karnataka
            </span>
          </motion.div>

          {/* Hero headline */}
          <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold font-display mb-8 leading-[1.1]">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="block text-gray-400 font-light"
            >
              Hi, I'm
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="block text-gray-900"
            >
              Rajeshwari <span className="font-black">Shetty.</span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="block text-accent text-glow-accent"
            >
              Engineering student creating impactful solutions.
            </motion.span>
          </h1>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            {['Web Development', 'Machine Learning', 'Database Systems', 'Project Management', 'Team Leadership'].map((tag, idx) => (
              <motion.span
                key={idx}
                whileHover={{ scale: 1.1, y: -3 }}
                className="text-xs font-medium text-gray-500 bg-gray-50 rounded-full px-4 py-2 border border-gray-100 hover:border-accent/20 hover:text-accent transition-all duration-300"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex gap-4 flex-wrap"
          >
            <MagneticButton primary onClick={() => scrollToSection('projects')}>
              Explore Work
              <ChevronDown size={16} />
            </MagneticButton>
            <MagneticButton onClick={() => scrollToSection('contact')}>
              Get In Touch
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <div
          aria-hidden="true"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-6 h-10 rounded-full border-2 border-gray-300 flex justify-center"
        >
          <div className="w-1.5 h-3 bg-accent rounded-full mt-2" />
        </div>
      </motion.section>

      {/* ━━━ ABOUT SECTION ━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section
        id="about"
        ref={aboutRef}
        className="min-h-screen py-24 px-6 lg:px-12 flex items-center relative overflow-hidden bg-gray-50/50"
      >
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          {/* Section Heading - Orange/Black theme */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isAboutVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <span className="px-5 py-2 rounded-full text-sm font-semibold border border-white/60 shadow-lg bg-accent/5 text-accent-dark">
                <Sparkles className="w-4 h-4 inline mr-2 text-accent" />
                Get To Know Me
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isAboutVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-6xl lg:text-7xl font-black font-display mb-6 leading-tight"
            >
              <span className="text-accent-800">About Me</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isAboutVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl max-w-3xl mx-auto text-gray-600"
            >
              Interested in web development, machine learning, database systems, project management, and team leadership.
            </motion.p>
          </div>

          {/* Stats row - Orange theme */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isAboutVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-14"
          >
            {[
              { label: 'Projects', value: '3', icon: <Code2 className="w-5 h-5" />, grad: 'from-accent-600 to-accent-700' },
              { label: 'Education', value: '2', icon: <BookOpen className="w-5 h-5" />, grad: 'from-accent-700 to-accent-800' },
              { label: 'Certifications', value: '2', icon: <Award className="w-5 h-5" />, grad: 'from-accent-600 to-accent-800' },
              { label: 'Location', value: 'Mangalore', icon: <MapPin className="w-5 h-5" />, grad: 'from-accent-500 to-accent-700' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={isAboutVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.35, delay: 0.08 + i * 0.06, ease: 'easeOut' }}
                whileHover={{ y: -3 }}
                className="relative group"
              >
                <div className="relative rounded-2xl p-5 md:p-6 border border-gray-200/60 shadow-soft hover:shadow-soft-lg transition-all duration-300 group-hover:border-accent/30 bg-white">
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${stat.grad} flex items-center justify-center mb-3 md:mb-4 shadow-md text-white`}>
                    {stat.icon}
                  </div>
                  <div className="text-3xl md:text-4xl font-black font-display text-gray-900 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Left: Bio Card - Orange theme gradient border */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isAboutVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
              whileHover={{ y: -3 }}
              className="lg:col-span-3 relative rounded-3xl overflow-hidden"
            >
              {/* Orange/Black gradient border */}
              <div className="absolute inset-0 rounded-3xl p-[2px] bg-gradient-to-br from-accent via-gray-800 to-accent-light shadow-accent-md">
                <div className="w-full h-full rounded-[22px] bg-white p-8 md:p-10 relative">
                  {/* Floating decorative badges */}
                  <div
                    className="absolute -top-4 -right-4 px-4 py-2 rounded-full text-white text-xs font-bold shadow-accent-md"
                    style={{ background: 'linear-gradient(135deg, #b85679 0%, #8b3c5a 100%)' }}
                  >
                    <Heart className="w-3 h-3 inline mr-1 fill-accent" />
                    Teamwork • Innovation • Growth
                  </div>

                  <div className="mb-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border border-accent/20 bg-accent/5">
                      <span className="w-2 h-2 rounded-full bg-accent" />
                      <span className="text-sm font-semibold text-accent-dark">Committed to continuous growth</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-black font-display mb-4">
                      <span className="text-gray-900">
                        Hey, I'm Rajeshwari Shetty! 👋
                      </span>
                    </h3>
                  </div>

                  <div className="space-y-5">
                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                      Motivated engineering student with experience in web development, machine learning, and database systems, coupled with a keen interest in project management and team leadership. Strong communicator with proven abilities in collaboration, time management, and problem-solving through academic projects and extracurricular activities. Committed to delivering impactful solutions while fostering teamwork, innovation, and continuous growth.
                    </p>
                  </div>

                  {/* Bottom signature accent */}
                  <div className="mt-8 pt-6 border-t border-gray-200 flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-2">
                      {[Star, Heart, Zap, Award].map((Icon, i) => (
                        <motion.div
                          key={i}
                          whileHover={{ scale: 1.3, rotate: 15 }}
                          className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer bg-gray-50 border border-gray-100 text-accent hover:text-accent-dark hover:bg-accent/5 hover:border-accent/20 transition-all"
                        >
                          <Icon className="w-4 h-4" />
                        </motion.div>
                      ))}
                    </div>
                    <MagneticButton className="text-sm py-2.5 px-5" primary onClick={() => scrollToSection('contact')}>
                      Let's Connect
                      <ChevronDown className="w-4 h-4 -rotate-90" />
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Info Cards - Orange theme */}
            <div className="lg:col-span-2 space-y-5">
              {/* Education Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={isAboutVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.4, delay: 0.25, ease: 'easeOut' }}
                whileHover={{ y: -3 }}
                className="relative group rounded-2xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/15 via-gray-900/5 to-accent-light/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative p-6 rounded-2xl bg-white border border-gray-200/60 shadow-soft group-hover:shadow-soft-lg group-hover:border-accent/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center shadow-soft-md"
                      style={{ background: 'linear-gradient(135deg, #ad4f71 0%, #8b3c5a 100%)' }}
                    >
                      <BookOpen className="w-7 h-7 text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-xl font-black font-display mb-2 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-accent-dark">
                        Education
                      </h3>
                      <p className="text-gray-800 font-bold mb-1">Bachelor of Engineering in Information Science</p>
                      <p className="text-gray-500 text-sm mb-3">Sahyadri College of Engineering and Management</p>
                      <div className="flex gap-2 flex-wrap">
                        {['2023 - 2027', 'Mangalore, Karnataka'].map((tag, i) => (
                          <span key={i} className="text-xs font-semibold px-3 py-1 rounded-full border"
                            style={{
                              background: i === 1 ? 'rgba(184, 86, 121, 0.04)' : 'rgba(229, 160, 186, 0.12)',
                              color: i === 1 ? '#59454d' : '#8b3c5a',
                              borderColor: i === 1 ? 'rgba(184, 86, 121, 0.1)' : 'rgba(184, 86, 121, 0.2)'
                            }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Interests Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={isAboutVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.4, delay: 0.35, ease: 'easeOut' }}
                whileHover={{ y: -3 }}
                className="relative group rounded-2xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900/8 via-accent/10 to-gray-800/8 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative p-6 rounded-2xl bg-white border border-gray-200/60 shadow-soft group-hover:shadow-soft-lg group-hover:border-accent/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center shadow-soft-md"
                      style={{ background: 'linear-gradient(135deg, #ad4f71 0%, #8b3c5a 100%)' }}
                    >
                      <Target className="w-7 h-7 text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-xl font-black font-display mb-3 text-gray-900">
                        Areas of Interest
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { name: 'Web Development', color: 'from-accent-700 to-accent-800' },
                          { name: 'Machine Learning', color: 'from-accent-700 to-accent-800' },
                          { name: 'Database Systems', color: 'from-accent-700 to-accent-800' },
                          { name: 'Project Management', color: 'from-accent-700 to-accent-800' },
                          { name: 'Team Leadership', color: 'from-accent-700 to-accent-800' }
                        ].map((tag, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isAboutVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                            transition={{ duration: 0.4, delay: 0.8 + i * 0.08 }}
                            whileHover={{ scale: 1.15, y: -3 }}
                            className={`text-xs font-bold px-4 py-2 rounded-full text-white shadow-md cursor-pointer bg-gradient-to-r ${tag.color}`}
                          >
                            {tag.name}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Motivation Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={isAboutVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.4, delay: 0.45, ease: 'easeOut' }}
                whileHover={{ y: -3 }}
                className="relative group rounded-2xl overflow-hidden"
              >
                <div className="absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-br from-accent via-gray-900 to-accent-light opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-full h-full rounded-[22px] bg-white" />
                </div>
                <div className="relative p-6 rounded-2xl bg-white border border-gray-200/60 shadow-soft group-hover:shadow-soft-lg group-hover:border-accent/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ scale: 1.15 }}
                      className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center shadow-soft-md"
                      style={{ background: 'linear-gradient(135deg, #ad4f71 0%, #8b3c5a 100%)' }}
                    >
                      <Zap className="w-7 h-7 text-white fill-white" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-xl font-black font-display mb-3 bg-clip-text text-transparent bg-gradient-to-r from-accent-dark via-gray-900 to-accent">
                        What Drives Me
                      </h3>
                      <p className="text-gray-700 leading-relaxed font-medium">
                        Collaboration, time management, and problem-solving support my commitment to impactful solutions, teamwork, innovation, and continuous growth.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ EXPERIENCE & EDUCATION SECTION ━━━━━━━━━ */}
      <section
        id="experience"
        ref={experienceRef}
        className="py-24 px-6 lg:px-12 flex items-center relative bg-gray-50/50"
      >
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
        <div className="max-w-6xl mx-auto w-full">
          <SectionHeading
            title="Experience & Background"
            subtitle="Professional experience, leadership, education, and certifications."
            isVisible={isExperienceVisible}
          />
          <div className="grid md:grid-cols-2 gap-8">
            {resumeGroups.map((group, groupIndex) => {
              const Icon = group.icon;
              return (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isExperienceVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                  transition={{ duration: 0.6, delay: groupIndex * 0.12 }}
                  className="bg-white rounded-2xl p-8 border border-gray-100 shadow-soft hover:shadow-soft-lg transition-all duration-500"
                >
                  <h3 className="text-xl font-bold font-display mb-6 pb-4 border-b border-gray-100 flex items-center gap-3 text-gray-900">
                    <Icon className="w-5 h-5 text-accent" />
                    {group.title}
                  </h3>
                  <div className="space-y-6">
                    {group.entries.map((entry) => (
                      <div key={entry.title}>
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h4 className="font-bold text-gray-800">{entry.title}</h4>
                          <span className="text-sm font-semibold text-accent-dark">{entry.period}</span>
                        </div>
                        {entry.detail && <p className="mt-1 text-gray-600 text-sm">{entry.detail}</p>}
                        {entry.location && (
                          <p className="mt-1 text-gray-500 text-sm flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {entry.location}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ━━━ PROJECTS SECTION ━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section
        id="projects"
        ref={projectsRef}
        className="min-h-screen py-24 px-6 lg:px-12 flex items-center relative"
      >
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

        <div className="max-w-6xl mx-auto w-full">
          <SectionHeading
            title="Featured Projects"
            subtitle="Selected academic and personal projects."
            isVisible={isProjectsVisible}
          />

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                project={project}
                index={index}
                isVisible={isProjectsVisible}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ SKILLS SECTION ━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section
        id="skills"
        ref={skillsRef}
        className="min-h-screen py-24 px-6 lg:px-12 flex items-center relative bg-gray-50/50"
      >
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

        <div className="max-w-6xl mx-auto w-full">
          <SectionHeading
            title="Skills & Expertise"
            subtitle="Technical and interpersonal skills."
            isVisible={isSkillsVisible}
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skillGroup, index) => (
              <SkillsCard
                key={index}
                skillGroup={skillGroup}
                index={index}
                isVisible={isSkillsVisible}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ CONTACT SECTION ━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section
        id="contact"
        ref={contactRef}
        className="min-h-screen py-24 px-6 lg:px-12 flex items-center relative"
      >
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

        <div className="max-w-6xl mx-auto w-full text-center">
          <SectionHeading
            title="Let's Connect"
            subtitle="Mangalore, Karnataka, India, 575007"
            isVisible={isContactVisible}
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isContactVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-2xl p-12 border border-gray-100 shadow-soft hover:shadow-soft-lg transition-all duration-500 relative overflow-hidden"
          >
            {/* Subtle accent glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.02] via-transparent to-gray-50/50 pointer-events-none" />

            <div className="relative z-10">
              <h3 className="text-2xl font-bold font-display mb-8 text-gray-900">
                Let's Build Something <span className="text-accent">Amazing</span> Together
              </h3>

              <div className="flex gap-4 justify-center flex-wrap">
                <motion.a
                  href="https://www.linkedin.com/in/rajeshwari-shetty-a67426288/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 shadow-soft hover:shadow-soft-md transition-all duration-300"
                >
                  LinkedIn
                </motion.a>
                <motion.a
                  href="mailto:rajeshwarishetty48@gmail.com"
                  whileHover={{ scale: 1.05, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-accent text-white rounded-lg font-semibold hover:bg-accent-dark shadow-accent-sm hover:shadow-accent-md transition-all duration-300"

                >
                  rajeshwarishetty48@gmail.com
                </motion.a>
                <motion.a
                  href="tel:+919448455257"
                  whileHover={{ scale: 1.05, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-accent hover:text-accent hover:shadow-accent-sm transition-all duration-300"
                >
                  +91-9448455257
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ━━━ FOOTER ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <footer className="border-t border-gray-100 py-8 px-6 lg:px-12 bg-gray-50/50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400 text-sm mb-4">
            © {new Date().getFullYear()} Rajeshwari Shetty. All rights reserved.
          </p>
          <div className="flex gap-6 justify-center">
            <a
              href="https://www.linkedin.com/in/rajeshwari-shetty-a67426288/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-accent transition-colors duration-300 font-semibold"
            >
              LinkedIn
            </a>
            <a
              href="mailto:rajeshwarishetty48@gmail.com"
              className="text-gray-400 hover:text-accent transition-colors duration-300 font-semibold"
            >
              Email
            </a>
            <a
              href="tel:+919448455257"
              className="text-gray-400 hover:text-accent transition-colors duration-300 font-semibold"
            >
              Phone
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
