'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 pt-20">
      {/* Simple background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-indigo-400 rounded-full" />
        <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-blue-500 rounded-full" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="text-blue-600">Build the Future</span>
            <br />
            <span className="text-gray-900">with Dimension</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Create stunning, responsive websites with our modern development platform. 
            Built for developers who want to ship faster and build better.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 shadow-lg">
              Start Building Now
            </button>
            <button className="border border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 hover:bg-gray-50">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Simple Globe Placeholder */}
        <div className="relative w-80 h-80 mx-auto">
          <div className="relative w-full h-full">
            {/* Main Circle */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-200 to-indigo-300 border-4 border-blue-400" />
            
            {/* Simple Rings */}
            <div className="absolute inset-4 rounded-full border-2 border-blue-500 opacity-30" />
            <div className="absolute inset-8 rounded-full border-2 border-indigo-500 opacity-20" />
            
            {/* Simple Dots */}
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 bg-blue-500 rounded-full"
                style={{
                  left: `${50 + 35 * Math.cos((i * 45 * Math.PI) / 180)}%`,
                  top: `${50 + 35 * Math.sin((i * 45 * Math.PI) / 180)}%`,
                }}
              />
            ))}
            
            {/* Center */}
            <div className="absolute inset-1/4 rounded-full bg-blue-400" />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-blue-500 rounded-full mt-2" />
          </div>
        </div>
      </div>
    </section>
  )
}
