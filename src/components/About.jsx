import React from 'react';
import FadeInSection from './FadeInSection';

const About = () => {
  const skills = [
    "React", 
    "Java", 
    "SQL Databases", 
    "Machine Learing",
    "Python"
  ];

  return (
    <section id="about" className="min-h-screen py-24 px-[10%] flex flex-col justify-center bg-transparent">
      <FadeInSection>
        <h2 className="text-4xl font-bold mb-8 border-b-4 border-accent-yellow inline-block pb-2">
          About Me
        </h2>
        
        <p className="text-lg text-gray-700 max-w-4xl mb-8 leading-relaxed">
          Software Engineer with a strong foundation in computer science principles. My technical focus is on building scalable web applications. I thrive on solving complex problems and engineering efficient, high-quality software solutions.
        </p>
        
        <div className="flex flex-wrap gap-3">
          {skills.map((skill, index) => (
            <span 
              key={index} 
              className="bg-accent-yellow text-black px-4 py-2 rounded-full text-sm font-semibold shadow-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </FadeInSection>
    </section>
  );
};

export default About;