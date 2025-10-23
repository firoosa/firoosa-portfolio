import React from 'react'
import { motion } from 'framer-motion'
import { 
  FiCode, 
  FiDatabase, 
  FiTool, 
  FiCloud,
  FiGitBranch,
  FiMonitor,
  FiServer,
  FiSmartphone
} from 'react-icons/fi'

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  const skillCategories = [
    {
      title: "Frontend",
      icon: FiMonitor,
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "React.js", level: 95 },
        { name: "HTML5", level: 98 },
        { name: "CSS3", level: 95 },
        { name: "JavaScript (ES6)", level: 90 },
        { name: "Bootstrap", level: 85 },
        { name: "Tailwind CSS", level: 90 }
      ]
    },
    {
      title: "Backend",
      icon: FiServer,
      color: "from-green-500 to-emerald-500",
      skills: [
        { name: "Python", level: 95 },
        { name: "Django", level: 90 },
        { name: "Django REST Framework", level: 85 },
        { name: "REST API", level: 90 },
        { name: "JWT Authentication", level: 50 }
      ]
    },
    {
      title: "Database",
      icon: FiDatabase,
      color: "from-purple-500 to-pink-500",
      skills: [
        { name: "PostgreSQL", level: 90 },
        { name: "SQLite", level: 85 },
        { name: "Database Design", level: 80 },
        { name: "Query Optimization", level: 75 }
      ]
    },
    {
      title: "Tools & Others",
      icon: FiTool,
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "VS Code", level: 95 },
        { name: "PyCharm", level: 85 },
        { name: "AJAX", level: 80 },
        { name: "Django Admin", level: 85 },
        { name: "Responsive Design", level: 90 }
      ]
    },
    {
      title: "Deployment",
      icon: FiCloud,
      color: "from-indigo-500 to-purple-500",
      skills: [
        { name: "Vercel", level: 90 },
        { name: "PythonAnywhere", level: 85 },
        { name: "Railway", level: 80 },
        { name: "Render", level: 80 }
      ]
    }
  ]

  return (
    <section id="skills" className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Technologies and tools I use to bring ideas to life
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-secondary-500 mx-auto rounded-full mt-4"></div>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color}`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ 
                        delay: skillIndex * 0.1,
                        duration: 0.5 
                      }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {skill.name}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ 
                            delay: skillIndex * 0.1 + 0.5,
                            duration: 1,
                            ease: "easeOut"
                          }}
                          className={`h-2 rounded-full bg-gradient-to-r ${category.color}`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills Badges */}
          <motion.div 
            variants={itemVariants}
            className="mt-16"
          >
            <h3 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-8">
              Additional Expertise
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "Problem Solving", "Team Collaboration", "Agile Development", 
                "Code Review", "Testing", "Documentation", "Performance Optimization",
                "Security Best Practices", "Version Control", "Project Management"
              ].map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ 
                    delay: index * 0.1,
                    duration: 0.5 
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium hover:shadow-md transition-all duration-300"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
