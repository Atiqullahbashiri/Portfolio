import React from 'react';
import { Mail, Phone, Github, Linkedin, MapPin } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import ContactForm from '../ui/ContactForm';

const Contact = () => {
  const contactInfo = [
    { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: Github, label: 'GitHub', value: 'github.com/atiqullahbashiri', href: personalInfo.github },
    { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/atiqullahbashiri', href: personalInfo.linkedin },
    { icon: MapPin, label: 'Location', value: personalInfo.location, href: null },
  ];

  return (
    <section id="contact" className="py-20">
      <div className="container-custom">
        <h2 className="section-title gradient-text">Get In Touch</h2>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6 animate-slide-up">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              Let's Connect
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-8">
              I'm always excited to collaborate on new projects or discuss opportunities. 
              Feel free to reach out through any of these channels!
            </p>
            
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 glass-card rounded-xl hover:transform hover:scale-105 transition-all duration-300"
                >
                  <div className="p-3 bg-primary-500/20 rounded-lg">
                    <item.icon size={24} className="text-primary-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.label === 'Email' || item.label === 'Phone' ? '_self' : '_blank'}
                        rel="noopener noreferrer"
                        className="text-gray-800 dark:text-white font-medium hover:text-primary-500 transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-gray-800 dark:text-white font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;