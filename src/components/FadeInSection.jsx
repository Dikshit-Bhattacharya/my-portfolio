import React from 'react';
import { motion } from 'framer-motion';

const FadeInSection = ({ children, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-50px" }} 
      transition={{ duration: 0.7, delay }}
    >
      {children}
    </motion.div>
  );
};

export default FadeInSection;