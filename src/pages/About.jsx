import React from "react";
// import PublicNavbar from "../components/PublicNavbar";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
        {/* <PublicNavbar />     */}

      {/* Header Section */}
      <section className="bg-blue-900 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">About Intern Mitra</h1>
        <p className="max-w-3xl mx-auto text-blue-100">
          An AI-Based Internship Recommendation Platform designed to empower
          students under the PM Internship Scheme by providing fair, intelligent,
          and personalized internship opportunities.
        </p>
      </section>

      {/* About Content */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">

        {/* Left Content */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Our Vision</h2>
          <p className="text-gray-600 mb-6">
            Intern Mitra aims to bridge the gap between students and organizations
            by using Artificial Intelligence to recommend internships that best
            match a student’s skills, academic performance, interests, and career
            goals.
          </p>

          <h2 className="text-2xl font-semibold mb-4">Why Intern Mitra?</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>AI-powered internship recommendations</li>
            <li>Transparent and unbiased selection process</li>
            <li>Centralized platform for students, companies, and administrators</li>
            <li>Supports PM Internship Scheme objectives</li>
          </ul>
        </div>

        {/* Right Content */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">How the System Works</h2>
          <ol className="space-y-4 text-gray-600">
            <li>
              <span className="font-semibold text-blue-800">1.</span> Students create
              a profile by entering personal, academic, and skill details.
            </li>
            <li>
              <span className="font-semibold text-blue-800">2.</span> The AI engine
              analyzes the data using matching algorithms.
            </li>
            <li>
              <span className="font-semibold text-blue-800">3.</span> Internship
              opportunities are recommended based on compatibility scores.
            </li>
            <li>
              <span className="font-semibold text-blue-800">4.</span> Students apply
              and track internship progress through the platform.
            </li>
          </ol>
        </div>

      </section>

      {/* Technology Stack */}
      <section className="bg-blue-100 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Technology Stack
        </h2>

        <div className="flex flex-wrap justify-center gap-6 text-center">
          {[
            "React.js",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "MongoDB",
          
          ].map((tech) => (
            <div
              key={tech}
              className="bg-white px-6 py-3 rounded-full shadow-md font-medium"
            >
              {tech}
            </div>
          ))}
        </div>
      </section>

      {/* Footer Quote */}
      <section className="py-12 text-center">
        <p className="text-gray-600 italic">
          “Empowering students with the right opportunities through AI and innovation.”
        </p>
      </section>

    </div>
  );
};

export default About;