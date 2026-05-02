import React from 'react';
import { Link } from 'react-scroll';
import FadeInSection from './FadeInSection';
import { TypeAnimation } from 'react-type-animation';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen px-[5%] md:px-[10%] flex flex-col justify-center items-center text-center pt-20">
      <FadeInSection>
        

        {/* --- COMPUTER MONITOR UI --- */}
        <div className="py-1.5 relative mx-auto w-full max-w-4xl mb-10">
          
          {/* Monitor Screen Frame */}
          <div className="relative bg-white border border-gray-200 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden z-10">
            
            {/* macOS Style Top Bar */}
            <div className="bg-gray-100 h-10 flex items-center px-4 border-b border-gray-200">
              <div className="flex space-x-2">
                <div className="w-3.5 h-3.5 bg-red-400 rounded-full shadow-sm"></div>
                <div className="w-3.5 h-3.5 bg-yellow-400 rounded-full shadow-sm"></div>
                <div className="w-3.5 h-3.5 bg-green-400 rounded-full shadow-sm"></div>
              </div>
            </div>
            
            {/* Inner Screen Area */}
            <div className="p-8 md:p-16 flex flex-col items-start justify-center bg-gray-50/50 h-[400px] md:h-[450px] w-full relative">
              
              {/* Terminal prompt */}
              <span className="text-xl md:text-2xl text-gray-400 font-mono font-bold mb-4 block">
                &gt; init_portfolio.sh
              </span>

              {/* Your Animated Heading */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-gray-900 text-left leading-tight w-full">
                <span className="block mb-2">Hi, I'm</span>
                
                {/* LOCKED TEXT BOX */}
                <div className="h-[120px] sm:h-[140px] md:h-[160px]
                w-full lg:w-[900px]
                mx-auto px-2 sm:px-4 lg:px-0">
                  <TypeAnimation
                    sequence={[
                      'Dikshit',
                      2000,
                      'a Developer',
                      2000,
                      'a Problem Solver',
                      2000,
                    ]}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                    className="text-transparent bg-clip-text bg-gradient-to-r from-accent-yellow-dark to-yellow-400 inline-block"
                  />
                </div>
              </h1>

              {/* --- NEW: DOWNLOAD RESUME BUTTON --- */}
              <div className="mt-4 md:mt-0 animate-fade-in-up">
                <a 
                  href="/resume.pdf" 
                  download="Dikshit_Resume.pdf"
                  className="group flex items-center gap-3 bg-white border-2 border-gray-200 hover:border-accent-yellow text-gray-700 hover:text-black px-6 py-3 rounded-lg font-bold transition-all shadow-sm"
                >
                  <svg 
                    className="w-5 h-5 text-gray-400 group-hover:text-accent-yellow transition-colors" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download Resume
                </a>
              </div>

            </div>
          </div>
          
          {/* Monitor Stand */}
          <div className="w-32 h-16 bg-gradient-to-b from-gray-200 to-gray-300 mx-auto border-x border-gray-300 relative z-0 shadow-inner"></div>
          <div className="w-64 h-4 bg-gray-300 mx-auto rounded-t-xl shadow-md relative z-0"></div>
        </div>
        {/* --- END COMPUTER MONITOR UI --- */}
        
        <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
          Software Developer specializing in building scalable web applications and data-driven solutions.
        </p>
        
        <Link to="projects" smooth={true} duration={500}>
          <button className="bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-full font-bold transition-all shadow-[0_8px_30px_rgb(250,204,21,0.3)] hover:shadow-[0_8px_30px_rgb(250,204,21,0.5)] flex items-center gap-2 mx-auto cursor-pointer">
            View My Work 
            <span className="text-accent-yellow">↓</span>
          </button>
        </Link>
        
      </FadeInSection>
    </section>
  );
};

export default Hero;