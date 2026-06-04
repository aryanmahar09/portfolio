import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaSun,
  FaMoon,
  FaArrowUp,
} from 'react-icons/fa';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const skills = [
  { name: 'Python', percent: 90 },
  { name: 'SQL', percent: 82 },
  { name: 'HTML', percent: 88 },
  { name: 'CSS', percent: 84 },
  { name: 'Problem Solving', percent: 92 },
  { name: 'Communication', percent: 78 },
  { name: 'Team Collaboration', percent: 80 },
];

const internships = [
  {
    company: 'MNIT Jaipur',
    title: 'Railway Booking System',
    timeline: 'Internship Project',
    bullets: [
      'Developed a Railway Booking System using Python.',
      'Improved Python and problem-solving skills.',
      'Delivered real-world project experience on track.',
    ],
  },
  {
    company: 'GRRAS Solutions Pvt. Ltd.',
    title: 'Banking Application',
    timeline: 'Software Development Internship',
    bullets: [
      'Collaborated on a secure banking application.',
      'Enhanced communication and development skills.',
      'Learned teamwork and agile delivery practices.',
    ],
  },
];

const projects = [
  {
    title: 'Fingerprint Door Lock System',
    tech: 'Arduino, Sensors, Embedded Python',
    summary: 'A biometric access solution combining hardware and software for secure entry.',
    image: 'Fingerprint',
  },
  {
    title: 'Railway Booking System',
    tech: 'Python, Database Design, UI',
    summary: 'A full booking flow prototype with scheduling and passenger management.',
    image: 'Railway',
  },
  {
    title: 'Banking Application',
    tech: 'Web UI, Data Handling, Finance Workflows',
    summary: 'A modern banking interface supporting core transaction features.',
    image: 'Banking',
  },
  {
    title: 'AR & VR Seminar Project',
    tech: 'Immersive Experiences, Prototype Design',
    summary: 'An experimental seminar demo exploring interactive spatial computing.',
    image: 'AR/VR',
  },
  {
    title: 'AI-Based Future Project',
    tech: 'AI, Data Science, Research',
    summary: 'A placeholder for an upcoming intelligent automation solution.',
    image: 'AI',
  },
];

