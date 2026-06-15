import React from 'react';
import { Code2, Briefcase, Mail, Download } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

const Hero = () => {
  const handleDownloadCV = () => {
    // Create a dummy CV or link to actual CV file
    const link = document.createElement('a');
    link.href = '/cv.pdf';
    link.download = 'Atiqullah_Bashiri_CV.pdf';
    link.click();
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-secondary-500/10 to-transparent"></div>
      
      {/* Animated Shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-secondary-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="container-custom relative z-10">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-glass backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-in">
            <Code2 size={16} className="text-primary-500" />
            <span className="text-sm font-medium">Available for Work</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
            Hi, I'm{' '}
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          {/* Profession */}
          <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-gray-700 dark:text-gray-300 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            {personalInfo.profession}
          </h2>

          {/* Location */}
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            📍 {personalInfo.location}
          </p>

          {/* Bio */}
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            {personalInfo.shortBio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <button
              onClick={() => scrollToSection('projects')}
              className="group px-8 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Briefcase size={20} />
              View Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="group px-8 py-3 bg-transparent border-2 border-primary-500 text-primary-500 dark:text-primary-400 rounded-full font-semibold hover:bg-primary-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Mail size={20} />
              Contact Me
            </button>
            <button
              onClick={handleDownloadCV}
              className="group px-8 py-3 bg-gray-800 dark:bg-gray-700 text-white rounded-full font-semibold hover:bg-gray-900 dark:hover:bg-gray-600 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Download size={20} />
              Download CV
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;