import React from 'react';
import { Code, Globe, Database, Users } from 'lucide-react';

const Skill = () => {
  const technicalSkills = [
    { category: "Programming Languages", skills: ["C", "JavaScript", "SQL"] },
    { category: "Web Development", skills: ["HTML", "CSS", "JavaScript", "PHP", "Bootstrap", "React.js"] },
    { category: "Database & Tools", skills: ["MySQL", "MS Office Suite", "Excel"] },
  ];

  const softSkills = [
    "Strong Communication",
    "Time Management",
    "Adaptability",
    "Team Leadership",
    "Problem Solving"
  ];

  return (
    <div className="space-y-8">
      {/* Skills Section */}
      <section id="skills" className="bg-white rounded-2xl shadow-xl p-6">
        <div className="flex items-center mb-8">
          <div className="bg-orange-100 p-3 rounded-lg mr-4">
            <Code className="w-6 h-6 text-orange-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">SKILLS</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Technical Skills */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Globe className="w-5 h-5 mr-2 text-blue-500" />
              Technical Skills
            </h2>
            <div className="space-y-6">
              {technicalSkills.map((skillGroup, index) => (
                <div key={index}>
                  <h3 className="font-medium text-gray-700 mb-2">{skillGroup.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Users className="w-5 h-5 mr-2 text-green-500" />
              Soft Skills
            </h2>
            <div className="space-y-3">
              {softSkills.map((skill, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="bg-white rounded-2xl shadow-xl p-6">
        <div className="flex items-center mb-6">
          <div className="bg-indigo-100 p-3 rounded-lg mr-4">
            <Database className="w-6 h-6 text-indigo-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">EDUCATION</h1>
        </div>

        <div className="bg-gradient from-indigo-50 to-white p-6 rounded-xl border border-indigo-100">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-800">
                B.E (Computer Science and Engineering)
              </h3>
              <p className="text-gray-600">Chennai Institute of Technology, Chennai</p>
            </div>
            <div className="mt-2 md:mt-0">
              <span className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg font-semibold">
                Percentage: 68%
              </span>
            </div>
          </div>
          <div className="flex items-center text-gray-600">
            <span className="mr-4">🎓</span>
            <span>Year of Completion: 2020</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Skill;