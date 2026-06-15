import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillsData } from '../../data/portfolioData';
import SkillProgressBar from '../ui/SkillProgressBar';
import { 
  Code2, 
  Database, 
  Wrench, 
  Layout,
  TrendingUp,
  Award
} from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');
  
  const categories = {
    frontend: { 
      title: 'Frontend Development', 
      data: skillsData.frontend, 
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      icon: <Layout size={22} />,
      description: 'Building responsive and interactive user interfaces'
    },
    backend: { 
      title: 'Backend Development', 
      data: skillsData.backend, 
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      icon: <Code2 size={22} />,
      description: 'Creating robust server-side applications'
    },
    databases: { 
      title: 'Databases', 
      data: skillsData.databases, 
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      icon: <Database size={22} />,
      description: 'Designing and managing data storage solutions'
    },
    tools: { 
      title: 'Tools & Technologies', 
      data: skillsData.tools, 
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
      icon: <Wrench size={22} />,
      description: 'Professional development tools and version control'
    }
  };

  // Calculate total skills and average proficiency
  const totalSkills = Object.values(skillsData).reduce((acc, curr) => acc + curr.length, 0);
  const averageProficiency = Math.round(
    Object.values(skillsData).reduce((acc, category) => 
      acc + category.reduce((sum, skill) => sum + skill.level, 0), 0
    ) / totalSkills
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-secondary-500/5 to-transparent"></div>
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float"></div>
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-secondary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-gradient-glass backdrop-blur-sm px-4 py-2 rounded-full mb-4">
              <TrendingUp size={16} className="text-primary-500" />
              <span className="text-sm font-medium">My Technical Expertise</span>
            </div>
            <h2 className="section-title gradient-text">Technical Skills</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Over the years, I've mastered various technologies and tools to build modern, 
              scalable, and performant web applications.
            </p>
          </motion.div>
        </div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="glass-card p-4 text-center">
            <div className="text-3xl font-bold gradient-text">{totalSkills}+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Technologies</div>
          </div>
          <div className="glass-card p-4 text-center">
            <div className="text-3xl font-bold gradient-text">{averageProficiency}%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Avg. Proficiency</div>
          </div>
          <div className="glass-card p-4 text-center">
            <div className="text-3xl font-bold gradient-text">3+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
          </div>
          <div className="glass-card p-4 text-center">
            <div className="text-3xl font-bold gradient-text">15+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</div>
          </div>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.entries(categories).map(([key, category]) => (
            <motion.button
              key={key}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(key)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === key
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg transform scale-105`
                  : `${category.bgColor} text-gray-700 dark:text-gray-300 hover:bg-opacity-20 backdrop-blur-sm`
              }`}
            >
              {category.icon}
              <span>{category.title}</span>
              {activeCategory === key && (
                <Award size={16} className="ml-1" />
              )}
            </motion.button>
          ))}
        </div>

        {/* Category Description */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-center mb-8"
        >
          <p className="text-gray-600 dark:text-gray-400">
            {categories[activeCategory].description}
          </p>
        </motion.div>

        {/* Skills Display with Animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: 20 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {categories[activeCategory].data.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 }
                }}
                transition={{ delay: index * 0.1 }}
              >
                <SkillProgressBar
                  skill={skill}
                  delay={index * 0.1}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Additional Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="glass-card inline-block px-6 py-3">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              💡 Always learning and staying updated with the latest technologies and best practices
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;