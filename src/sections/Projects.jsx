import React from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink, FiCode, FiDatabase, FiSmartphone } from 'react-icons/fi'

const Projects = () => {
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

  const projects = [
    {
      title: "Netflix Clone",
      description: "A responsive Netflix-like UI with dynamic movie rows, user authentication, and movie detail pages.",
      image: "/api/placeholder/400/250",
      tech: ["React", "Firebase", "Redux"],
      features: [
        "Dynamic movie rows (Top Rated, Action, etc.)",
        "Firebase authentication system",
        "Redux for global state management",
        "User login/logout functionality",
        "Movie detail page with trailers",
        "Responsive design for all devices"
      ],
      github: "https://github.com/firoosa/netflix_clone",
      demo: "https://netflix-clone-git-master-firoosas-projects.vercel.app/",
      category: "Frontend"
    },
    {
      title: "eCommerce Website",
      description: "Full-stack eCommerce platform with product management, user authentication, and shopping cart functionality.",
      image: "/api/placeholder/400/250",
      tech: ["React", "Django", "MySQL"],
      features: [
        "Product listing and search",
        "User login/signup system",
        "Shopping cart with Redux",
        "Admin panel with Django Admin",
        "Order management system",
        "Payment integration ready"
      ],
      github: "https://github.com/firoosa/ecommerce-website",
      demo: "https://wed-lovat.vercel.app/",
      category: "Full Stack"
    },
    {
      title: "TailorX Web App",
      description: "Dual-login platform connecting tailors and customers with portfolio management and order tracking.",
      image: "/api/placeholder/400/250",
      tech: ["React", "Django", "SQLite"],
      features: [
        "Dual login system (Tailors & Customers)",
        "Image/video portfolio upload",
        "Order tracking dashboard",
        "Role-based access control",
        "CRUD operations for all entities",
        "Media management system"
      ],
      github: "https://github.com/firoosa/tailorx-app",
      demo: "https://tailorx-firoosa.vercel.app",
      category: "Full Stack"
    }
  ]

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Frontend":
        return FiCode
      case "Full Stack":
        return FiDatabase
      case "Mobile":
        return FiSmartphone
      default:
        return FiCode
    }
  }

  return (
    <section id="projects" className="section-padding bg-gray-50 dark:bg-gray-800">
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
              My <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A showcase of my recent work and side projects
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-secondary-500 mx-auto rounded-full mt-4"></div>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const CategoryIcon = getCategoryIcon(project.category)
              
              return (
                <motion.div
                  key={project.title}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -10 }}
                  className="bg-white dark:bg-gray-700 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  {/* Project Image */}
                  <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <CategoryIcon className="w-16 h-16 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-white dark:bg-gray-800 text-xs font-medium text-gray-700 dark:text-gray-300 rounded-full">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs font-medium rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Key Features:
                      </h4>
                      <ul className="space-y-1">
                        {project.features.slice(0, 3).map((feature, featureIndex) => (
                          <li key={featureIndex} className="text-xs text-gray-600 dark:text-gray-400 flex items-start">
                            <span className="text-primary-600 dark:text-primary-400 mr-2">•</span>
                            {feature}
                          </li>
                        ))}
                        {project.features.length > 3 && (
                          <li className="text-xs text-gray-500 dark:text-gray-500">
                            +{project.features.length - 3} more features
                          </li>
                        )}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center space-x-2 bg-gray-100 dark:bg-gray-600 hover:bg-gray-200 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg transition-colors duration-300"
                      >
                        <FiGithub className="w-4 h-4" />
                        <span className="text-sm font-medium">Code</span>
                      </motion.a>
                      
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white py-2 px-4 rounded-lg transition-colors duration-300"
                      >
                        <FiExternalLink className="w-4 h-4" />
                        <span className="text-sm font-medium">Demo</span>
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* View All Projects Button */}
          <motion.div 
            variants={itemVariants}
            className="text-center mt-12"
          >
            <motion.a
              href="https://github.com/firoosa"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-600 to-secondary-500 hover:from-primary-700 hover:to-secondary-600 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <FiGithub className="w-5 h-5" />
              <span>View All Projects on GitHub</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
