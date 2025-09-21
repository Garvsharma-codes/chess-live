import React, { useState } from 'react'

const InteractiveName = () => {
  const [isClicked, setIsClicked] = useState(false)

  const handleClick = () => {
    setIsClicked(true)
    setTimeout(() => setIsClicked(false), 600)
  }

  return (
    <div className="flex justify-center items-center py-8">
      <h1 
        onClick={handleClick}
        className={`
          text-4xl md:text-6xl font-bold cursor-pointer select-none
          transition-all duration-500 ease-out text-gray-800
          hover:scale-110 hover:tracking-wider
          active:scale-95
          ${isClicked ? 'animate-bounce' : ''}
        `}
      >
        <span className="inline-block transition-all duration-300 hover:translate-y-2 hover:rotate-12 hover:scale-125">
          G
        </span>
        <span className="inline-block transition-all duration-300 hover:translate-y-1 hover:-rotate-6 hover:scale-110 delay-75">
          a
        </span>
        <span className="inline-block transition-all duration-300 hover:-translate-y-1 hover:rotate-3 hover:scale-105 delay-100">
          r
        </span>
        <span className="inline-block transition-all duration-300 hover:translate-y-2 hover:-rotate-12 hover:scale-125 delay-125">
          v
        </span>
        <span className="mx-3"></span>
        <span className="inline-block transition-all duration-300 hover:-translate-y-2 hover:rotate-6 hover:scale-120 delay-150">
          S
        </span>
        <span className="inline-block transition-all duration-300 hover:translate-y-1 hover:-rotate-3 hover:scale-110 delay-175">
          h
        </span>
        <span className="inline-block transition-all duration-300 hover:-translate-y-1 hover:rotate-12 hover:scale-115 delay-200">
          a
        </span>
        <span className="inline-block transition-all duration-300 hover:translate-y-2 hover:-rotate-6 hover:scale-105 delay-225">
          r
        </span>
        <span className="inline-block transition-all duration-300 hover:-translate-y-1 hover:rotate-3 hover:scale-110 delay-250">
          m
        </span>
        <span className="inline-block transition-all duration-300 hover:translate-y-2 hover:-rotate-12 hover:scale-125 delay-275">
          a
        </span>
      </h1>
    </div>
  )
}

export default InteractiveName