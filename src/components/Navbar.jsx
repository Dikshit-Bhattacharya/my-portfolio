import React from 'react';
import { Link } from 'react-scroll';

const Navbar = () => {
  return (
    <div className="fixed top-6 w-full flex justify-center z-50 px-4">
      <nav className="bg-white/70 backdrop-blur-md px-8 py-4 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white flex gap-6 md:gap-10">
        {['home', 'about', 'experience', 'projects', 'contact'].map((item) => (
          <Link 
            key={item}
            to={item} 
            smooth={true} 
            duration={500}
            className="cursor-pointer font-bold text-gray-600 hover:text-accent-yellow-dark transition-all capitalize text-sm md:text-base"
          >
            {item}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Navbar;