function Home() {
  return (
    <div className="animate-slideInUp space-y-6">
      <div className="relative w-full h-80 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
        <img 
          src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=400&fit=crop"
          alt="Web development workspace"
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-5xl font-bold text-white text-center">Welcome to Home</h1>
        </div>
      </div>

      <div className="p-8 bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-500 border-l-4 border-purple-600">
        <p className="text-gray-600 leading-relaxed text-lg mb-3 transition-all duration-300 hover:text-gray-800 hover:translate-x-2">
          This is the home page of our application.
        </p>
        <p className="text-gray-600 leading-relaxed text-lg transition-all duration-300 hover:text-gray-800 hover:translate-x-2">
          Browse the navigation menu to explore more pages.
        </p>
        <div className="mt-6 inline-block p-4 bg-purple-100 rounded-lg hover:bg-purple-200 transition-all duration-300 transform hover:scale-105 cursor-pointer">
          <span className="text-purple-600 font-semibold">✨ Interactive Demo ✨</span>
        </div>
      </div>
    </div>
  )
}

export default Home
