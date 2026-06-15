import React, { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { 
  FaReact, 
  FaGitAlt, 
  FaGithub 
} from 'react-icons/fa';
import { DiMsqlServer, DiVisualstudio } from 'react-icons/di';
import { VscVscode } from 'react-icons/vsc';
import { TbBrandCSharp } from 'react-icons/tb';
import { 
  SiHtml5, 
  SiCss, 
  SiJavascript, 
  SiTypescript, 
  SiTailwindcss,
  SiDotnet,
  SiMysql,
} from 'react-icons/si';

const SkillProgressBar = ({ skill, delay = 0 }) => {
  const [width, setWidth] = useState(0);
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        setWidth(skill.level);
      }, delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [inView, skill.level, delay]);

  // Function to get icon based on skill name
  const getIcon = () => {
    const iconProps = { size: 28, className: "transition-transform group-hover:scale-110 duration-300" };
    
    switch(skill.name) {
      case 'HTML5':
        return <SiHtml5 {...iconProps} style={{ color: '#E34F26' }} />;
      case 'CSS3':
        return <SiCss {...iconProps} style={{ color: '#1572B6' }} />;
      case 'JavaScript':
        return <SiJavascript {...iconProps} style={{ color: '#F7DF1E' }} />;
      case 'TypeScript':
        return <SiTypescript {...iconProps} style={{ color: '#3178C6' }} />;
      case 'React':
        return <FaReact {...iconProps} style={{ color: '#61DAFB' }} />;
      case 'Tailwind CSS':
        return <SiTailwindcss {...iconProps} style={{ color: '#06B6D4' }} />;
      case 'ASP.NET Core':
        return <SiDotnet {...iconProps} style={{ color: '#512BD4' }} />;
      case 'C#':
        return <TbBrandCSharp {...iconProps} style={{ color: '#239120' }} />;
      case 'SQL Server':
        return <DiMsqlServer {...iconProps} style={{ color: '#CC2927' }} />;
      case 'MySQL':
        return <SiMysql {...iconProps} style={{ color: '#4479A1' }} />;
      case 'Git':
        return <FaGitAlt {...iconProps} style={{ color: '#F05032' }} />;
      case 'GitHub':
        return <FaGithub {...iconProps} style={{ color: '#ffffff' }} />;
      case 'Visual Studio':
        return <DiVisualstudio {...iconProps} style={{ color: '#5C2D91' }} />;
      case 'VS Code':
        return <VscVscode {...iconProps} style={{ color: '#007ACC' }} />;
      default:
        return <span className="text-2xl">📚</span>;
    }
  };

  return (
    <div 
      ref={ref} 
      className="group glass-card p-5 hover:transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center bg-white/10 dark:bg-gray-800/30 rounded-lg group-hover:bg-white/20 transition-all duration-300">
            {getIcon()}
          </div>
          <div>
            <span className="font-semibold text-gray-800 dark:text-white text-lg">
              {skill.name}
            </span>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              {skill.level}% Mastery
            </div>
          </div>
        </div>
        <div className="text-primary-500 font-bold text-xl">
          {width}%
        </div>
      </div>
      
      {/* Progress Bar Container */}
      <div className="relative">
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 rounded-full transition-all duration-1000 ease-out relative"
            style={{ width: `${width}%` }}
          >
            {/* Animated Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine"></div>
          </div>
        </div>
        
        {/* Progress Steps */}
        <div className="flex justify-between mt-2 px-1">
          <span className="text-xs text-gray-400">Beginner</span>
          <span className="text-xs text-gray-400">Intermediate</span>
          <span className="text-xs text-gray-400">Advanced</span>
          <span className="text-xs text-gray-400">Expert</span>
        </div>
      </div>
    </div>
  );
};

export default SkillProgressBar;