function About() {
  return (
    <div className="animate-slideInUp space-y-6">
      <div className="relative w-full h-80 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
        <img 
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=400&fit=crop"
          alt="Team working together"
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-5xl font-bold text-white text-center">About Us</h1>
        </div>
      </div>

      <div className="p-8 bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-500 border-l-4 border-purple-600">
        <p className="text-gray-600 leading-relaxed text-lg mb-3 transition-all duration-300 hover:text-gray-800 hover:translate-x-2">
          Learn more about our application and team.
        </p>
        <p className="text-gray-600 leading-relaxed text-lg mb-6 transition-all duration-300 hover:text-gray-800 hover:translate-x-2">
          This page provides information about who we are and what we do.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 cursor-pointer hover:animate-glow">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop"
            alt="Our mission"
            className="w-full h-48 object-cover rounded-lg mb-4 hover:scale-105 transition-transform duration-300"
          />
          <h2 className="text-2xl font-bold text-purple-700 mb-3 transition-colors duration-300 hover:text-purple-600">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed text-lg transition-all duration-300 hover:text-gray-800 hover:translate-x-2">
            We aim to create amazing web experiences using modern technologies.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 cursor-pointer hover:animate-glow">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop"
            alt="Our vision"
            className="w-full h-48 object-cover rounded-lg mb-4 hover:scale-105 transition-transform duration-300"
          />
          <h2 className="text-2xl font-bold text-purple-700 mb-3 transition-colors duration-300 hover:text-purple-600">Our Vision</h2>
          <p className="text-gray-600 leading-relaxed text-lg transition-all duration-300 hover:text-gray-800 hover:translate-x-2">
            Building a future where technology empowers everyone to succeed online.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
