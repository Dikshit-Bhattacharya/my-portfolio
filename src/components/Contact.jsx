import React, { useState } from 'react';
import FadeInSection from './FadeInSection';

const Contact = () => {
  // State to handle the button text and color during submission
  const [buttonText, setButtonText] = useState("Send Message");
  const [isSuccess, setIsSuccess] = useState(false);

  // The function that securely sends the email via Web3Forms
  const onSubmit = async (event) => {
    event.preventDefault();
    setButtonText("Sending...");
    
    const formData = new FormData(event.target);
    
    // Securely pull the access key from your .env file
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setButtonText("Message Sent!");
        setIsSuccess(true);
        event.target.reset(); // Clear the form
        
        // Reset the button text after 3 seconds
        setTimeout(() => {
          setButtonText("Send Message");
          setIsSuccess(false);
        }, 3000);
      } else {
        console.log("Error", data);
        setButtonText("Something went wrong");
      }
    } catch (error) {
      console.error(error);
      setButtonText("Something went wrong");
    }
  };

  return (
    <section id="contact" className="py-32 px-[5%] md:px-[10%] flex flex-col justify-center bg-transparent relative z-10">
      <FadeInSection>
        {/* Left Aligned Header */}
        <div className="flex flex-col items-start mb-16">
          <h2 className="text-4xl font-bold border-b-4 border-accent-yellow inline-block pb-2">
            Get In Touch
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl text-lg">
            Currently preparing my CV and open to new career opportunities. Send me a message or connect with me directly!
          </p>
        </div>
      </FadeInSection>

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto w-full">
        
        {/* Left Column: Direct Links */}
        <FadeInSection delay={0.1}>
          <div className="flex flex-col gap-6 h-full justify-center">
            
            {/* Email Card */}
            <a 
              href="mailto:dikshitbhattacharya@gmail.com"
              className="group flex items-center gap-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-200 hover:border-accent-yellow hover:shadow-md transition-colors"
            >
              <div className="w-14 h-14 flex items-center justify-center bg-gray-50 group-hover:bg-accent-yellow transition-colors rounded-full">
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Email Me</h3>
                <p className="text-gray-500 group-hover:text-gray-700 transition-colors break-all">dikshitbhattacharya@gmail.com</p>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a 
              href="https://www.linkedin.com/in/dikshit-bhattacharya-835810253/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-200 hover:border-accent-yellow hover:shadow-md transition-colors"
            >
              <div className="w-14 h-14 flex items-center justify-center bg-gray-50 group-hover:bg-accent-yellow transition-colors rounded-full">
                <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">LinkedIn</h3>
                <p className="text-gray-500 group-hover:text-gray-700 transition-colors">Let's connect</p>
              </div>
            </a>

            {/* GitHub Card */}
            <a 
              href="https://github.com/Dikshit-Bhattacharya"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-200 hover:border-accent-yellow hover:shadow-md transition-colors"
            >
              <div className="w-14 h-14 flex items-center justify-center bg-gray-50 group-hover:bg-accent-yellow transition-colors rounded-full">
                <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">GitHub</h3>
                <p className="text-gray-500 group-hover:text-gray-700 transition-colors">Check out my repos</p>
              </div>
            </a>

          </div>
        </FadeInSection>

        {/* Right Column: Contact Form */}
        <FadeInSection delay={0.2}>
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-200 h-full">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Send me a message</h3>
            
            <form className="flex flex-col gap-5" onSubmit={onSubmit}>
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">Your Name</label>
                <input 
                  type="text" 
                  name="name"
                  placeholder="John Doe" 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-yellow transition-colors"
                  required 
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">Your Email</label>
                <input 
                  type="email" 
                  name="email"
                  placeholder="john@example.com" 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-yellow transition-colors"
                  required 
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">Message</label>
                <textarea 
                  name="message"
                  placeholder="How can I help you?" 
                  rows="4" 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-yellow transition-colors resize-none"
                  required
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className={`w-full py-4 rounded-xl font-bold transition-colors mt-2 flex justify-center items-center gap-2 ${
                  isSuccess ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-gray-900 hover:bg-black text-white'
                }`}
              >
                {buttonText}
                {!isSuccess && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                )}
                {isSuccess && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            </form>
          </div>
        </FadeInSection>

      </div>
    </section>
  );
};

export default Contact;