import React from 'react';
import { Github, Linkedin, Mail, Phone, Heart } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container-custom">
        <div className="flex flex-col items-center gap-6">
          {/* Social Links */}
          <div className="flex gap-6">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-300 hover:transform hover:scale-110"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-300 hover:transform hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-300 hover:transform hover:scale-110"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
            <a
              href={`tel:${personalInfo.phone}`}
              className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-300 hover:transform hover:scale-110"
              aria-label="Phone"
            >
              <Phone size={20} />
            </a>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="#home" className="hover:text-primary-400 transition-colors">Home</a>
            <a href="#about" className="hover:text-primary-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-primary-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-primary-400 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-primary-400 transition-colors">Contact</a>
          </div>

          {/* Copyright */}
          <div className="text-center text-gray-400 text-sm">
            <p className="flex items-center justify-center gap-1">
              © {currentYear} {personalInfo.name}. All rights reserved.
            </p>
            <p className="flex items-center justify-center gap-1 mt-2">
              Made with <Heart size={14} className="text-red-500" /> in {personalInfo.location}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;