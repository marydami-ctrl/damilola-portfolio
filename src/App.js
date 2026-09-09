import React, { useState } from 'react';

const experiences = [
  {
    company: 'Radius', role: 'Mobile Developer (Flutter Intern)', period: 'March 2026 – July 2026', context: 'Placed via TheTechSpace Ltd · Fintech mobile app',
    highlights: [
      'Delivered dark-mode theming across onboarding, authentication, dashboard, wallets, profile, homepage, and community modules ahead of release.',
      'Built production UI for customizable home-screen quick actions and implemented transaction search, filtering, and a bank-transfer delivery method.',
      'Designed a Global Scholarships & Opportunities board with category filters, refined transfer flows, and resolved null-safety, deep-link, validation, and integration bugs.',
    ],
  },
  {
    company: 'RevoltTrans Company', role: 'Junior Frontend Mobile Engineer (Flutter)', period: 'August 2025 – January 2026',
    highlights: [
      'Built and maintained cross-platform mobile features in Flutter from provided designs.',
      'Integrated REST APIs for dynamic data, supported navigation and authentication flows, and debugged Android UI and performance issues.',
    ],
  },
];

const skills = [
  ['📱', 'Flutter & Dart', 'Cross-platform mobile development, navigation, theming, and UI implementation.', 'bg-blue-100'],
  ['🔌', 'REST APIs', 'JSON integration and dynamic data display for mobile applications.', 'bg-violet-100'],
  ['🧭', 'Mobile UX', 'Responsive screens, authentication flows, state management, and local storage.', 'bg-pink-100'],
  ['⚛️', 'React', 'Foundational experience building interactive web interfaces.', 'bg-cyan-100'],
  ['🎨', 'HTML, CSS & JavaScript', 'Semantic, responsive front-end development.', 'bg-orange-100'],
  ['🐙', 'Git & GitHub', 'Version control and collaborative delivery in sprint-based teams.', 'bg-gray-100'],
];

const projects = [
  { icon: '💊', label: 'Flutter Mobile App', title: 'PharmaCart Lite', tone: 'from-teal-100 to-green-200', labelTone: 'text-green-700', description: 'A Flutter mobile app for pharmaceutical product ordering, with product listing, cart management, image upload, and clean local-data architecture.', tags: ['Flutter', 'Dart'], source: 'https://github.com/marydami-ctrl/pharmacart-flutter' },
  { icon: '🛍️', label: 'E-Commerce Platform', title: 'Cloth E-Commerce', tone: 'from-purple-100 to-purple-200', labelTone: 'text-purple-600', description: 'A responsive clothing e-commerce web application featuring product listings and a clean, user-focused interface.', tags: ['HTML', 'CSS', 'JavaScript'], live: 'https://marydami-ctrl.github.io/cloth/', source: 'https://github.com/marydami-ctrl/cloth-ecommerce' },
  { icon: '🎵', label: 'Business Website', title: 'Audiliano.ng', tone: 'from-pink-100 to-purple-200', labelTone: 'text-purple-600', description: 'A responsive business website built to showcase services with an optimized layout and straightforward navigation.', tags: ['HTML', 'CSS', 'JavaScript'], live: 'https://marydami-ctrl.github.io/Audiliano.ng/', source: 'https://github.com/marydami-ctrl/Audiliano.ng' },
];

