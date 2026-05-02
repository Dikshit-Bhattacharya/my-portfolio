import React from 'react';
import FadeInSection from './FadeInSection';
import { projectsData } from '../data/portfolioData';

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-[10%] flex flex-col bg-transparent">
      <FadeInSection>
        {/* Changed from items-center to items-start for left alignment */}
        <div className="flex flex-col items-start mb-16">
          <h2 className="text-4xl font-bold border-b-4 border-accent-yellow inline-block pb-2">
            Featured Projects
          </h2>
          {/* Removed text-center so the paragraph aligns left as well */}
          <p className="text-gray-500 mt-4 max-w-2xl">
            A selection of my recent work, research, and technical builds.
          </p>
        </div>
      </FadeInSection>

      {/* Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl mx-auto">
        {projectsData.map((project, index) => (
          <FadeInSection key={project.id} delay={0.1 * (index + 1)}>
            
            {/* The Project Card */}
            <div className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full flex flex-col border border-gray-100 group">
              
              {/* Decorative Color Bar at the Top */}
              <div className="h-3 w-full bg-accent-yellow group-hover:bg-accent-yellow-dark transition-colors"></div>
              
              <div className="p-8 flex flex-col h-full">
                <h3 className="text-2xl font-bold mb-4 text-gray-800 leading-tight">
                  {project.title}
                </h3>
                
                {/* Subtle Outline Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="bg-white border border-gray-200 text-gray-600 px-3 py-1 rounded-full text-xs font-bold tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-gray-600 mb-8 flex-grow leading-relaxed text-sm md:text-base">
                  {project.description}
                </p>
                
                {/* Full-width Button Row pushed to the bottom */}
                <div className="flex flex-wrap gap-3 mt-auto pt-6 border-t border-gray-200">
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex-1 text-center bg-white border-2 border-gray-200 hover:border-accent-yellow hover:text-black text-gray-600 py-2.5 rounded-lg font-bold transition-all text-sm"
                    >
                      GitHub
                    </a>
                  )}
                  {project.live && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex-1 text-center bg-accent-yellow hover:bg-accent-yellow-dark text-black py-2.5 rounded-lg font-bold transition-all text-sm"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
            
          </FadeInSection>
        ))}
      </div>
    </section>
  );
};

export default Projects;