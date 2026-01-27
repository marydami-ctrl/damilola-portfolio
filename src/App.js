import React, { useState } from 'react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false); // Close mobile menu after clicking
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm fixed w-full top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="text-xl font-bold text-gray-800">
              Damilola Mary
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-600 hover:text-purple-600">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-600 hover:text-purple-600">About</button>
              <button onClick={() => scrollToSection('skills')} className="text-gray-600 hover:text-purple-600">Skills</button>
              <button onClick={() => scrollToSection('projects')} className="text-gray-600 hover:text-purple-600">Projects</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-600 hover:text-purple-600">Contact</button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2 text-gray-600 hover:text-purple-600">Home</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 text-gray-600 hover:text-purple-600">About</button>
              <button onClick={() => scrollToSection('skills')} className="block w-full text-left py-2 text-gray-600 hover:text-purple-600">Skills</button>
              <button onClick={() => scrollToSection('projects')} className="block w-full text-left py-2 text-gray-600 hover:text-purple-600">Projects</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 text-gray-600 hover:text-purple-600">Contact</button>
            </div>
          )}
        </div>
      </nav>

      {/* Sections */}
      {/* Hero/Home Section */}
{/* Hero/Home Section */}
<section id="home" className=" scroll-mt-24 min-h-screen pt-20 px-4 flex items-center justify-center bg-gray-50">
  <div className="text-center max-w-4xl mx-auto">
    <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
      Hi, I'm <span className="text-purple-600">Damilola Mary</span>
    </h1>
    <p className="text-xl md:text-2xl text-gray-600 mb-4">
      Junior Flutter Mobile Developer
    </p>
    <p className="text-lg text-gray-500 mb-8 leading-relaxed">
      I build clean, responsive cross-platform mobile applications using Flutter and Dart, focusing on user interface implementation, API integration, and maintainable code.
    </p>
    
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <button 
        onClick={() => scrollToSection('projects')}
        className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors"
      >
        View My Work
      </button>
      <button 
        onClick={() => scrollToSection('contact')}
        className="border-2 border-purple-600 text-purple-600 px-8 py-3 rounded-lg hover:bg-purple-600 hover:text-white transition-colors"
      >
        Get In Touch
      </button>
    </div>
  </div>
</section>

{/* section about */}
   <section id="about" className="scroll-mt-24 min-h-screen px-4 py-20 bg-white">
  <div className="max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">About Me</h2>
      <p className="text-xl text-gray-600">Get to know more about my journey</p>
    </div>
    
    <div className="grid lg:grid-cols-2 gap-16 items-center">
      {/* Photo Section */}
      <div className="flex justify-center">
        <div className="relative">
          <div className="w-80 h-80 rounded-2xl shadow-lg overflow-hidden">
  <img 
    src="/images/profile-photo.jpg" 
    alt="Damilola Mary" 
    className="w-full h-full object-cover"
  />
