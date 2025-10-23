import React from 'react'
import { motion } from 'framer-motion'
import { FiCode, FiUsers, FiAward, FiTrendingUp } from 'react-icons/fi'

const About = () => {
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

  const stats = [
    {
      icon: FiCode,
      number: "1+",
      label: "Years Experience",
      description: "Building web applications"
    },
    {
      icon: FiUsers,
      number: "5+",
      label: "Projects Completed",
      description: "Diverse client projects"
    },
    {
      icon: FiAward,
      number: "4+",
      label: "Technologies Mastered",
      description: "Modern tech stack"
    },
    {
      icon: FiTrendingUp,
      number: "100%",
      label: "Client Satisfaction",
      description: "Delivered on time"
    }
  ]

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-800">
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
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-secondary-500 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image & Info */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="relative">
                <div className="w-80 h-80 mx-auto bg-gradient-to-br from-primary-200 to-secondary-200 dark:from-primary-800 dark:to-secondary-800 rounded-full flex items-center justify-center">
                  <div className="w-72 h-72 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center">
                    <div className="w-64 h-64 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 rounded-full flex items-center justify-center">
                      <span className="text-6xl font-bold gradient-text">F</span>
                    </div>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-2 border-dashed border-primary-300 dark:border-primary-600 rounded-full"
                />
              </div>

              {/* Contact Info */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                  <span className="font-medium">📞</span>
                  <span>+91 8891326771</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                  <span className="font-medium">📧</span>
                  <span>firoosa123@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                  <span className="font-medium">🌐</span>
                  <a 
                    href="https://github.com/firoosa" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    github.com/firoosa
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Profile Summary */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Python Full Stack Developer
              </h3>
              
              <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  A highly skilled and results-oriented Python Full Stack Developer with demonstrable expertise in building robust, scalable, and secure web applications.
                </p>
                <p>
                  Proficient in leveraging React.js for dynamic front-end development, Django for powerful back-end frameworks, and MySQL for efficient data management.
                </p>
                <p>
                  Adept at integrating REST APIs, implementing secure authentication systems, and utilizing modern development tools to optimize workflows and enhance project delivery.
                </p>
                <p>
                  A collaborative team player committed to applying technical acumen to complex, real-world challenges and contributing to organizational growth.
                </p>
              </div>

              {/* Education */}
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Education</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Bachelor of Arts in English</span> (Pursuing Graduation)
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  Calicut University – Distance Education
                </p>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg mb-4">
                  <stat.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.number}
                </h3>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                  {stat.label}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
