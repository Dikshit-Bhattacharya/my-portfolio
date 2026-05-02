import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';     
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="relative min-h-screen font-sans text-gray-800 bg-slate-50 selection:bg-accent-yellow selection:text-black overflow-hidden">
      
      {/* Background Dot Pattern */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#d1d5db_1px,transparent_1px)] [background-size:20px_20px] opacity-40 fixed"></div>
      
      {/* Animated Glowing Orbs */}
      <div className="fixed top-0 left-[-10%] w-96 h-96 bg-accent-yellow/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob z-0"></div>
      <div className="fixed top-0 right-[-10%] w-96 h-96 bg-yellow-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000 z-0"></div>
      <div className="fixed -bottom-32 left-20 w-96 h-96 bg-accent-yellow/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000 z-0"></div>

      {/* Main Content (z-10 keeps it above the background) */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </div>
    </div>
  );
}

export default App;