</div>
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-purple-600 rounded-full opacity-10"></div>
        </div>
      </div>
      
      {/* About Content */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-800">Frontend & Mobile Developer (Flutter, React)
</h3>
        
        <p className="text-gray-600 leading-relaxed text-lg">
          I am a Junior Flutter Mobile Developer and a graduate of{" "}
          <span className="text-purple-600 font-semibold">
            Ekiti State University
          </span>
          , with hands-on experience building cross-platform mobile applications
          using Flutter and Dart.
        </p>

        <p className="text-gray-600 leading-relaxed text-lg">
          I focus on implementing responsive UI screens, integrating APIs, and
          translating designs into functional mobile features. I have worked on
          both personal and team-based projects and collaborated with developers
          to deliver real-world applications. I also have a background in frontend
          web development using{" "}
          <span className="text-purple-600 font-semibold">
            React, HTML, CSS, and JavaScript
          </span>
          .
        </p>

        <div className="grid grid-cols-2 gap-6 pt-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">🎓 Education</h4>
            <p className="text-gray-600">Ekiti State University</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">💡 Focus</h4>
            <p className="text-gray-600">Frontend & Mobile Development</p>
          </div>
        </div>
        
        <div className="pt-4">
         <a 
  href="/documents/Damilola_Mary_Resume.pdf"
  download="Damilola_Mary_Resume.pdf"
  className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
>
  Download Resume
</a>
        </div>
      </div>
    </div>
  </div>
</section>

      <section id="skills" className="scroll-mt-24 min-h-screen px-4 py-20 bg-gray-50">
  <div className="max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Skills & Technologies</h2>
      <p className="text-xl text-gray-600">Technologies I work with to build amazing applications</p>
    </div>
    
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

    {/* Flutter */}
          <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Flutter</h3>
            </div>
            <p className="text-gray-600">Cross-platform mobile app development with Dart</p>
          </div>

      {/* React */}
      <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
            <span className="text-2xl">⚛️</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-800">React</h3>
        </div>
        <p className="text-gray-600">Building interactive user interfaces with modern React features</p>
      </div>

      {/* JavaScript */}
      <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mr-4">
            <span className="text-2xl">🟨</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-800">JavaScript</h3>
        </div>
        <p className="text-gray-600">ES6+ features, async programming, and modern JavaScript</p>
      </div>

      {/* HTML/CSS */}
      <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
            <span className="text-2xl">🎨</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-800">HTML/CSS</h3>
        </div>
        <p className="text-gray-600">Semantic HTML and modern CSS with Flexbox & Grid</p>
      </div>

      {/* Tailwind CSS */}
      <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mr-4">
            <span className="text-2xl">💨</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-800">Tailwind CSS</h3>
        </div>
        <p className="text-gray-600">Utility-first CSS framework for rapid UI development</p>
      </div>

      {/* Git/GitHub */}
      <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
            <span className="text-2xl">🐙</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-800">Git/GitHub</h3>
        </div>
        <p className="text-gray-600">Version control and collaborative development</p>
      </div>
    </div>
  </div>
</section>

     {/* Projects Section */}
<section id="projects" className="min-h-screen px-4 py-20 bg-white">
  <div className="max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Featured Projects</h2>
      <p className="text-xl text-gray-600">Some of my recent work and accomplishments</p>
    </div>
    
    <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
      
      {/* Project 1: Cloth E-Commerce */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
        <div className="bg-gradient-to-br from-purple-100 to-purple-200 h-48 flex items-center justify-center">
          <div className="text-center">
            <span className="text-4xl mb-2 block">🛍️</span>
            <p className="text-purple-600 font-semibold">E-Commerce Platform</p>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-3">
            Cloth E-Commerce
          </h3>

          <p className="text-gray-600 mb-4 leading-relaxed">
            A responsive e-commerce web application for clothing, featuring product
            listing and a clean user interface built with vanilla JavaScript.
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
              HTML
            </span>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              CSS
            </span>
            <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
              JavaScript
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            {/* Live Demo */}
            <a
              href="https://marydami-ctrl.github.io/cloth/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium"
            >
              View Live Demo
              <svg
                className="w-4 h-4 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>

            {/* Source Code */}
            <a
              href="https://github.com/marydami-ctrl/cloth-ecommerce"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-gray-600 hover:text-gray-800 font-medium"
            >
              View Source Code
            </a>
          </div>
        </div>
      </div>


     {/* Project 3: Audiliano.ng */}
     <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
       <div className="bg-gradient-to-br from-pink-100 to-purple-200 h-48 flex items-center justify-center">
         <div className="text-center">
           <span className="text-4xl mb-2 block">🎵</span>
           <p className="text-purple-600 font-semibold">Business Website</p>
         </div>
       </div>

       <div className="p-6">
         <h3 className="text-xl font-bold text-gray-800 mb-3">
           Audiliano.ng
         </h3>

         <p className="text-gray-600 mb-4 leading-relaxed">
           A responsive business website designed and built to showcase services,
           with clean layout, optimized assets, and simple navigation.
         </p>

         <div className="flex flex-wrap gap-2 mb-4">
           <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
             HTML
           </span>
           <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
             CSS
           </span>
           <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
             JavaScript
           </span>
         </div>

         <div className="flex items-center gap-6">
           {/* Live Demo */}
           <a
             href="https://marydami-ctrl.github.io/Audiliano.ng/"
             target="_blank"
             rel="noopener noreferrer"
             className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium"
           >
             View Live Demo
             <svg
               className="w-4 h-4 ml-2"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24"
             >
               <path
                 strokeLinecap="round"
                 strokeLinejoin="round"
                 strokeWidth={2}
                 d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
               />
             </svg>
           </a>

           {/* Source Code */}
           <a
             href="https://github.com/marydami-ctrl/Audiliano.ng"
             target="_blank"
             rel="noopener noreferrer"
             className="inline-flex items-center text-gray-600 hover:text-gray-800 font-medium"
           >
             View Source Code
           </a>
         </div>
       </div>
     </div>

{/* Project 4: PharmaCart Lite (Flutter) */}
<div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
  <div className="bg-gradient-to-br from-teal-100 to-green-200 h-48 flex items-center justify-center">
    <div className="text-center">
      <span className="text-4xl mb-2 block">💊</span>
      <p className="text-green-700 font-semibold">Flutter Mobile App</p>
    </div>
  </div>

  <div className="p-6">
    <h3 className="text-xl font-bold text-gray-800 mb-3">
      PharmaCart Lite
    </h3>

    <p className="text-gray-600 mb-4 leading-relaxed">
      A Flutter-based mobile application for pharmaceutical product browsing
      and cart management. Currently under development, focusing on UI
      implementation and local data handling.
    </p>

    <div className="flex flex-wrap gap-2 mb-4">
      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
        Flutter
      </span>
      <span className="bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full text-sm">
        Dart
      </span>
    </div>

    <div className="flex items-center gap-6">
      <span className="text-sm text-gray-500 italic">
        In Progress — Code coming soon
      </span>
    </div>
  </div>
</div>
</div>
  </div>
</section>


     <section id="contact" className="min-h-screen px-4 py-20 bg-gray-50">
  <div className="max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Get In Touch</h2>
      <p className="text-xl text-gray-600">Let's discuss your next project or opportunity</p>
    </div>
    
    <div className="grid lg:grid-cols-2 gap-12">
      {/* Contact Information */}
      <div className="space-y-8">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>
          
          <div className="space-y-6">
            {/* Email */}
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-800">Email</p>
                <p className="text-gray-600">damilolam.olugbade@gmail.com</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-800">Lagos State</p>
                <p className="text-gray-600">Nigeria</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-800">Phone</p>
                <p className="text-gray-600">+234 706 207 2096</p>
              </div>
            </div>
          </div>
        </div>

       {/* Social Links */}
<div className="pt-6">
  <h4 className="text-lg font-semibold text-gray-800 mb-4">Follow Me</h4>
  <div className="flex space-x-4">
    <a 
      href="https://github.com/marydami-ctrl" 
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 bg-purple-600 text-white rounded-lg flex items-center justify-center hover:bg-purple-700 transition-colors"
    >
      <span className="text-sm font-bold">GH</span>
    </a>
    <a 
      href="https://www.linkedin.com/in/damilola-olugbade-772505227/"
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 bg-purple-600 text-white rounded-lg flex items-center justify-center hover:bg-purple-700 transition-colors"
    >
      <span className="text-sm font-bold">LD</span>
    </a>
  </div>
</div>
      </div>

     {/* Contact Form */}
<div className="bg-white p-8 rounded-lg shadow-sm">
  <form 
    action="https://formspree.io/f/xwpndaar" 
    method="POST"
    className="space-y-6"
  >
    {/* Hidden fields for better email formatting */}
    <input type="hidden" name="_subject" value="New Contact from Portfolio" />
    <input type="hidden" name="_template" value="table" />
    
    <div>
      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
        Your Name
      </label>
      <input
        type="text"
        id="name"
        name="name"
        required
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
        placeholder="Enter your name"
      />
    </div>

    <div>
      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
        Your Email
      </label>
      <input
        type="email"
        id="email"
        name="email"
        required
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
        placeholder="Enter your email"
      />
    </div>

    <div>
      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
        Subject
      </label>
      <input
        type="text"
        id="subject"
        name="subject"
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
        placeholder="What's this about?"
      />
    </div>

    <div>
      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
        Message
      </label>
      <textarea
        id="message"
        name="message"
        rows="5"
        required
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
        placeholder="Tell me about your project or opportunity..."
      />
    </div>

    <button
      type="submit"
      className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
    >
      Send Message
    </button>
  </form>
</div>
    </div>
  </div>
</section>
    </div>
  );
}

export default App;