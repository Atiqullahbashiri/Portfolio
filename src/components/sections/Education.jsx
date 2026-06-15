import React from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="py-20">
      <div className="container-custom">
        <h2 className="section-title gradient-text">Education</h2>
        
        <div className="max-w-3xl mx-auto">
          <div className="glass-card p-8 animate-slide-up">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl">
                <GraduationCap size={32} className="text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  {personalInfo.education.university}
                </h3>
                <p className="text-lg text-primary-600 dark:text-primary-400 mb-2">
                  {personalInfo.education.faculty}
                </p>
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  Department of {personalInfo.education.department}
                </p>
                <div className="flex flex-wrap gap-4 mt-4">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Calendar size={16} />
                    <span>{personalInfo.education.period}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <MapPin size={16} />
                    <span>{personalInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;