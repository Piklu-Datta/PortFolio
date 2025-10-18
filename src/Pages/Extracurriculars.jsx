import React from "react";

const Extracurricular = () => {
  const activities = [
    {
      id: 1,
      organization: "Comilla Badminton Academy",
      role: "Active Member & Champion",
      duration: "January 2020 - Present",
      description: "Active member of premier badminton academy with championship achievements and mentorship responsibilities.",
      responsibilities: [
        "Provide technical coaching to beginners on shots, rallies, and footwork techniques",
        "Mentor and guide new players in developing fundamental badminton skills",
        "Demonstrate advanced exercises and training methodologies",
        "Foster supportive learning environment for skill development",
        "Participate in competitive tournaments and championship events"
      ],
      achievements: [
        "Achieved championship titles in academy tournaments",
        "Successfully mentored 20+ beginners in foundational techniques",
        "Maintained consistent active participation for 4+ years"
      ],
      skills: ["Sports Coaching", "Mentorship", "Team Leadership", "Technical Training", "Competitive Sports"],
      icon: "🏸",
      category: "Sports & Athletics"
    },
    {
      id: 2,
      organization: "Comilla University IT Society",
      role: "Active Member",
      duration: "January 2023 - Present",
      description: "Active participant in university's premier IT community promoting technological innovation and skill development.",
      responsibilities: [
        "Participate in IT knowledge sharing sessions and technical workshops",
        "Collaborate on creative projects and innovative technology solutions",
        "Engage in leadership development programs and skill enhancement activities",
        "Contribute to organizing technical fests and programming competitions",
        "Support hands-on learning activities for fellow students"
      ],
      achievements: [
        "Active involvement in society events and technical initiatives",
        "Contributed to organizing successful university tech fests",
        "Enhanced technical and leadership skills through society activities"
      ],
      skills: ["Technical Collaboration", "Event Organization", "Leadership", "Knowledge Sharing", "Community Building"],
      icon: "💻",
      category: "Technical Community"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Extracurricular Activities</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Leadership, sports, and community engagement activities demonstrating well-rounded personal development
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {activities.map((activity) => (
            <div 
              key={activity.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Activity Header */}
              <div className="bg-gradient-to-r from-blue-50 to-gray-50 p-6 border-b border-gray-200">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">{activity.icon}</span>
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">{activity.organization}</h2>
                      <p className="text-blue-600 font-medium">{activity.role}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                    {activity.category}
                  </span>
                </div>
                <div className="mt-4 flex items-center text-gray-600">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm font-medium">{activity.duration}</span>
                </div>
              </div>

              {/* Activity Content */}
              <div className="p-6">
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {activity.description}
                </p>

                {/* Responsibilities */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Key Responsibilities & Contributions
                  </h3>
                  <ul className="space-y-2">
                    {activity.responsibilities.map((responsibility, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                        {responsibility}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Achievements */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <svg className="w-4 h-4 mr-2 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    Key Achievements
                  </h3>
                  <ul className="space-y-2">
                    {activity.achievements.map((achievement, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills Developed */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <svg className="w-4 h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.672 1.911a1 1 0 10-1.932.518l.259.966a1 1 0 001.932-.518l-.26-.966zM2.429 4.74a1 1 0 10-.517 1.932l.966.259a1 1 0 00.517-1.932l-.966-.26zm8.814-.569a1 1 0 00-1.415-1.414l-.707.707a1 1 0 101.415 1.415l.707-.708zm-7.071 7.072l.707-.707A1 1 0 003.465 9.12l-.708.707a1 1 0 001.415 1.415zm3.2-5.171a1 1 0 00-1.3 1.3l4 10a1 1 0 001.823.075l1.38-2.759 3.018 3.02a1 1 0 001.414-1.415l-3.019-3.02 2.76-1.379a1 1 0 00-.076-1.822l-10-4z" clipRule="evenodd" />
                    </svg>
                    Skills Developed
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {activity.skills.map((skill, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Skills Summary */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Transferable Skills Developed</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                category: "Leadership & Mentorship",
                skills: ["Team Guidance", "Skill Development", "Mentorship", "Training"],
                icon: "👥",
                color: "from-blue-500 to-blue-600"
              },
              {
                category: "Technical Collaboration",
                skills: ["Knowledge Sharing", "Team Projects", "Technical Workshops", "Innovation"],
                icon: "🤝",
                color: "from-green-500 to-green-600"
              },
              {
                category: "Event Management",
                skills: ["Organization", "Coordination", "Planning", "Execution"],
                icon: "📅",
                color: "from-purple-500 to-purple-600"
              },
              {
                category: "Personal Development",
                skills: ["Discipline", "Time Management", "Communication", "Adaptability"],
                icon: "🌟",
                color: "from-orange-500 to-orange-600"
              }
            ].map((section, index) => (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 bg-gradient-to-r ${section.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-2xl text-white">{section.icon}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-3">{section.category}</h3>
                <div className="space-y-1">
                  {section.skills.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className="block text-sm text-gray-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Statement */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-lg p-8 text-white text-center">
          <h3 className="text-xl font-bold mb-4">Holistic Development</h3>
          <p className="text-blue-100 leading-relaxed max-w-2xl mx-auto">
            These extracurricular activities complement my technical expertise by developing essential soft skills, 
            leadership qualities, and community engagement experience—creating a well-rounded profile for both 
            academic and professional success.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Extracurricular;