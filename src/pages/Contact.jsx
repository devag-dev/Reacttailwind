import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="animate-slideInUp p-8 bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg shadow-lg">
      <h1 className="text-5xl font-bold text-purple-600 mb-4 animate-fadeIn hover:text-purple-700 transition-colors duration-300">
        Contact Us
      </h1>
      <p className="text-gray-600 leading-relaxed text-lg mb-6 transition-all duration-300 hover:text-gray-800 hover:translate-x-2">
        We'd love to hear from you. Please fill out the form below.
      </p>
      
      {submitted && (
        <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg animate-slideInUp border-l-4 border-green-500 shadow-md">
          ✅ Thank you! Your message has been sent successfully!
        </div>
      )}
      
      <form className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 max-w-2xl border border-gray-200" onSubmit={handleSubmit}>
        <div className="mb-6 flex flex-col animate-slideInLeft" style={{ animationDelay: '0.1s' }}>
          <label htmlFor="name" className="font-bold text-purple-600 mb-2 transition-colors duration-300 hover:text-purple-700">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Your name"
            className="p-3 border-2 border-gray-300 rounded focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition-all duration-300 hover:border-purple-300"
          />
        </div>

        <div className="mb-6 flex flex-col animate-slideInLeft" style={{ animationDelay: '0.2s' }}>
          <label htmlFor="email" className="font-bold text-purple-600 mb-2 transition-colors duration-300 hover:text-purple-700">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Your email"
            className="p-3 border-2 border-gray-300 rounded focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition-all duration-300 hover:border-purple-300"
          />
        </div>

        <div className="mb-6 flex flex-col animate-slideInLeft" style={{ animationDelay: '0.3s' }}>
          <label htmlFor="message" className="font-bold text-purple-600 mb-2 transition-colors duration-300 hover:text-purple-700">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="Your message"
            rows="5"
            className="p-3 border-2 border-gray-300 rounded focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition-all duration-300 resize-none hover:border-purple-300"
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-8 py-3 rounded font-bold hover:shadow-lg hover:-translate-y-1 transition-all duration-300 active:translate-y-0 transform hover:scale-105 active:scale-95 animate-slideInLeft"
          style={{ animationDelay: '0.4s' }}
        >
          Send Message
        </button>
      </form>
    </div>
  )
}

export default Contact
