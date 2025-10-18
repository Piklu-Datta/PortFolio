import React from "react";

const Awards = () => {
  const awards = [
    {
      id: 1,
      title: "2nd Runner Up, Independence Day Intra University Programming Contest",
      year: "2022",
      organization: "Comilla University",
      description: "Secured 2nd Runner Up position in the university-wide programming competition held during Independence Day celebrations, demonstrating exceptional problem-solving and algorithmic skills.",
      category: "Technical Competition",
      icon: "🏆",
      level: "University Level",
      skills: ["Algorithm Design", "Problem Solving", "Competitive Programming", "Time Management"],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500"
    },
    {
      id: 2,
      title: "Runner Up, Badminton Championship",
      year: "2022",
      organization: "Comilla Badminton Academy",
      description: "Achieved Runner Up position in the annual badminton championship, showcasing sportsmanship, technical skills, and competitive excellence in athletic performance.",
      category: "Sports Achievement",
      icon: "🎯",
      level: "Academy Level",
      skills: ["Sportsmanship", "Technical Skills", "Competitive Spirit", "Physical Fitness"],
      image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=500"
    }
  ];

  const awardStats = {
    total: awards.length,
    technical: awards.filter(award => award.category === "Technical Competition").length,
    sports: awards.filter(award => award.category === "Sports Achievement").length,
    university: awards.filter(award => award.level === "University Level").length
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Awards & Achievements</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Recognition of excellence in technical competitions and sports achievements
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">{awardStats.total}</div>
            <div className="text-gray-600 text-sm">Total Awards</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">{awardStats.technical}</div>
            <div className="text-gray-600 text-sm">Technical Awards</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
            <div className="text-2xl font-bold text-orange-600 mb-2">{awardStats.sports}</div>
            <div className="text-gray-600 text-sm">Sports Awards</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
            <div className="text-2xl font-bold text-purple-600 mb-2">{awardStats.university}</div>
            <div className="text-gray-600 text-sm">University Level</div>
          </div>
        </div>

        {/* Awards Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {awards.map((award) => (
            <div 
              key={award.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Award Header with Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={award.image}
                  alt={award.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <span className="text-2xl">{award.icon}</span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 flex flex-col space-y-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    award.category === 'Technical Competition' 
                      ? 'bg-blue-100 text-blue-800 border border-blue-200'
                      : 'bg-orange-100 text-orange-800 border border-orange-200'
                  }`}>
                    {award.category}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">
                    {award.level}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-1 leading-tight">
                    {award.title}
                  </h3>
                  <p className="text-blue-200 text-sm">{award.organization} • {award.year}</p>
                </div>
              </div>

              {/* Award Content */}
              <div className="p-6">
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {award.description}
                </p>

                {/* Skills Demonstrated */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <svg className="w-4 h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    Skills Demonstrated
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {award.skills.map((skill, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full border border-gray-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Achievement Level */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {award.level} Achievement
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Categories */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Achievement Categories</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white">💻</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Technical Excellence</h3>
              <p className="text-gray-600 mb-4">
                Recognition in programming competitions demonstrating strong problem-solving abilities, 
                algorithmic thinking, and technical proficiency in computer science.
              </p>
              <div className="flex justify-center space-x-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">Programming</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">Algorithms</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">Problem Solving</span>
              </div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white">🏸</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Athletic Achievement</h3>
              <p className="text-gray-600 mb-4">
                Success in competitive sports showcasing discipline, teamwork, physical fitness, 
                and dedication to excellence beyond academic pursuits.
              </p>
              <div className="flex justify-center space-x-2">
                <span className="px-3 py-1 bg-orange-100 text-orange-800 text-sm rounded-full">Sportsmanship</span>
                <span className="px-3 py-1 bg-orange-100 text-orange-800 text-sm rounded-full">Discipline</span>
                <span className="px-3 py-1 bg-orange-100 text-orange-800 text-sm rounded-full">Teamwork</span>
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-lg p-8 text-white text-center">
          <h3 className="text-xl font-bold mb-4">Balanced Excellence</h3>
          <p className="text-blue-100 leading-relaxed max-w-2xl mx-auto">
            These achievements demonstrate a well-rounded profile with excellence in both technical domains 
            and extracurricular activities, highlighting diverse skills and commitment to personal growth 
            across multiple disciplines.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Awards;