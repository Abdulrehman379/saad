"use client"
import React from 'react'

const About: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-4">About Us</h2>
      <p className="text-lg text-gray-700 mb-6">
        Ye About page hy jahan aap apne project, services, ya khud ke bare mein detail de sakte ho.
      </p>

      <img 
        src="salar.jpg" 
        alt="About Image"
        style={{ width: '200px', height: '200px', objectFit: 'cover' }}
        className="mx-auto rounded-full shadow-md"
      />
    </div>
  )
}

export default About
