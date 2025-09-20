"use client"
import React from 'react'

const Home: React.FC = () => {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-bold mb-4">Welcome to Website 3</h2>
      <p className="mb-6 text-lg text-gray-700">
        Ye teesri simple website hy jo Next.js 15 + TailwindCSS se bani hy.
      </p>

      <img 
        src="salar.jpg" 
        alt="Home Banner"
        style={{ width: '200px', height: '300px', objectFit: 'cover' }}
        className="mx-auto rounded-lg shadow-lg object-cover"
      />
    </div>
  )
}

export default Home
