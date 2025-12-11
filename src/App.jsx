import Prodetails from "./components/Prodetails";
import Skill from "./components/skill";

const APP = () => {
  const resume = [
    { details: "personal", label: "Personal" },
    { details: "education", label: "Education" },
    { details: "experience", label: "Experience" },
    { details: "skills", label: "Skills" },
    { details: "certification", label: "Certification" }
  ];

  return (
    <div className="min-h-screen bg-gradient from-gray-50 to-gray-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h1 className="text-3xl font-bold text-gray-800">BALAJI K</h1>
              <p className="text-gray-600 mt-1">Full Stack Developer</p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {resume.map((e, i) => (
                <a 
                  key={i}
                  href={`#${e.details}`}
                  className="px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300 font-medium"
                >
                  {e.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Personal & Contact */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
              <div className="text-center mb-6">
                <div className="w-32 h-32 bg-gradient from-blue-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-4xl font-bold">BK</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800">BALAJI K</h2>
                <p className="text-gray-600">Software Developer</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Contact</h3>
                  <p className="text-gray-600">📧 balaji@example.com</p>
                  <p className="text-gray-600">📱 +91 9876543210</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Location</h3>
                  <p className="text-gray-600">Chennai, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <Prodetails />
            <Skill />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>© 2024 Balaji K. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default APP;