function SectionHeading({ title, subtitle }) {
  return <div className="mb-12 text-center"><h2 className="mb-3 text-3xl font-bold md:text-4xl">{title}</h2><p className="text-lg text-gray-600">{subtitle}</p></div>;
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };
  const navItems = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <nav className="fixed top-0 z-50 w-full bg-white shadow-sm">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between py-4">
            <button onClick={() => scrollToSection('home')} className="text-xl font-bold" aria-label="Go to home">Damilola Mary</button>
            <div className="hidden items-center gap-6 md:flex">{navItems.map((item) => <button key={item} onClick={() => scrollToSection(item.toLowerCase())} className="text-gray-600 transition-colors hover:text-purple-600">{item}</button>)}</div>
            <button className="md:hidden" onClick={() => setIsMenuOpen((open) => !open)} aria-expanded={isMenuOpen} aria-controls="mobile-menu" aria-label="Toggle navigation menu"><span className="text-2xl">{isMenuOpen ? '×' : '☰'}</span></button>
          </div>
          {isMenuOpen && <div id="mobile-menu" className="border-t pb-3 md:hidden">{navItems.map((item) => <button key={item} onClick={() => scrollToSection(item.toLowerCase())} className="block w-full py-2 text-left text-gray-600 hover:text-purple-600">{item}</button>)}</div>}
        </div>
      </nav>
      <main>
        <section id="home" className="flex min-h-screen scroll-mt-24 items-center justify-center px-4 pt-20"><div className="mx-auto max-w-4xl text-center"><p className="mb-4 font-medium text-purple-600">Mobile Developer · Flutter</p><h1 className="mb-6 text-4xl font-bold md:text-6xl">Hi, I&apos;m <span className="text-purple-600">Damilola Mary</span></h1><p className="mb-8 text-lg leading-relaxed text-gray-600 md:text-xl">I build polished, reliable cross-platform mobile applications with Flutter and Dart—from thoughtful interfaces to API-powered production features.</p><div className="flex flex-col justify-center gap-4 sm:flex-row"><button onClick={() => scrollToSection('experience')} className="rounded-lg bg-purple-600 px-8 py-3 font-medium text-white transition-colors hover:bg-purple-700">View Experience</button><button onClick={() => scrollToSection('contact')} className="rounded-lg border-2 border-purple-600 px-8 py-3 font-medium text-purple-600 transition-colors hover:bg-purple-600 hover:text-white">Get In Touch</button></div></div></section>

        <section id="about" className="scroll-mt-24 bg-white px-4 py-20"><div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2"><div className="relative mx-auto"><img src="/images/profile-photo.jpg" alt="Damilola Mary" className="h-72 w-72 rounded-2xl object-cover shadow-lg md:h-80 md:w-80" /><div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-purple-600 opacity-10" /></div><div><p className="mb-2 font-medium text-purple-600">About me</p><h2 className="mb-5 text-3xl font-bold md:text-4xl">Building useful mobile experiences</h2><p className="mb-4 text-lg leading-relaxed text-gray-600">I&apos;m a Flutter Mobile Developer and Computer Engineering graduate from Ekiti State University. I have hands-on experience shipping features for a live fintech product and collaborating in fast-moving, sprint-based teams.</p><p className="mb-7 text-lg leading-relaxed text-gray-600">My strengths include implementing responsive UI, dark-mode migration, REST API integration, debugging, and taking assigned features from design through delivery.</p><div className="grid grid-cols-2 gap-4"><div className="rounded-lg bg-gray-50 p-4"><h3 className="mb-1 font-semibold">Education</h3><p className="text-sm text-gray-600">B.Eng. Computer Engineering</p></div><div className="rounded-lg bg-gray-50 p-4"><h3 className="mb-1 font-semibold">Based in</h3><p className="text-sm text-gray-600">Lagos, Nigeria</p></div></div><a href="/documents/Damilola_Olugbade_Resume.docx" download className="mt-7 inline-block rounded-lg bg-purple-600 px-6 py-3 font-medium text-white hover:bg-purple-700">Download Resume</a></div></div></section>

        <section id="skills" className="scroll-mt-24 px-4 py-20"><div className="mx-auto max-w-6xl"><SectionHeading title="Skills & Technologies" subtitle="Tools I use to build and support mobile products" /><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{skills.map(([icon, title, description, color]) => <div key={title} className="rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md"><div className="mb-4 flex items-center gap-4"><div className={`flex h-12 w-12 items-center justify-center rounded-lg text-2xl ${color}`}>{icon}</div><h3 className="text-xl font-semibold">{title}</h3></div><p className="text-gray-600">{description}</p></div>)}</div></div></section>

        <section id="experience" className="scroll-mt-24 bg-white px-4 py-20"><div className="mx-auto max-w-4xl"><SectionHeading title="Experience" subtitle="Selected professional mobile-development work" /><div className="space-y-8">{experiences.map((experience) => <article key={experience.company} className="rounded-xl border border-gray-200 p-6 shadow-sm md:p-8"><div className="mb-5 flex flex-col justify-between gap-2 md:flex-row"><div><h3 className="text-xl font-bold">{experience.role}</h3><p className="font-medium text-purple-600">{experience.company}</p>{experience.context && <p className="mt-1 text-sm text-gray-500">{experience.context}</p>}</div><p className="shrink-0 font-medium text-gray-600">{experience.period}</p></div><ul className="space-y-3 text-gray-600">{experience.highlights.map((highlight) => <li key={highlight} className="flex gap-3"><span className="mt-1 text-purple-600">•</span><span>{highlight}</span></li>)}</ul></article>)}</div></div></section>

        <section id="projects" className="scroll-mt-24 px-4 py-20"><div className="mx-auto max-w-6xl"><SectionHeading title="Featured Projects" subtitle="A selection of mobile and web work" /><div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">{projects.map((project) => <article key={project.title} className="overflow-hidden rounded-lg border border-gray-200 bg-white transition-all hover:-translate-y-1 hover:shadow-lg"><div className={`flex h-40 items-center justify-center bg-gradient-to-br ${project.tone}`}><div className="text-center"><span className="mb-2 block text-4xl">{project.icon}</span><p className={`font-semibold ${project.labelTone}`}>{project.label}</p></div></div><div className="p-6"><h3 className="mb-3 text-xl font-bold">{project.title}</h3><p className="mb-4 leading-relaxed text-gray-600">{project.description}</p><div className="mb-5 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-800">{tag}</span>)}</div><div className="flex flex-wrap gap-x-5 gap-y-2">{project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="font-medium text-purple-600 hover:text-purple-700">Live Demo ↗</a>}{project.source && <a href={project.source} target="_blank" rel="noopener noreferrer" className="font-medium text-gray-600 hover:text-gray-800">Source Code</a>}</div></div></article>)}</div></div></section>

        <section id="contact" className="scroll-mt-24 bg-white px-4 py-20"><div className="mx-auto max-w-6xl"><SectionHeading title="Get In Touch" subtitle="Let&apos;s discuss your next mobile project or opportunity" /><div className="grid gap-12 lg:grid-cols-2"><div className="space-y-5"><h3 className="text-2xl font-bold">Contact Information</h3><p className="text-gray-600">I&apos;m open to Flutter and mobile-development opportunities.</p><a className="block text-lg text-purple-600 hover:underline" href="mailto:damilolam.olugbade@gmail.com">damilolam.olugbade@gmail.com</a><p className="text-gray-600">Lagos, Nigeria · +234 706 207 2096</p><div className="flex gap-5"><a href="https://github.com/marydami-ctrl" target="_blank" rel="noopener noreferrer" className="font-medium text-purple-600 hover:underline">GitHub</a><a href="https://www.linkedin.com/in/damilola-olugbade-772505227/" target="_blank" rel="noopener noreferrer" className="font-medium text-purple-600 hover:underline">LinkedIn</a></div></div><form action="https://formspree.io/f/xwpndaar" method="POST" className="space-y-5 rounded-lg bg-gray-50 p-6"><input type="hidden" name="_subject" value="New Contact from Portfolio" /><label className="block text-sm font-medium">Your Name<input required name="name" type="text" className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3" placeholder="Enter your name" /></label><label className="block text-sm font-medium">Your Email<input required name="email" type="email" className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3" placeholder="Enter your email" /></label><label className="block text-sm font-medium">Message<textarea required name="message" rows="5" className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3" placeholder="Tell me about your project or opportunity..." /></label><button type="submit" className="w-full rounded-lg bg-purple-600 py-3 font-medium text-white hover:bg-purple-700">Send Message</button></form></div></div></section>
      </main>
    </div>
  );
}

export default App;
