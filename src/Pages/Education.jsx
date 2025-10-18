import React from "react";

const Education = () => {
  const educationData = [
    {
      institution: "Comilla University",
      location: "Cumilla, Bangladesh",
      degree: "Bachelor of Science in Computer Science and Engineering",
      cgpa: "CGPA: 3.43/4.00",
      duration: "January 2020 - April 2025",
      achievements: [
        "Specialized in Artificial Intelligence and Machine Learning",
        "Coursework: Deep Learning, Computer Vision, Natural Language Processing, Data Mining",
        "Research Assistant at BioIntelliLab",
        "Member of Computer Society of Comilla University"
      ],
      icon: "🎓"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Education</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Academic background and qualifications in Computer Science & Engineering
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1 w-1 h-full bg-blue-200"></div>
          
          {educationData.map((edu, index) => (
            <div key={index} className="relative mb-12">
              {/* Timeline dot */}
              <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 -translate-y-4 w-8 h-8 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10"></div>
              
              {/* Content Card */}
              <div className="ml-20 md:ml-0 md:flex md:items-center md:justify-between">
                {/* Left side for desktop */}
                <div className="md:w-5/12 md:pr-8 md:text-right">
                  <div className="mb-4 md:mb-0">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full mb-2">
                      {edu.duration}
                    </span>
                  </div>
                </div>

                {/* Center icon for desktop */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 z-20">
                  <div className="w-12 h-12 bg-white border-4 border-blue-600 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-lg">{edu.icon}</span>
                  </div>
                </div>

                {/* Right side for desktop / Full width for mobile */}
                <div className="md:w-5/12 bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300">
                  {/* Mobile icon */}
                  <div className="md:hidden w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                    <span className="text-white text-lg">{edu.icon}</span>
                  </div>

                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {edu.institution}
                  </h2>
                  
                  <p className="text-gray-600 mb-3 font-medium">
                    {edu.location}
                  </p>
                  
                  <h3 className="text-lg font-semibold text-blue-600 mb-2">
                    {edu.degree}
                  </h3>
                  
                  <div className="flex items-center mb-4">
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-semibold rounded-full">
                      {edu.cgpa}
                    </span>
                  </div>

                  {/* Achievements */}
                  <div className="mt-6">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <svg className="w-4 h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Key Achievements & Activities
                    </h4>
                    <ul className="space-y-2">
                      {edu.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start text-gray-600">
                          <svg className="w-4 h-4 mr-2 mt-1 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Status Badge */}
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Status</span>
                      <span className="px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
                        Expected Graduation: April 2025
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info Section */}
        <div className="mt-16 bg-white rounded-xl shadow-lg border border-gray-200 p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Academic Focus</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Core Competencies
              </h4>
              <div className="flex flex-wrap gap-2">
                {["Machine Learning", "Deep Learning", "Computer Vision", "Natural Language Processing", "Data Structures", "Algorithms"].map((skill, idx) => (
                  <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                Academic Performance
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Current CGPA</span>
                  <span className="font-semibold text-green-600">3.43/4.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Class Standing</span>
                  <span className="font-semibold text-blue-600">Upper Division</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Thesis Status</span>
                  <span className="font-semibold text-orange-600">In Progress</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;