"use client"
import React from 'react'

const Contact: React.FC = () => {
  return (
    <div className="max-w-md mx-auto text-center">
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <p className="mb-6 text-gray-700">Click karke rabta karein:</p>

      <div className="space-y-3">
        <a 
          href="mailto:abdulrehman976@gmail.com"
          className="block text-indigo-600 font-semibold hover:underline"
        >
          📧 abdulrehman976@gmail.com
        </a>

        <a 
          href="tel:+923458229007"
          className="block text-indigo-600 font-semibold hover:underline"
        >
          📞 +92 345 8229007
        </a>
      </div>

      <img 
        src="salar.jpg" 
        alt="Profile"
        style={{ width: '160px', height: '160px' }}
        className="mx-auto mt-6 w-40 h-40 rounded-full object-cover shadow-lg"
      />
    </div>
  )
}

export default Contact
