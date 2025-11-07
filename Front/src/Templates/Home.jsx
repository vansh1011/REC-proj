import React, { useState, useEffect } from "react";
import { Plus,  Building2, Menu, X, Award } from "lucide-react";

const InterviewUserPlatform = () => {
  const [currentView, setCurrentView] = useState("home");
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  // const [selectedExperience, setSelectedExperience] = useState(null);
  const [experiences, setExperiences] = useState([]);
  const [formData, setFormData] = useState({
    company: "",
    position: "",
    experienceType: "onsite",
    difficulty: "medium",
    rounds: "",
    experience: "",
    rating: 5,
  });

  
  useEffect(() => {
    fetch("http://localhost:8000/api/experiences")
      .then((res) => res.json())
      .then((data) => setExperiences(data))
      .catch((err) => console.error("Error fetching data:", err));
  }, []);


  const handleSubmit = async () => {
    if (formData.company && formData.position && formData.experience && formData.rounds) {
      try {
        const response = await fetch("http://localhost:8000/api/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          alert("Experience submitted. it will be reviewed by admin  soon.");
          setFormData({
            company: "",
            position: "",
            experienceType: "onsite",
            difficulty: "medium",
            rounds: "",
            experience: "",
            rating: 5,
          });
          setCurrentView("home");
        } else {
          alert("Failed to submit experience.");
        }
      } catch (error) {
        console.error("Error submitting experience:", error);
        alert("Server error. Please try again later.,.");
      }
    } else {
      alert("Please fill all required fields");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-700 p-2 rounded-lg">
                <Award className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold bg-blue-700 bg-clip-text text-transparent">
                II
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-6">
              <button
                onClick={() => setCurrentView("home")}
                className={`font-medium transition-colors ${
                  currentView === "home"
                    ? "text-blue-600"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Experiences
              </button>
              <button
                onClick={() => setCurrentView("submit")}
                className="bg-blue-700 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all flex items-center space-x-2"
              >
                <Plus size={20} />
                <span>Share Experience</span>
              </button>
            </div>

            <button
              className="md:hidden text-gray-700"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

    
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === "home" && (
          <>
            
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Real Interview Experiences from
                <span className="bg-blue-700 bg-clip-text text-transparent">
                  {" "}
                  Real People
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Learn from real interview experiences shared by verified users
              </p>
            </div>

            {/* Experiences Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {experiences.map((exp) => (
                <div
                  key={exp._id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer overflow-hidden group"
                  onClick={() => setSelectedExperience(exp)}
                >
                  <div className="bg-blue-700 p-4 text-white">
                    <h3 className="text-xl font-bold mb-1">{exp.company}</h3>
                    <p className="text-blue-100 text-sm">{exp.position}</p>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {exp.experience}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {experiences.length === 0 && (
              <div className="text-center py-16">
                <Building2 size={64} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No approved experiences found
                </h3>
                <p className="text-gray-500">Please check again later</p>
              </div>
            )}
          </>
        )}

        {/* Submit Form */}
        {currentView === "submit" && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                Share Your Interview Experience
              </h2>
              <input
                type="text"
                placeholder="Company Name"
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                className="w-full px-4 py-3 border mb-4 rounded-lg"
              />
              <input
                type="text"
                placeholder="Position"
                value={formData.position}
                onChange={(e) =>
                  setFormData({ ...formData, position: e.target.value })
                }
                className="w-full px-4 py-3 border mb-4 rounded-lg"
              />
              <textarea
                rows="5"
                placeholder="Your Interview Experience..."
                value={formData.experience}
                onChange={(e) =>
                  setFormData({ ...formData, experience: e.target.value })
                }
                className="w-full px-4 py-3 border mb-4 rounded-lg"
              />
              <input
                type="number"
                placeholder="Rounds"
                value={formData.rounds}
                onChange={(e) =>
                  setFormData({ ...formData, rounds: e.target.value })
                }
                className="w-full px-4 py-3 border mb-4 rounded-lg"
              />
              <button
                onClick={handleSubmit}
                className="w-full bg-blue-700 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all"
              >
                Submit Experience
              </button>
            </div>
          </div>
        )}
      </div>

      
    </div>
  );
};

export default InterviewUserPlatform;
