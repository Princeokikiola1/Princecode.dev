import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../src/components/ui/button";
import ProfileImage from "../src/images/Princecode.png";
import { Sparkles, User, Code2, Phone, Send, LayoutDashboard, MessageCircle, Star, Sun, Moon} from "lucide-react";
import * as THREE from 'three';
import Typed from 'typed.js';

export default function FuturisticPortfolio() {
  const canvasRef = useRef();
  const typedRef = useRef();
  const orbRefs = useRef([]);
  const [initialized, setInitialized] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
    const [toggled, setToggled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);
  

  useEffect(() => {
    if (!initialized) {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, alpha: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.position.z = 5;

      const geometry = new THREE.BufferGeometry();
      const particlesCount = 1000;
      const positions = new Float32Array(particlesCount * 3);
      for (let i = 0; i < particlesCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 20;
      }
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({ color: 0x00ffff, size: 0.02 });
      const particles = new THREE.Points(geometry, material);
      scene.add(particles);

      const animate = () => {
        requestAnimationFrame(animate);
        particles.rotation.y += 0.001;
        renderer.render(scene, camera);
      };
      animate();
      setInitialized(true);
    }

    const typed = new Typed(typedRef.current, {
     strings: [
  "Futuristic Web Developer",
  "Mobile App Engineer",
  "UI/UX Designer",
  "Tech Consultant",
  "Firebase Expert",
  "Creative Coder",
  "Product Builder"
],

      typeSpeed: 60,
      backSpeed: 40,
      loop: true
    });

    return () => typed.destroy();
  }, [initialized]);

  useEffect(() => {
    const animateOrbs = () => {
      orbRefs.current.forEach((el, i) => {
        if (el) {
          el.style.transform = `translateY(${Math.sin(Date.now() / 1000 + i) * 20}px)`;
        }
      });
      requestAnimationFrame(animateOrbs);
    };
    animateOrbs();
  }, []);

  const themeClass = darkMode ? "bg-black text-white" : "bg-white text-black";

  return (
    <div className={`min-h-screen transition-colors duration-700 ${themeClass} overflow-hidden font-sans relative scroll-smooth`}>
      <AnimatePresence>
        {isLoading && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black text-cyan-400" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="text-xl flex items-center gap-3" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 1 }}>
              <motion.span className="animate-spin rounded-full h-6 w-6 border-t-2 border-cyan-500 border-opacity-60" />
              Initializing Interface...
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed top-4 right-0 z-50">
        <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full bg-zinc-800/80 backdrop-blur text-cyan-400 hover:bg-zinc-700 transition">
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none" />

      <div className="absolute inset-0 -z-10 pointer-events-none">
        {[...Array(4)].map((_, i) => (
          <div key={i} ref={el => (orbRefs.current[i] = el)} className="absolute rounded-full blur-3xl opacity-40" style={{ width: `${80 + i * 20}px`, height: `${80 + i * 20}px`, top: `${10 + i * 20}%`, left: `${20 + i * 15}%`, background: `radial-gradient(circle, rgba(0,255,255,0.3), transparent)` }} />
        ))}
      </div>

      {/* NAV */}
      <nav className="fixed top-0 left-0 w-full z-40 backdrop-blur bg-zinc-900/30 border-b border-zinc-800 py-3 px-6 flex justify-between items-center">
        <img
  src="/Princecode.png"
  alt="PrinceCode Logo"
  className="w-12 h-12 object-contain"
/>

        <ul className="hidden md:flex gap-6 text-sm text-zinc-300">
          <li><a href="#">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#portfolio">Portfolio</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
  <motion.section
      initial={{ backgroundPosition: '0% 50%' }}
      // animate={{ backgroundPosition: '100% 50%' }}
      // transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="relative flex flex-col items-center justify-center h-screen text-center px-6 bg-cover bg-center"
      style={{ backgroundImage: "url('/hero7.jpg')" }}
    >
     <div className="absolute inset-0 bg-black/40 backdrop-blur-md z-0" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
        className="relative z-10 text-4xl md:text-6xl font-bold tracking-tight text-white"
      >
        <p className="text-xl md:text-2xl text-cyan-300 mb-2">👋 Welcome to my portfolio</p>
        <h1>
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Prince Okikiola
          </span>
        </h1>

        <motion.div
          className="text-lg md:text-2xl mt-4 text-cyan-300"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <div className="text-cyan-400 font-bold text-xl md:text-2xl mb-6">
            <span ref={typedRef}></span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="mt-10 flex gap-4 flex-wrap justify-center relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <Button variant="secondary" className="flex gap-2"><Code2 size={18} /> View Work</Button>
        <Button variant="ghost" className="flex gap-2"><Send size={18} /> Contact Me</Button>
      </motion.div>
    </motion.section>


      {/* SERVICES */}
        <motion.section
          id="services"
         initial={{ backgroundPosition: '0% 50%' }}
      animate={{ backgroundPosition: '100% 50%' }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="py-24 px-6 text-center relative z-10"  style={{ backgroundImage: "url('/hero3.avif')" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-cyan-400">
            My Services
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Sparkles size={36} />,
                title: "Web Development",
                desc: "Modern websites with blazing performance, stunning UI, and advanced animations.",
                tools: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
              },
              {
                icon: <Phone size={36} />,
                title: "Mobile App Development",
                desc: "Cross-platform apps that feel native using the latest tools and animations.",
                tools: ["Flutter", "React Native", "Firebase", "Riverpod"],
              },
              {
                icon: <LayoutDashboard size={36} />,
                title: "UI/UX Design",
                desc: "Futuristic, responsive, and accessible designs tailored for modern users.",
                tools: ["Figma", "Adobe XD", "Framer", "Canva"],
              },
              {
                icon: <Code2 size={36} />,
                title: "Backend Development",
                desc: "Secure and scalable backend systems to power your apps and platforms.",
                tools: ["Laravel", "Node.js", "Express", "MongoDB", "MySQL"],
              },
              {
                icon: <MessageCircle size={36} />,
                title: "Chat Systems",
                desc: "Real-time messaging platforms with notifications, animations & socket support.",
                tools: ["Firebase", "Socket.IO", "WebSockets", "Push API"],
              },
              {
                icon: <Star size={36} />,
                title: "Brand Design & Strategy",
                desc: "Crafting visual identities and strategies that make your brand unforgettable.",
                tools: ["Illustrator", "Photoshop", "Canva", "Midjourney AI"],
              },
            ].map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 backdrop-blur-lg hover:scale-[1.02] hover:shadow-cyan-500/20 transition-all duration-500"
              >
                <div className="text-cyan-300 mb-4 flex justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-sm text-zinc-400 mb-4">{service.desc}</p>
                <div className="flex flex-wrap justify-center gap-2 text-xs text-zinc-300">
                  {service.tools.map((tool, toolIdx) => (
                    <span
                      key={toolIdx}
                      className="bg-zinc-800/50 px-3 py-1 rounded-full border border-zinc-700"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>






  {/* PORTFOLIO */}
<section id="portfolio" className="relative py-28 px-4 sm:px-8 lg:px-16 bg-gradient-to-b from-black via-zinc-900 to-black text-center">
  {/* Animated Section Heading */}
  <motion.h2
    className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-16"
    initial={{ opacity: 0, y: -30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
  >
    🚀 My Creative Projects
  </motion.h2>

  {/* Projects Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
    {[
      { title: "Love Calculator", link: "https://match-making-kappa.vercel.app/", image: "/love calculator.webp" },
      { title: "Grading System", link: "https://princeokikiola1.github.io/My-Grading-System/", image: "/grade.webp" },
      { title: "E-Commerce UI", link: "#", image: "/ecommerce.webp" },
      { title: "Weather Forecast UI", link: "#", image: "/weather.webp" },
      { title: "Animated Chat App", link: "#", image: "/chat.webp" },
      { title: "Banking App UI", link: "#", image: "/bank.webp" },
    
    ].map((project, i) => (
      <motion.a
        key={i}
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative bg-zinc-800/50 border border-zinc-700 rounded-2xl overflow-hidden shadow-xl backdrop-blur-xl transition-transform hover:-translate-y-2 hover:shadow-2xl"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.1, duration: 0.6 }}
      >
        {/* Image */}
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Overlay Glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-500/10 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div>

        {/* Content */}
        <div className="p-5 text-left">
          <h3 className="text-xl font-semibold text-white mb-1">{project.title}</h3>
          <p className="text-sm text-zinc-300">Built with love and modern frontend technologies.</p>
        </div>
      </motion.a>
    ))}
  </div>

  {/* View More Button */}
  <motion.div
    className="mt-14"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
    <a
      href="#"
      className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold shadow-md hover:scale-105 hover:shadow-xl transition-transform duration-300"
    >
      View More Projects
    </a>
  </motion.div>
</section>

 <section
      id="about"
      className="relative py-16 px-4 sm:px-6 md:py-24 text-center overflow-hidden text-white"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0 animate-pan brightness-110 contrast-125"
        style={{ backgroundImage: "url('/hero5.avif')" }}
      />
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0" />

      {/* Title */}
      <motion.h2
        className="relative z-10 text-3xl sm:text-4xl md:text-5xl font-bold text-cyan-400 mb-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        About Me
      </motion.h2>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center bg-white/5 p-6 sm:p-8 rounded-3xl border border-cyan-600/30 shadow-[0_8px_32px_0_rgba(0,255,255,0.1)] backdrop-blur-sm">
        
        {/* Click-to-Toggle Image */}
        <div className="flex flex-col items-center">
          <div
            className="relative w-72 sm:w-80 md:w-96 aspect-square mx-auto overflow-hidden border-4 border-cyan-500 shadow-2xl rounded-full cursor-pointer"
            onClick={() => setToggled(!toggled)}
          >
            <img
              src="/Profile1.avif"
              alt="Prince Okikiola"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                toggled ? "opacity-0" : "opacity-100"
              }`}
            />
            <img
              src="/Profile.jpg"
              alt="Prince Okikiola Toggled"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                toggled ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>

          {/* Hint Text (only on mobile) */}
          <p className="mt-3 text-xs text-cyan-300 sm:hidden animate-pulse">
            👆 Tap to change photo
          </p>
        </div>

        {/* Text Info */}
        <motion.div
          className="text-left"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-zinc-300 leading-relaxed text-sm sm:text-base mb-4">
            Hello, I’m <span className="text-cyan-400 font-semibold">Prince Okikiola</span> — a futuristic developer, creative designer, and digital problem solver based in Nigeria.
          </p>

          <p className="text-sm sm:text-base text-zinc-400 mb-4">
            With over 5 years of experience in building web and mobile apps, I specialize in crafting sleek, performance-driven user interfaces and full-stack applications.
          </p>

          <p className="text-sm sm:text-base text-zinc-400 mb-6">
            I’m passionate about turning ideas into immersive digital products—from concept to launch—solving complex problems with clean code and precise design systems.
          </p>

          {/* Quick Facts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {[
              { title: "Based In", content: "Nigeria, Remote-Friendly 🌍" },
              { title: "Education", content: "Computer Science, Self-Taught & University" },
              { title: "Languages", content: "English, Yoruba, HTML, JS, Dart" },
              { title: "Availability", content: "Freelance & Remote Roles" },
            ].map((fact, idx) => (
              <div
                key={idx}
                className="bg-zinc-900/40 border border-zinc-700 p-4 rounded-xl text-sm text-zinc-300"
              >
                <h4 className="text-cyan-400 font-semibold mb-1">{fact.title}</h4>
                <p>{fact.content}</p>
              </div>
            ))}
          </div>

          {/* Counters */}
          <div className="mt-6 flex gap-6 flex-wrap">
            <div className="text-center">
              <h4 className="text-3xl text-cyan-300 font-bold">5+</h4>
              <p className="text-sm text-zinc-400">Years Experience</p>
            </div>
            <div className="text-center">
              <h4 className="text-3xl text-cyan-300 font-bold">30+</h4>
              <p className="text-sm text-zinc-400">Projects Completed</p>
            </div>
            <div className="text-center">
              <h4 className="text-3xl text-cyan-300 font-bold">10+</h4>
              <p className="text-sm text-zinc-400">Happy Clients</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>





     {/* TESTIMONIALS */}
<section className="py-24 px-6 text-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950">
  <h2 className="text-4xl md:text-5xl font-bold mb-16 text-cyan-400">What Clients Are Saying</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
    {[
      {
        message: "PrinceCode turned our ideas into a flawless and futuristic app. Highly recommended!",
        name: "— A Client from Lagos",
        color: "from-cyan-500 to-blue-600"
      },
      {
        message: "Incredible UI skills! PrinceCode took our branding to the next level.",
        name: "— Design Lead, PixelCo",
        color: "from-purple-500 to-pink-600"
      },
      {
        message: "The best collaboration we’ve had in years! Timely, precise, and professional.",
        name: "— CTO, NovaTech",
        color: "from-teal-400 to-emerald-600"
      }
    ].map((testimonial, idx) => (
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: idx * 0.2 }}
        viewport={{ once: true }}
        className={`relative bg-zinc-900/30 border border-zinc-800 p-6 rounded-2xl shadow-2xl backdrop-blur-md hover:scale-105 transition-transform duration-300`}
      >
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
          <div className={`h-12 w-12 rounded-full bg-gradient-to-tr ${testimonial.color} p-1`}>
            <div className="bg-zinc-900 h-full w-full rounded-full flex items-center justify-center">
              <MessageCircle className="text-white" size={20} />
            </div>
          </div>
        </div>
        <p className="text-sm text-zinc-200 italic mt-8">"{testimonial.message}"</p>
        <p className="text-xs mt-4 text-cyan-500 font-semibold">{testimonial.name}</p>
      </motion.div>
    ))}
  </div>
</section>


   {/* CONTACT */}
<section id="contact" className="py-24 px-6 relative bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white overflow-hidden">
  <motion.h2
    initial={{ opacity: 0, y: -30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="text-3xl md:text-4xl font-bold mb-12 text-cyan-400 text-center"
  >
    Let's Work Together
  </motion.h2>

  <motion.form
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay: 0.2 }}
    className="max-w-2xl mx-auto bg-zinc-900/60 backdrop-blur-sm p-8 rounded-3xl border border-zinc-800 shadow-[0_0_20px_rgba(0,255,255,0.1)] space-y-6"
    onSubmit={(e) => e.preventDefault()}
  >
    <div className="relative group">
      <input
        type="text"
        required
        className="w-full px-4 py-3 bg-transparent border border-zinc-700 rounded-md text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-cyan-500"
        placeholder="Your Name"
        id="name"
      />
      <label
        htmlFor="name"
        className="absolute left-4 top-3 text-zinc-400 transition-all group-focus-within:text-cyan-400 group-focus-within:text-xs group-focus-within:top-[-10px] bg-zinc-900 px-1"
      >
        Your Name
      </label>
    </div>

    <div className="relative group">
      <input
        type="email"
        required
        className="w-full px-4 py-3 bg-transparent border border-zinc-700 rounded-md text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-cyan-500"
        placeholder="Your Email"
        id="email"
      />
      <label
        htmlFor="email"
        className="absolute left-4 top-3 text-zinc-400 transition-all group-focus-within:text-cyan-400 group-focus-within:text-xs group-focus-within:top-[-10px] bg-zinc-900 px-1"
      >
        Your Email
      </label>
    </div>

    <div className="relative group">
      <textarea
        required
        className="w-full px-4 py-3 bg-transparent border border-zinc-700 rounded-md text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-cyan-500"
        placeholder="Your Message"
        id="message"
        rows="5"
      />
      <label
        htmlFor="message"
        className="absolute left-4 top-3 text-zinc-400 transition-all group-focus-within:text-cyan-400 group-focus-within:text-xs group-focus-within:top-[-10px] bg-zinc-900 px-1"
      >
        Your Message
      </label>
    </div>

    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      type="submit"
      className="w-full flex justify-center gap-2 items-center py-3 rounded-md bg-cyan-500 text-zinc-900 font-semibold shadow-md hover:bg-cyan-400 transition"
    >
      <Send size={18} />
      Send Message
    </motion.button>
  </motion.form>

  {/* Glowing background effect */}
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 0.1 }}
    animate={{ scale: [1, 1.1, 1], rotate: [0, 360, 0] }}
    transition={{ repeat: Infinity, duration: 20 }}
    className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] bg-cyan-400/10 blur-3xl rounded-full"
  ></motion.div>
</section>

    
   {/* FOOTER */}
<footer className="py-12 px-6 text-center bg-zinc-950 border-t border-zinc-800 text-zinc-400 text-sm">
  {/* Brand Section */}
  <div className="flex flex-col md:flex-row items-center justify-between max-w-5xl mx-auto gap-4 mb-6">
    {/* Logo */}
    <div className="flex flex-col items-center md:items-start">
      <img
        src="/Princecode.png" // Replace with your real logo
        alt="PrinceCode Logo"
        className="w-26 h-26 rounded-full shadow-lg border border-cyan-500 object-cover"
      />
      <p className="mt-2 text-cyan-400 font-semibold text-lg">PrinceCode</p>
    </div>

    {/* Social Links */}
    <div className="flex justify-center md:justify-end gap-4 text-cyan-400 text-xl mt-6">
      <a href="https://wa.me/2347078468466" target="_blank" className="hover:text-white transition" rel="noopener noreferrer">
       <img src="/icons/whatsapp.svg" alt="WhatsApp" className="w-6 h-6" />
        
      </a>
      <a href="https://x.com/princeokikiola1" target="_blank" className="hover:text-white transition" rel="noopener noreferrer">
       <img src="/icons/x.svg" alt="Twitter/X" className="w-6 h-6" />
        
      </a>
      <a href="https://x.com/princeokikiola1" target="_blank" className="hover:text-white transition" rel="noopener noreferrer">
       <img src="/icons/telegram.svg" alt="Twitter/X" className="w-6 h-6" />
        
      </a>
      <a href="mailto:princecode358@gmail.com" className="hover:text-white transition">
        
      <img src="/icons/gmail.svg" alt="Email" className="w-6 h-6" />
        
      </a>
      <a href="https://instagram.com/yourhandle" target="_blank" className="hover:text-white transition" rel="noopener noreferrer">
       <img src="/icons/instagram.svg" alt="Instagram" className="w-6 h-6" />
    
      </a>
      <a href="https://www.linkedin.com/in/prince-okikiola-a699432a8/" target="_blank" className="hover:text-white transition" rel="noopener noreferrer">
        <img src="/icons/linkedin.svg" alt="LinkedIn" className="w-6 h-6" />
        
      </a>
      <a href="https://https://github.com/Princeokikiola1" target="_blank" className="hover:text-white transition" rel="noopener noreferrer">
         <img src="/icons/github.svg" alt="GitHub" className="w-6 h-6" />
      
      </a>
    </div>
  </div>

  {/* Copyright */}
  <p className="text-zinc-500">
    &copy; {new Date().getFullYear()} PrinceCode. All rights reserved.
  </p>
</footer>


    </div>
  );
}
