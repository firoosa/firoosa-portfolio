import React from 'react'
import { motion } from 'framer-motion'
import { FiAward, FiBookOpen, FiCalendar, FiMapPin } from 'react-icons/fi'

const Education = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  const education = [
    {
      degree: "Python Full-Stack Development",
      status: "Completed",
      university: "Calicut Futura Labs",
      type: "Professional Course",
      duration: "6 Months",
      description: "Completed an intensive 6-month Python full-stack development course covering React.js, Django, PostgreSQL, and modern web development practices. This comprehensive program provided hands-on experience in building real-world applications.",
      icon: FiAward,
      color: "from-green-500 to-emerald-500"
    },
    {
      degree: "Bachelor of Arts in English",
      status: "Pursuing Graduation",
      university: "Calicut University",
      type: "Distance Education",
      duration: "2021 - Present",
      description: "Currently pursuing my graduation in English Literature through distance education, which allows me to balance my studies with my passion for technology and web development.",
      icon: FiAward,
      color: "from-blue-500 to-cyan-500"
    }
  ]

  const achievements = [
    {
      title: "Professional Training",
      description: "Completed comprehensive Python full-stack development course at Calicut Futura Labs with hands-on project experience",
      icon: FiBookOpen,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Continuous Learning",
      description: "Always staying updated with the latest technologies and best practices in web development",
      icon: FiCalendar,
      color: "from-purple-500 to-pink-500"
    }
  ]

  return (
    <section id="education" className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Education</span> & Learning
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              My educational background and continuous learning journey
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-secondary-500 mx-auto rounded-full mt-4"></div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Education Timeline */}
            <motion.div variants={itemVariants} className="space-y-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                Academic Background
              </h3>
              
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="relative bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {/* Timeline Line */}
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-secondary-500"></div>
                  
                  {/* Icon */}
                  <div className={`absolute left-4 top-6 w-4 h-4 bg-gradient-to-r ${edu.color} rounded-full flex items-center justify-center`}>
                    <edu.icon className="w-2.5 h-2.5 text-white" />
                  </div>

                  <div className="ml-8">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                        {edu.degree}
                      </h4>
                      <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs font-medium rounded">
                        {edu.status}
                      </span>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                        <FiMapPin className="w-4 h-4" />
                        <span className="font-medium">{edu.university}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                        <FiCalendar className="w-4 h-4" />
                        <span>{edu.duration}</span>
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-500">
                        {edu.type}
                      </div>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Learning Journey */}
            <motion.div variants={itemVariants} className="space-y-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                Learning Journey
              </h3>
              
              <div className="space-y-6">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${achievement.color}`}>
                        <achievement.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                          {achievement.title}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Skills Development */}
              {/* <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900 dark:to-secondary-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Technical Skills Development
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Python & Django
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      2+ years
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      React & JavaScript
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      2+ years
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Database Management
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      1.5+ years
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Full-Stack Development
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      2+ years
                    </span>
                  </div>
                </div>
              </motion.div> */}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
