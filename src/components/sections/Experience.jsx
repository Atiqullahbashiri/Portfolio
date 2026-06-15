import React from 'react';
import { Briefcase, Award, Users } from 'lucide-react';
import { experienceData } from '../../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gradient-glass">
      <div className="container-custom">
        <h2 className="section-title gradient-text">Experience</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {experienceData.map((exp, index) => (
            <div
              key={exp.id}
              className="glass-card p-6 hover:transform hover:scale-105 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary-500/20 rounded-lg">
                  {exp.title.includes('Academic') ? (
                    <Users size={24} className="text-primary-500" />
                  ) : exp.title.includes('Freelance') ? (
                    <Briefcase size={24} className="text-primary-500" />
                  ) : (
                    <Award size={24} className="text-primary-500" />
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                    {exp.title}
                  </h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium">
                    {exp.company}
                  </p>
                </div>
              </div>
              
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                {exp.period}
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                {exp.description}
              </p>
              
              <ul className="space-y-2">
                {exp.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <span className="text-primary-500 mt-1">▹</span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;