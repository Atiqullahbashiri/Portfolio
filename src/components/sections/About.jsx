import React from 'react';
import { GraduationCap, Target, Heart, Code2 } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

const About = () => {
  const features = [
    {
      icon: <GraduationCap size={24} />,
      title: 'Education',
      description: `${personalInfo.education.degree} in ${personalInfo.education.department} from ${personalInfo.education.university}`
    },
    {
      icon: <Target size={24} />,
      title: 'Career Goals',
      description: 'To become a leading full-stack developer creating innovative solutions that positively impact society.'
    },
    {
      icon: <Heart size={24} />,
      title: 'Passion',
      description: 'Building beautiful, responsive, and user-friendly web applications that solve real-world problems.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-glass">
      <div className="container-custom">
        <h2 className="section-title gradient-text">About Me</h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Bio */}
          <div className="space-y-6 animate-slide-up">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
              Who Am I?
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {personalInfo.fullBio}
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Currently studying at {personalInfo.education.university}, Faculty of {personalInfo.education.faculty}, 
              Department of {personalInfo.education.department}, I'm constantly expanding my knowledge 
              and staying updated with the latest web technologies.
            </p>
            
            <div className="flex items-center gap-4 pt-4">
              <div className="w-12 h-12 bg-primary-500/20 rounded-full flex items-center justify-center">
                <Code2 className="text-primary-500" size={24} />
              </div>
              <div>
                <p className="font-semibold text-gray-800 dark:text-white">3+ Years of Experience</p>
                <p className="text-gray-600 dark:text-gray-400">in Web Development</p>
              </div>
            </div>
          </div>

          {/* Right Column - Features */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-card p-6 hover:transform hover:scale-105 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="text-primary-500">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;