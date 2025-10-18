import React from "react";

const Experience = () => {
  const experienceData = [
    {
      category: "Competitive Programming",
      icon: "⚡",
      skills: [
        {
          name: "Algorithm Design & Analysis",
          level: "Advanced",
          description: "Complex problem-solving using data structures and algorithms"
        },
        {
          name: "Code Optimization",
          level: "Advanced",
          description: "Efficient memory and time complexity optimization techniques"
        },
        {
          name: "Mathematical Computing",
          level: "Intermediate",
          description: "Numerical methods and mathematical problem-solving"
        }
      ],
      platforms: ["Codeforces", "LeetCode", "HackerRank", "AtCoder"]
    }
  ];

  const technicalSkills = [
    {
      category: "Programming Languages",
      icon: "💻",
      skills: [
        { name: "C/C++", level: 90, experience: "Advanced System Programming" },
        { name: "Python", level: 95, experience: "ML/DL Development & Scripting" },
        { name: "Java", level: 80, experience: "Enterprise Applications" },
        { name: "Assembly Language", level: 70, experience: "Low-level System Programming" }
      ]
    },
    {
      category: "Machine Learning & AI Frameworks",
      icon: "🤖",
      skills: [
        { name: "TensorFlow", level: 85, experience: "Deep Learning Models" },
        { name: "PyTorch", level: 88, experience: "Research & Prototyping" },
        { name: "Scikit-learn", level: 90, experience: "Traditional ML Algorithms" },
        { name: "Keras", level: 82, experience: "Rapid Model Development" }
      ]
    },
    {
      category: "AI/ML Specializations",
      icon: "🎯",
      skills: [
        { name: "Machine Learning", level: 90, experience: "Supervised & Unsupervised Learning" },
        { name: "Deep Learning", level: 88, experience: "Neural Networks & Architectures" },
        { name: "Natural Language Processing", level: 85, experience: "Text Analysis & Generation" },
        { name: "Medical Imaging", level: 85, experience: "Computer Vision in Healthcare" },
        { name: "Computer Vision", level: 87, experience: "Image Processing & Analysis" }
      ]
    }
  ];

  const cseFundamentals = [
    {
      category: "Core Computer Science Fundamentals",
      icon: "🔬",
      skills: [
        {
          name: "Data Structures & Algorithms",
          level: 92,
          description: "Arrays, Linked Lists, Trees, Graphs, Sorting, Searching, Dynamic Programming",
          topics: ["Time Complexity Analysis", "Graph Algorithms", "DP Optimization", "Advanced Data Structures"]
        },
        {
          name: "Database Management Systems",
          level: 88,
          description: "SQL, NoSQL, Database Design, Normalization, Transactions, Indexing",
          topics: ["Relational Algebra", "ACID Properties", "Query Optimization", "Database Security"]
        },
        {
          name: "Compiler Design",
          level: 78,
          description: "Lexical Analysis, Syntax Parsing, Semantic Analysis, Code Generation",
          topics: ["Finite Automata", "Context-Free Grammars", "Intermediate Code", "Optimization Techniques"]
        },
        {
          name: "Computer Architecture",
          level: 82,
          description: "CPU Design, Memory Hierarchy, Instruction Sets, Pipeline Processing",
          topics: ["Assembly Programming", "Cache Memory", "I/O Systems", "Parallel Processing"]
        },
        {
          name: "Operating Systems",
          level: 85,
          description: "Process Management, Memory Allocation, File Systems, Concurrency",
          topics: ["Scheduling Algorithms", "Virtual Memory", "Deadlock Handling", "System Calls"]
        },
        {
          name: "Computer Networks",
          level: 83,
          description: "Network Protocols, TCP/IP Stack, Routing Algorithms, Network Security",
          topics: ["OSI Model", "Socket Programming", "Wireless Networks", "Network Topologies"]
        }
      ]
    }
  ];

  const projects = [
    {
      name: "Competitive Programming Solutions",
      description: "Solved 500+ problems across various online judges with optimized solutions",
      technologies: ["C++", "Python", "Algorithms", "Data Structures"],
      achievements: ["Top 10% in University Programming Contests", "Consistent 3-star rating on CodeChef"]
    },
    {
      name: "ML Research Projects",
      description: "Developed and implemented various machine learning models for computer vision and NLP tasks",
      technologies: ["Python", "TensorFlow", "PyTorch", "OpenCV"],
      achievements: ["Published research papers", "Real-world healthcare applications"]
    },
    {
      name: "Database Management System",
      description: "Designed and implemented a relational database system with optimized queries and transactions",
      technologies: ["SQL", "MySQL", "Database Design", "Normalization"],
      achievements: ["Efficient query processing", "ACID compliance implementation"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Technical Experience</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive computer science expertise spanning competitive programming, machine learning, and core fundamentals
          </p>
        </div>

        {/* Competitive Programming Section */}
        <div className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">⚡</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Competitive Programming</h2>
                <p className="text-gray-600">Advanced problem-solving and algorithmic thinking</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              {experienceData[0].skills.map((skill, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">{skill.name}</h3>
                  <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full mb-3">
                    {skill.level}
                  </span>
                  <p className="text-gray-600 text-sm">{skill.description}</p>
                </div>
              ))}
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Active Platforms</h4>
              <div className="flex flex-wrap gap-3">
                {experienceData[0].platforms.map((platform, index) => (
                  <span key={index} className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-sm font-medium shadow-sm">
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CSE Fundamentals Section */}
        <div className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">🔬</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Core Computer Science Fundamentals</h2>
                <p className="text-gray-600">Strong theoretical foundation in computer science principles</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cseFundamentals[0].skills.map((skill, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:shadow-md transition-all duration-300">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-gray-900 text-lg">{skill.name}</h3>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full">
                      {skill.level}%
                    </span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4">{skill.description}</p>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 text-sm mb-2">Key Topics:</h4>
                    <div className="flex flex-wrap gap-1">
                      {skill.topics.map((topic, topicIndex) => (
                        <span key={topicIndex} className="px-2 py-1 bg-white text-gray-700 text-xs rounded border">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Skills Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Technical Proficiency</h2>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {technicalSkills.map((category, categoryIndex) => (
              <div key={categoryIndex} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-xl">{category.icon}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{category.category}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-gray-900">{skill.name}</span>
                        <span className="text-sm font-semibold text-blue-600">{skill.level}%</span>
                      </div>
                      
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                      
                      <p className="text-xs text-gray-500">{skill.experience}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Highlights */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Project Highlights</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{project.name}</h3>
                <p className="text-gray-600 mb-4 text-sm">{project.description}</p>
                
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2 text-sm">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2 text-sm">Key Achievements</h4>
                  <ul className="space-y-1">
                    {project.achievements.map((achievement, achievementIndex) => (
                      <li key={achievementIndex} className="flex items-start text-xs text-gray-600">
                        <svg className="w-3 h-3 mr-2 mt-0.5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Expertise */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-6 text-center">Technical Competencies</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Algorithm Design", desc: "Optimized solutions for complex problems" },
              { name: "System Architecture", desc: "Low-level and high-level system design" },
              { name: "Data Management", desc: "Database design and query optimization" },
              { name: "Research Implementation", desc: "Theoretical concepts to practical solutions" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">{item.name}</h3>
                <p className="text-blue-100 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;