import React from 'react';
import FadeInSection from './FadeInSection';
import { experienceData } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-32 px-[10%] flex flex-col bg-transparent overflow-hidden">
      <FadeInSection>
        <div className="flex flex-col items-start mb-16">
          <h2 className="text-4xl font-bold border-b-4 border-accent-yellow inline-block pb-2">
            Experience
          </h2>
        </div>
      </FadeInSection>
      
      <div className="max-w-4xl mx-auto w-full">
        {/* The Vertical Tree Trunk */}
        <div className="relative border-l-4 border-accent-yellow/40 ml-3 md:ml-6">
          
          {experienceData.map((job, index) => (
            <div key={job.id} className="mb-12 ml-8 md:ml-12 relative">
              
              {/* The Tree Node (Circle) */}
              <div className="absolute -left-[43px] md:-left-[59px] top-1.5 w-6 h-6 bg-accent-yellow rounded-full border-4 border-gray-50 shadow-sm z-10"></div>
              
              <FadeInSection delay={0.1}>
                {/* The Experience Card */}
                <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 relative group">
                  
                  {/* Little arrow pointing to the trunk */}
                  <div className="absolute top-4 -left-3 w-3 h-3 bg-white border-t border-l border-gray-100 transform -rotate-45 hidden md:block"></div>
                  
                  <h3 className="text-2xl font-bold mb-1 text-gray-800">{job.role}</h3>
                  <p className="text-accent-yellow-dark font-bold mb-5 text-sm md:text-base">
                    {job.company} <span className="text-gray-300 mx-2">|</span> {job.date}
                  </p>
                  
                  {/* Rendering the bullet points */}
                  <ul className="list-disc list-outside ml-4 text-gray-600 leading-relaxed space-y-2">
                    {Array.isArray(job.description) ? (
                      job.description.map((item, i) => (
                        <li key={i} className="text-sm md:text-base">{item}</li>
                      ))
                    ) : (
                      <li className="text-sm md:text-base">{job.description}</li>
                    )}
                  </ul>

                </div>
              </FadeInSection>
            </div>
          ))}
          
        </div>
      </div>
    </section>
  );
};

export default Experience;