const certifications = [
  { title: 'Programming Basics Certification', issuer: 'Online Academy' },
  { title: 'Front-End Development Certification', issuer: 'Learning Platform' },
];

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeSection, setActiveSection] = useState('home');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem('portfolio-theme');
    if (stored === 'light' || stored === 'dark') {
      setTheme(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const scroll = window.scrollY;
      setShowTop(scroll > 650);
      const found = sections.find((section) => {
        const el = document.getElementById(section.id);
        if (!el) return false;
        const top = el.offsetTop - 120;
        return scroll >= top && scroll < top + el.offsetHeight;
      });
      if (found) setActiveSection(found.id);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const heroPhrases = useMemo(
    () => [
      'Aspiring AI & Data Science Engineer',
      'Creative Developer & Tech Enthusiast',
      'Building Intelligent Experiences',
    ],
    [],
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-900/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-sky-600 text-slate-950 shadow-soft">AM</span>
            <span>Aryan Mahar</span>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-sm transition ${activeSection === item.id ? 'text-cyan-300' : 'text-slate-300 hover:text-cyan-300'}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-500/30 bg-slate-900/70 text-slate-200 shadow-soft transition hover:border-cyan-300 hover:text-cyan-300"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <FaSun size={16} /> : <FaMoon size={16} />}
            </button>
          </div>
        </div>
      </header>

      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-20 top-16 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-80 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

        <section id="home" className="relative mx-auto flex min-h-[85vh] max-w-7xl flex-col justify-center px-6 py-16 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.25em] text-cyan-200">
                Future AI & Data Science Engineer
              </p>
              <h1 className="mt-8 max-w-3xl text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
                Hi, I’m <span className="text-cyan-300">Aryan Mahar</span>
              </h1>
              <div className="mt-6 text-2xl font-medium text-slate-300 sm:text-3xl">
                {heroPhrases.map((item, index) => (
                  <motion.p
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 * index, duration: 0.6 }}
                    className="mb-2"
                  >
                    {item}
                  </motion.p>
                ))}
              </div>
              <p className="mt-8 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                I combine creative problem solving with a passion for artificial intelligence, data science, and secure software development. I love building modern systems that are both intelligent and elegant.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a href="#contact" className="inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-cyan-400 to-sky-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-soft transition hover:scale-[1.01]">
                  Contact Me
                </a>
                <a href="#projects" className="inline-flex items-center justify-center rounded-3xl border border-slate-700 bg-slate-900/90 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300">
                  View Projects
                </a>
                <a href="#" className="inline-flex items-center justify-center rounded-3xl border border-slate-700 bg-slate-900/90 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300">
                  Download Resume
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} className="relative mx-auto flex max-w-md flex-col items-center justify-center rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-soft backdrop-blur-xl">
              <div className="absolute -right-8 top-6 h-24 w-24 animate-float rounded-full bg-cyan-400/20 blur-2xl" />
              <div className="absolute -left-8 bottom-6 h-24 w-24 animate-float rounded-full bg-violet-500/20 blur-2xl" />
              <div className="flex h-52 w-52 items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-cyan-500/20 via-slate-900 to-violet-500/20 p-1 shadow-xl">
                <img
                  src="/profile.jpeg"
                  alt="Aryan Mahar profile"
                  className="h-full w-full rounded-[1.75rem] object-cover"
                />
              </div>
              <div className="mt-8 w-full rounded-3xl border border-slate-700/80 bg-slate-950/80 p-6 text-slate-300 shadow-inner shadow-slate-950/20">
                <h2 className="text-xl font-semibold text-white">Quick Profile</h2>
                <p className="mt-3 leading-7 text-slate-400">
                  Creative introvert with a strong commitment to continuous learning and innovation. I love turning concepts into intelligent digital experiences.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {['AI', 'Data Science', 'Cybersecurity', 'Creative Development'].map((item) => (
                    <div key={item} className="rounded-3xl bg-slate-900/70 px-4 py-3 text-sm text-slate-300 shadow-sm shadow-cyan-500/5">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_0.8fr] lg:items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">About Me</span>
              <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">A future-focused developer with a strong AI mindset.</h2>
              <p className="mt-6 max-w-2xl leading-8 text-slate-400">
                I am passionate about artificial intelligence, data science, and cybersecurity. I enjoy crafting creative software solutions that solve real problems while keeping people and systems secure.
              </p>
              <p className="mt-6 max-w-2xl leading-8 text-slate-400">
                Currently pursuing a B.Tech in Computer Science Engineering, I seek growth through practical projects, internships, and emerging technologies. I value work-life balance, continuous learning, and building systems with strong design and usability.
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-soft backdrop-blur-xl">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: 'Role', value: 'CS Engineering Student' },
                  { label: 'Interests', value: 'AI, Data Science, Cybersecurity' },
                  { label: 'Education', value: 'Diploma + B.Tech (2nd Year)' },
                  { label: 'Mindset', value: 'Creative, Curious, Composed' },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl bg-slate-950/70 p-5 transition hover:-translate-y-1 hover:bg-slate-900/80">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
                    <p className="mt-3 font-semibold text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">Skills</span>
              <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Technical and soft skills in one modern toolkit.</h2>
              <p className="mt-6 max-w-2xl leading-8 text-slate-400">
                I blend technical knowledge with communication and collaboration skills to support team-driven innovation and deliver polished software experiences.
              </p>
            </div>
            <div className="grid gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.08, duration: 0.55 }}
                  className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-soft"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
                      <p className="mt-1 text-sm text-slate-400">Proficiency {skill.percent}%</p>
                    </div>
                    <div className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">{skill.percent}%</div>
                  </div>
                  <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500" style={{ width: `${skill.percent}%` }} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_0.9fr] lg:items-start">
            <div>
              <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">Experience</span>
              <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Education & Internship Journey</h2>
              <p className="mt-6 max-w-2xl leading-8 text-slate-400">
                My academic background and practical internships have shaped my engineering discipline and sharpened my ability to deliver meaningful technology solutions.
              </p>
            </div>
            <div className="space-y-10">
              <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-soft">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-3xl bg-cyan-500/10 text-cyan-300 shadow-soft grid place-items-center text-xl">D</div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Diploma</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">Diploma in Computer Science Engineering</h3>
                    <p className="mt-2 text-slate-400">Strong technical foundation in data structures, programming, and engineering principles.</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-soft">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-3xl bg-violet-500/10 text-violet-300 shadow-soft grid place-items-center text-xl">B</div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">B.Tech</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">B.Tech in Computer Science Engineering (2nd Year)</h3>
                    <p className="mt-2 text-slate-400">Expanding knowledge in AI, machine learning, systems, and software development.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-soft">
            <h3 className="text-xl font-semibold text-white">Internship Experience</h3>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {internships.map((item, idx) => (
                <motion.div
                  key={item.company}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: idx * 0.1, duration: 0.45 }}
                  className="rounded-3xl border border-white/10 bg-slate-950/90 p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-400/10 text-cyan-300 text-xl font-bold shadow-soft">{item.company.charAt(0)}</div>
                    <div>
                      <h4 className="text-lg font-semibold text-white">{item.company}</h4>
                      <p className="text-sm text-slate-400">{item.timeline}</p>
                    </div>
                  </div>
                  <p className="mt-5 text-slate-400">{item.title}</p>
                  <ul className="mt-4 space-y-3 text-slate-300">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-sm">
                        <span className="mt-1 inline-block h-2 w-2 rounded-full bg-cyan-300" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">Projects</span>
              <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Projects built for learning, scale, and impact.</h2>
            </div>
            <p className="max-w-2xl text-slate-400">
              A curated collection of hands-on work in embedded systems, booking platforms, banking workflows, immersive experiences, and intelligent automation.
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {projects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/90 shadow-soft"
              >
                <div className="relative overflow-hidden bg-gradient-to-br from-cyan-500/10 via-slate-900 to-violet-500/10 p-8">
                  <div className="h-48 rounded-[1.75rem] bg-slate-900/90 p-8 text-slate-300 shadow-inner shadow-slate-950/50">
                    <div className="flex h-full flex-col justify-between">
                      <span className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">{project.image}</span>
                      <div className="mt-4 text-3xl font-semibold text-white">{project.title}</div>
                      <div className="mt-4 rounded-3xl bg-slate-950/80 px-4 py-3 text-sm text-slate-300">{project.tech}</div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 p-8">
                  <p className="text-slate-400">{project.summary}</p>
                  <div className="flex flex-wrap gap-3">
                    <button className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300">
                      GitHub
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="certifications" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_0.9fr] lg:items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">Certifications</span>
              <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Achievements that reflect continual growth.</h2>
              <p className="mt-6 max-w-2xl leading-8 text-slate-400">
                I have completed recognized certifications that validate my foundation in programming and front-end development.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {certifications.map((cert) => (
                <div key={cert.title} className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-6 shadow-soft transition hover:-translate-y-1">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Certification</p>
                  <h3 className="mt-4 text-xl font-semibold text-white">{cert.title}</h3>
                  <p className="mt-3 text-slate-400">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-950/80 to-slate-900/80 p-10 shadow-soft">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_0.9fr] lg:items-center">
              <div>
                <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">Future Vision</span>
                <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Career Goals</h2>
                <p className="mt-6 leading-8 text-slate-400">
                  I aim to work in the AI and Data Science industry to build intelligent systems that solve complex challenges and deliver meaningful experiences.
                </p>
                <p className="mt-4 leading-8 text-slate-400">
                  My goal is to contribute to innovative technologies with a professional mindset, a love for creative software development, and a focus on secure, scalable solutions.
                </p>
              </div>
              <div className="space-y-4 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8">
                <div className="rounded-3xl bg-slate-900/80 p-5 text-slate-300">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Goal</p>
                  <p className="mt-3 text-lg font-semibold text-white">Build intelligent systems and contribute to AI innovation.</p>
                </div>
                <div className="rounded-3xl bg-slate-900/80 p-5 text-slate-300">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Inspiration</p>
                  <p className="mt-3 text-lg font-semibold text-white">Solve real-world problems with data-driven technologies.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_0.9fr] lg:items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">Contact</span>
              <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Let’s connect and create something impactful.</h2>
              <p className="mt-6 max-w-2xl leading-8 text-slate-400">
                Reach out for internships, mentorship, collaborations, or just to talk about technology, AI, and data science.
              </p>
              <div className="mt-10 grid gap-4">
                {[
                  { icon: <FaGithub />, label: 'GitHub', value: 'https://github.com/aryanmahar09' },
                  { icon: <FaLinkedin />, label: 'LinkedIn', value: 'https://www.linkedin.com/in/aryan-mahar-40331129' },
                  { icon: <FaEnvelope />, label: 'Email', value: 'aryan@example.com' },
                  { icon: <FaInstagram />, label: 'Instagram', value: 'https://github.com/btw._aryan' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-slate-300 shadow-soft">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">{item.icon}</span>
                    <div>
                      <p className="text-sm text-slate-500">{item.label}</p>
                      <p className="font-medium text-white">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-soft backdrop-blur-xl">
              <form className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-sm uppercase tracking-[0.2em] text-slate-400">Name</span>
                    <input type="text" placeholder="Your Name" className="mt-3 w-full rounded-3xl border border-slate-700/80 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20" />
                  </label>
                  <label className="block">
                    <span className="text-sm uppercase tracking-[0.2em] text-slate-400">Email</span>
                    <input type="email" placeholder="you@example.com" className="mt-3 w-full rounded-3xl border border-slate-700/80 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20" />
                  </label>
                </div>
                <label className="block">
                  <span className="text-sm uppercase tracking-[0.2em] text-slate-400">Message</span>
                  <textarea rows={5} placeholder="Write your message..." className="mt-3 w-full rounded-3xl border border-slate-700/80 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20" />
                </label>
                <button type="submit" className="inline-flex w-full items-center justify-center rounded-3xl bg-gradient-to-r from-cyan-400 to-sky-500 px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-soft transition hover:scale-[1.01]">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 bg-slate-950/70 px-6 py-8 text-slate-400 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Quick Links</p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-300">
                {navItems.map((item) => (
                  <a key={item.id} href={`#${item.id}`} className="transition hover:text-cyan-300">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <a href="https://github.com/aryanmahar09" className="transition hover:text-cyan-300" aria-label="GitHub"><FaGithub /></a>
              <a href="https://www.linkedin.com/in/aryan-mahar-40331129" className="transition hover:text-cyan-300" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href="https://github.com/btw._aryan" className="transition hover:text-cyan-300" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" className="transition hover:text-cyan-300" aria-label="Email"><FaEnvelope /></a>
            </div>
          </div>
          <p className="mt-8 text-center text-sm text-slate-500">© 2026 Aryan Mahar. All Rights Reserved.</p>
        </footer>
      </main>

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-cyan-400 text-slate-950 shadow-soft transition hover:scale-105"
          aria-label="Back to top"
        >
          <FaArrowUp />
        </button>
      )}
    </div>
  );
}

export default App;
