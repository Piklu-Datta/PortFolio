import React from "react";
import TypingText from "../Component/TypingText";

const Home = () => {
  const researchInterests = [
    { 
      title: "Artificial Intelligence", 
      desc: "Designing intelligent algorithms for decision-making and automation systems.", 
      icon: "🤖" 
    },
    { 
      title: "Computer Vision", 
      desc: "Developing advanced models for object detection, segmentation, and medical imaging applications.", 
      icon: "👁️" 
    },
    { 
      title: "Deep Learning", 
      desc: "Exploring CNNs, Transformers, and multimodal architectures for real-world applications.", 
      icon: "🧠" 
    },
    { 
      title: "Natural Language Processing", 
      desc: "Building systems for text understanding, generation, and automated summarization.", 
      icon: "💬" 
    },
    { 
      title: "Medical Image Analysis", 
      desc: "Applying AI methodologies to assist in disease diagnosis and biomedical image interpretation.", 
      icon: "🩺" 
    },
    { 
      title: "Edge & Cloud AI", 
      desc: "Optimizing AI models for efficient deployment on resource-constrained devices.", 
      icon: "☁️" 
    },
  ];

  const researchProjects = [
    {
      title: "CurrenSee – Automated Currency Recognition System",
      desc: "A deep learning-based Bangladeshi currency recognition system using convolutional neural networks for real-time classification and accessibility enhancement.",
      img: "/taka.jpg",
      tags: ["Computer Vision", "CNN", "Real-time Systems"]
    },
    {
      title: "ScabAI – Skin Disease Detection Framework",
      desc: "A CNN-powered diagnostic model for detecting and classifying scabies skin disease using dermoscopic images, improving early diagnosis accuracy.",
      img: "/scab.jpg",
      tags: ["Medical AI", "Deep Learning", "Healthcare"]
    },
    {
      title: "Academic Portfolio Platform",
      desc: "A responsive research portfolio built with modern web technologies to showcase academic projects and research contributions.",
      img: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600",
      tags: ["Web Development", "React", "Tailwind CSS"]
    },
  ];

  const professionalLinks = [
    { 
      name: "ORCID", 
      icon: "https://upload.wikimedia.org/wikipedia/commons/0/06/ORCID_iD.svg", 
      url: "#" 
    },
    { 
      name: "LinkedIn", 
      icon: "https://cdn-icons-png.flaticon.com/512/174/174857.png", 
      url: "#" 
    },
    { 
      name: "Google Scholar", 
      icon: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Scholar_logo.svg", 
      url: "#" 
    },
    { 
      name: "ResearchGate", 
      icon: "https://upload.wikimedia.org/wikipedia/commons/5/5e/ResearchGate_icon_SVG.svg", 
      url: "#" 
    },
    { 
      name: "GitHub", 
      icon: "https://cdn-icons-png.flaticon.com/512/733/733553.png", 
      url: "#" 
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                  Mrithunjoy Das
                  <span className="block text-blue-400 mt-2">Shiblu</span>
                </h1>
                
                <div className="text-xl lg:text-2xl text-gray-300 font-medium">
                  <TypingText
                    words={[
                      "Machine Learning Researcher",
                      "AI Specialist",
                      "Deep Learning Engineer",
                      "Computer Vision Expert"
                    ]}
                    speed={2000}
                  />
                </div>
              </div>

              <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
                Passionate about developing intelligent systems and solving complex real-world problems 
                through cutting-edge artificial intelligence research and applications.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="/projects"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 text-center"
                >
                  View Research Projects
                </a>
                <a
                  href="/publications"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 text-center"
                >
                  Research Publications
                </a>
              </div>
            </div>

            {/* Profile Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500"
                    alt="Mrithunjoy Das Shiblu"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -inset-4 bg-blue-500/20 rounded-2xl -z-10 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Interests */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Research Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized research areas in artificial intelligence and machine learning 
              with practical applications across multiple domains.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {researchInterests.map((interest, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {interest.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {interest.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {interest.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Projects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Featured Research Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Selected projects demonstrating practical applications of AI research 
              and innovative problem-solving approaches.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {researchProjects.map((project, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-200"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 leading-tight">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {project.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/projects"
              className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-300"
            >
              View All Projects
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4">Mrithunjoy Das Shiblu</h3>
                <p className="text-gray-300 leading-relaxed">
                  Research Assistant, BioIntelliLab<br />
                  Department of Computer Science & Engineering<br />
                  Comilla University, Bangladesh
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3 text-gray-200">Contact</h4>
                <a 
                  href="mailto:mrithunjoyshiblu@gmail.com"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  mrithunjoyshiblu@gmail.com
                </a>
              </div>
            </div>

            {/* Professional Links & CV */}
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-4 text-gray-200">Professional Profiles</h4>
                <div className="flex flex-wrap gap-4">
                  {professionalLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-all duration-300 hover:scale-110"
                      title={link.name}
                    >
                      <img 
                        src={link.icon} 
                        alt={link.name}
                        className="w-5 h-5 invert"
                      />
                    </a>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 text-center"
                >
                  View Online CV
                </a>
                <a
                  href="/cv.pdf"
                  download
                  className="border border-gray-600 text-gray-300 hover:bg-gray-800 font-semibold px-6 py-3 rounded-lg transition-all duration-300 text-center"
                >
                  Download CV
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-gray-800 text-center">
            <p className="text-gray-400">
              © {new Date().getFullYear()} Mrithunjoy Das Shiblu. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;