import React from "react";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Graphify",
      subtitle: "NLP-based Sentence to Graph Visualization System",
      description: "An advanced natural language processing system that converts textual sentences into graphical representations for enhanced structural analysis and visualization.",
      features: [
        "Identifies and extracts key sentence components and relationships",
        "Converts plain text into interactive graphical representations",
        "Supports multiple input formats including Microsoft Word documents and images",
        "Enables versatile text-to-graph visualization for linguistic analysis"
      ],
      technologies: ["Python", "NLP", "NetworkX", "spaCy", "Computer Vision", "OCR"],
      category: "Natural Language Processing",
      status: "Completed",
      github: "#",
      demo: "#",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500",
      icon: "📊"
    },
    {
      id: 2,
      title: "CurrenSee",
      subtitle: "Automated Bangladeshi Currency Recognition System",
      description: "A deep learning-based automated system for accurate recognition and classification of Bangladeshi currency denominations using computer vision techniques.",
      features: [
        "Utilizes Convolutional Neural Networks (CNN) for high-accuracy identification",
        "Recognizes eight different Bangladeshi currency denominations",
        "Designed for practical deployment in financial and service industries",
        "Enhances efficiency and reduces human errors in currency handling processes"
      ],
      technologies: ["Python", "TensorFlow", "CNN", "OpenCV", "Deep Learning", "Computer Vision"],
      category: "Computer Vision",
      status: "Completed",
      github: "#",
      demo: "#",
      image: "/taka.jpg",
      icon: "💰",
      applications: ["Banks", "Currency Exchange Services", "Hotels", "ATMs", "Retail"]
    },
    {
      id: 3,
      title: "TextForeCaster",
      subtitle: "Bilingual Text Prediction System",
      description: "An intelligent text prediction system using LSTM architecture that provides contextual word and sentence predictions in both Bangla and English languages.",
      features: [
        "Implements Long Short-Term Memory (LSTM) architecture for sequence prediction",
        "Predicts next lines or word sequences based on input context",
        "Supports bilingual content in both Bangla and English languages",
        "Enables efficient multilingual text composition and automation"
      ],
      technologies: ["Python", "LSTM", "TensorFlow", "NLP", "Bilingual Processing", "Keras"],
      category: "Natural Language Processing",
      status: "Completed",
      github: "#",
      demo: "#",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=500",
      icon: "🔮"
    },
    {
      id: 4,
      title: "ScabAI",
      subtitle: "Automated Scabies Detection System",
      description: "A deep learning-based diagnostic system for automated detection of scabies infection from clinical skin images with high accuracy and privacy preservation.",
      features: [
        "Utilizes VGG16 architecture with transfer learning techniques",
        "Achieves 91% classification accuracy in scabies detection",
        "Implements advanced image preprocessing, noise reduction, and augmentation",
        "Designed with privacy-focused dataset curation for hand images"
      ],
      technologies: ["Python", "VGG16", "Transfer Learning", "TensorFlow", "Medical Imaging", "OpenCV"],
      category: "Medical AI",
      status: "Completed",
      github: "#",
      demo: "#",
      image: "/scab.jpg",
      icon: "🩺",
      metrics: ["91% Accuracy", "Medical Grade", "Privacy-Focused"]
    }
  ];

  const categories = [
    { name: "All", count: projects.length },
    { name: "Natural Language Processing", count: projects.filter(p => p.category === "Natural Language Processing").length },
    { name: "Computer Vision", count: projects.filter(p => p.category === "Computer Vision").length },
    { name: "Medical AI", count: projects.filter(p => p.category === "Medical AI").length }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Research Projects</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Innovative AI and machine learning projects demonstrating practical applications 
            in natural language processing, computer vision, and healthcare technology.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Project Header */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                      <span className="text-lg">{project.icon}</span>
                    </div>
                    <span className="px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                  <p className="text-blue-200 text-sm">{project.subtitle}</p>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Key Features */}
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                    <svg className="w-4 h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Key Features
                  </h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full border border-gray-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Special Sections for Specific Projects */}
                {project.applications && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Target Applications</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.applications.map((app, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.metrics && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Performance Metrics</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.metrics.map((metric, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full font-medium"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Project Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'Completed' 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {project.status}
                  </span>
                  
                  <div className="flex space-x-3">
                    <a
                      href={project.github}
                      className="flex items-center text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
                    >
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                      </svg>
                      Code
                    </a>
                    <a
                      href={project.demo}
                      className="flex items-center text-blue-600 hover:text-blue-700 transition-colors text-sm font-medium"
                    >
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-lg p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">{projects.length}</div>
              <div className="text-blue-200 text-sm">Total Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">2</div>
              <div className="text-blue-200 text-sm">NLP Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">91%</div>
              <div className="text-blue-200 text-sm">Best Accuracy</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">4+</div>
              <div className="text-blue-200 text-sm">AI Domains</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;