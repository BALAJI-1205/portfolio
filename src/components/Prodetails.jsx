import React from 'react';
import { Target, Briefcase, Award } from 'lucide-react';

const Prodetails = () => {
  return (
    <div className="space-y-8">
      {/* Objective Section */}
      <section id="personal" className="bg-white rounded-2xl shadow-xl p-6">
        <div className="flex items-center mb-6">
          <div className="bg-blue-100 p-3 rounded-lg mr-4">
            <Target className="w-6 h-6 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">OBJECTIVE</h1>
        </div>
        <p className="text-gray-700 text-lg leading-relaxed">
          To contribute to a progressive organization where I can enhance my skills and grow professionally while aligning with the company's objective. I aim to provide reliable technical support and leverage my academic background and internship experience in a challenging software development or data-driven role.
        </p>
      </section>

      {/* Experience Section */}
      <section id="experience" className="bg-white rounded-2xl shadow-xl p-6">
        <div className="flex items-center mb-6">
          <div className="bg-green-100 p-3 rounded-lg mr-4">
            <Briefcase className="w-6 h-6 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">EXPERIENCE</h1>
        </div>
        
        <div className="border-l-4 border-green-500 pl-6 ml-2">
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-gray-800">Australian Consulate General</h3>
            <p className="text-blue-600 font-medium">Supervisor</p>
            <p className="text-gray-600">Jan 2021 - Present</p>
          </div>
          
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">•</span>
              Supervising a team of Australian Employees, managing daily operations and ensuring team productivity
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">•</span>
              Conducting regular quality checks and providing constructive feedback
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">•</span>
              Assisting in training and onboarding of new employees
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">•</span>
              Resolving work-related issues and escalating concerns
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">•</span>
              Ensuring adherence to company policies and procedures
            </li>
          </ul>
        </div>
      </section>

      {/* Certification Section */}
      <section id="certification" className="bg-white rounded-2xl shadow-xl p-6">
        <div className="flex items-center mb-6">
          <div className="bg-purple-100 p-3 rounded-lg mr-4">
            <Award className="w-6 h-6 text-purple-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">CERTIFICATION</h1>
        </div>
        
        <div className="space-y-4">
          <div className="bg-gradient from-purple-50 to-white p-5 rounded-xl border border-purple-100">
            <h3 className="font-semibold text-gray-800 text-lg mb-2">
              Web Development Certification Program
            </h3>
            <p className="text-gray-600 mb-2">SLA Institute</p>
            <p className="text-gray-700">Hands-on training in HTML, CSS, JavaScript, Bootstrap and React.js</p>
          </div>
          
          <div className="bg-gradient from-blue-50 to-white p-5 rounded-xl border border-blue-100">
            <h3 className="font-semibold text-gray-800 text-lg mb-2">
              JavaScript Certificate
            </h3>
            <p className="text-gray-600">IBM</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Prodetails;