import React from "react";

const Publications = () => {
  const publications = [
    {
      id: 1,
      title: "CurrenSee: Identify Currency From Images",
      status: "Under Review",
      journal: "DoSCI-2025, Springer LNNS series",
      authors: [
        { name: "Mrithunjoy Das Shiblu", corresponding: true },
        { name: "Partha Chakraborty", corresponding: false },
        { name: "Suprama Roy", corresponding: false }
      ],
      abstract: "This paper presents CurrenSee, an automated currency recognition system for Bangladeshi banknotes using deep learning techniques. The system employs Convolutional Neural Networks (CNN) to accurately identify and classify eight different currency denominations, demonstrating practical applications in financial institutions and automated currency handling systems.",
      keywords: ["Currency Recognition", "Deep Learning", "CNN", "Computer Vision", "Bangladeshi Banknotes"],
      timeline: "Submitted: December 2024 | Decision: Expected March 2025",
      publisher: "Springer Nature",
      series: "Lecture Notes in Networks and Systems",
      impact: "Scopus Indexed, CCIS Series",
      link: "#",
      category: "Computer Vision",
      type: "conference"
    },
    {
      id: 2,
      title: "NetraGAN: A Novel Approach to Ocular Disease Detection with GAN and Deep Learning",
      status: "Under Review",
      journal: "Biological and Biomedical Data Analysis and Insights Track, 2025",
      authors: [
        { name: "Tanmoy Mondal", corresponding: true },
        { name: "Partha Chakraborty", corresponding: false },
        { name: "Mrithunjoy Das Shiblu", corresponding: false }
      ],
      abstract: "NetraGAN introduces an innovative framework for ocular disease detection by combining Generative Adversarial Networks (GANs) with deep learning architectures. The approach enhances diagnostic accuracy through synthetic data generation and advanced feature extraction, addressing challenges in medical image analysis for ophthalmology.",
      keywords: ["Medical Imaging", "GAN", "Ocular Disease", "Deep Learning", "Healthcare AI"],
      timeline: "Submitted: January 2025 | Decision: Expected April 2025",
      publisher: "International Conference on Biological and Biomedical Data Analysis",
      category: "Medical AI",
      link: "#",
      type: "conference"
    }
  ];

  const stats = {
    total: publications.length,
    underReview: publications.filter(pub => pub.status === "Under Review").length,
    conferences: publications.filter(pub => pub.type === "conference").length,
    journals: publications.filter(pub => pub.type === "journal").length
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Research Publications</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conference papers under review in computer vision and medical AI applications
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">{stats.total}</div>
            <div className="text-gray-600 text-sm">Total Publications</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
            <div className="text-2xl font-bold text-orange-600 mb-2">{stats.underReview}</div>
            <div className="text-gray-600 text-sm">Under Review</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">{stats.conferences}</div>
            <div className="text-gray-600 text-sm">Conference Papers</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
            <div className="text-2xl font-bold text-purple-600 mb-2">{stats.journals}</div>
            <div className="text-gray-600 text-sm">Journal Papers</div>
          </div>
        </div>

        {/* Publications List */}
        <div className="space-y-8">
          {publications.map((publication) => (
            <div 
              key={publication.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Publication Header */}
              <div className="bg-gradient-to-r from-blue-50 to-gray-50 p-6 border-b border-gray-200">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center flex-wrap gap-3 mb-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        publication.status === 'Under Review' 
                          ? 'bg-orange-100 text-orange-800 border border-orange-200'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {publication.status}
                      </span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                        {publication.category}
                      </span>
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                        Conference Paper
                      </span>
                      {publication.publisher === "Springer Nature" && (
                        <span className="px-3 py-1 bg-purple-100 text-purple-800 text-sm font-medium rounded-full">
                          Springer LNNS
                        </span>
                      )}
                    </div>
                    
                    <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3 leading-tight">
                      {publication.title}
                    </h2>
                    
                    <p className="text-gray-700 font-medium mb-2">
                      {publication.journal}
                    </p>
                    
                    {publication.publisher && (
                      <p className="text-gray-600 text-sm mb-2">
                        Publisher: <span className="font-semibold">{publication.publisher}</span>
                        {publication.series && ` • ${publication.series}`}
                      </p>
                    )}
                    
                    {publication.impact && (
                      <p className="text-green-600 text-sm font-medium">
                        {publication.impact}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Publication Content */}
              <div className="p-6">
                {/* Authors */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <svg className="w-4 h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                    </svg>
                    Authors
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {publication.authors.map((author, index) => (
                      <span 
                        key={index}
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${
                          author.corresponding 
                            ? 'bg-blue-100 text-blue-800 border border-blue-200'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {author.name}
                        {author.corresponding && (
                          <span className="ml-1 text-xs text-blue-600">*</span>
                        )}
                      </span>
                    ))}
                  </div>
                  {publication.authors.some(a => a.corresponding) && (
                    <p className="text-gray-500 text-xs mt-2">* Corresponding author</p>
                  )}
                </div>

                {/* Abstract */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <svg className="w-4 h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    Abstract
                  </h3>
                  <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-200">
                    {publication.abstract}
                  </p>
                </div>

                {/* Keywords */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {publication.keywords.map((keyword, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm rounded-full font-medium shadow-sm"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Timeline and Actions */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between pt-4 border-t border-gray-200">
                  <div className="mb-4 lg:mb-0">
                    <p className="text-sm text-gray-600 font-medium">
                      {publication.timeline}
                    </p>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      View Details
                    </button>
                    <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      PDF
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Information */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Publication Venues</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Springer Lecture Notes in Networks and Systems
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  Scopus Indexed Publication
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  CCIS Series (Computer Science)
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  International Conference Proceedings
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                </svg>
                Biological and Biomedical Data Analysis
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Specialized in Medical AI Research
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Peer-Reviewed Conference Track
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Focus on Healthcare Applications
                </li>
              </ul>
            </div>
          </div>

          {/* Note about Journal Papers */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-blue-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <p className="text-blue-800 text-sm">
                <strong>Note:</strong> Currently focusing on conference publications with plans to expand to journal publications in the future.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Publications;