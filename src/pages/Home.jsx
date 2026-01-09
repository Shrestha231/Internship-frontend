// import ModuleCard from "../components/ModuleCard";
// import studentImg from "../assets/react.svg";
// import companyImg from "../assets/react.svg";
// import adminImg from "../assets/react.svg";
// import PublicNavbar from "../components/PublicNavbar";

const Home = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-950 via-blue-900 to-indigo-900 text-white">
        {/* <PublicNavbar/> */}
      
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center px-6 py-20">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          AI-Based Internship <span className="text-blue-400">Recommendation System</span>
        </h1>
        <p className="text-lg md:text-xl max-w-3xl text-blue-100 mb-8">
          An intelligent platform designed to connect students with the most suitable 
          internships based on skills, interests, and academic background under the 
          PM Internship Scheme.
        </p>
        <button className="bg-blue-500 hover:bg-blue-600 transition px-8 py-3 rounded-full font-semibold shadow-lg">
          Get Started
        </button>
      </section>

      {/* Features Section */}
      <section className="px-10 py-16 bg-blue-900/40">
        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose Our Platform?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-blue-800/60 p-6 rounded-2xl shadow-md hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-3">AI-Powered Matching</h3>
            <p className="text-blue-100">
              Smart algorithms analyze student profiles and recommend the most relevant
              internship opportunities.
            </p>
          </div>

          <div className="bg-blue-800/60 p-6 rounded-2xl shadow-md hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-3">Centralized Platform</h3>
            <p className="text-blue-100">
              All students, companies, and administrators interact on one secure and
              transparent system.
            </p>
          </div>

          <div className="bg-blue-800/60 p-6 rounded-2xl shadow-md hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-3">Fair & Transparent</h3>
            <p className="text-blue-100">
              Eliminates bias and manual errors by using data-driven recommendations.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
<section className="px-10 py-20 bg-white text-gray-900">
  <h2 className="text-4xl font-bold text-center mb-14">
    How It Works
  </h2>

  <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto text-center">
    
    {/* Step 1 */}
    <div className="flex flex-col items-center">
      <div className="w-14 h-14 rounded-full bg-blue-500 text-white flex items-center justify-center text-lg font-bold mb-4">
        01
      </div>
      <h3 className="text-xl font-semibold mb-2">
        Fill Your Profile
      </h3>
      <p className="text-gray-600">
        Enter your education details, skills, interests, and preferences
        to build your student profile.
      </p>
    </div>

    {/* Step 2 */}
    <div className="flex flex-col items-center">
      <div className="w-14 h-14 rounded-full bg-blue-500 text-white flex items-center justify-center text-lg font-bold mb-4">
        02
      </div>
      <h3 className="text-xl font-semibold mb-2">
        Get AI Recommendations
      </h3>
      <p className="text-gray-600">
        Our AI system analyzes your profile and suggests the best
        internship matches for you.
      </p>
    </div>

    {/* Step 3 */}
    <div className="flex flex-col items-center">
      <div className="w-14 h-14 rounded-full bg-blue-500 text-white flex items-center justify-center text-lg font-bold mb-4">
        03
      </div>
      <h3 className="text-xl font-semibold mb-2">
        Apply & Start Learning
      </h3>
      <p className="text-gray-600">
        Choose your preferred internship, apply online, and begin your
        professional journey.
      </p>
    </div>

  </div>
</section>

      {/* Call To Action */}
      <section className="bg-blue-950 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Empowering Students Through AI
        </h2>
        <p className="text-blue-200 max-w-2xl mx-auto mb-6">
          Our system ensures equal access to meaningful internship opportunities by
          combining technology, transparency, and innovation.
        </p>
        <button className="bg-indigo-500 hover:bg-indigo-600 transition px-8 py-3 rounded-full font-semibold shadow-lg">
          Explore Dashboard
        </button>
      </section>

    </div>
  );
};

export default Home;