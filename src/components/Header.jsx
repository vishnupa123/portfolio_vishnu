import React, { useState, useEffect } from 'react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Header = () => {
  const [togle, settogle] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ease-out w-full
      ${scrolled 
        ? 'bg-cyber-dark/85 backdrop-blur-md border-b border-white/5 py-4 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)]' 
        : 'bg-transparent py-6'}
      ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Neon Logo */}
        <a href="#" className="font-display font-extrabold text-2xl tracking-wider hover:scale-105 transition-transform duration-300">
          <span className="bg-gradient-to-r from-cyber-cyan via-purple-500 to-cyber-pink bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(168,85,247,0.4)]">
            VISHNU
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex gap-8 items-center font-display text-sm font-medium tracking-wide">
            {['Home', 'About', 'Skills', 'Projects'].map((item) => (
              <li key={item} className="relative group">
                <AnchorLink 
                  className="text-gray-300 hover:text-white transition-colors duration-300 block py-1" 
                  offset={item === 'Home' ? 0 : 80} 
                  href={`#${item.toLowerCase()}`}
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyber-cyan to-cyber-purple transition-all duration-300 group-hover:w-full"></span>
                </AnchorLink>
              </li>
            ))}

            <li>
              <AnchorLink className="block" offset={80} href="#contact">
                <button
                  className="relative group overflow-hidden bg-gradient-to-r from-cyber-purple to-cyber-pink px-6 py-2 rounded-full cursor-pointer text-white font-medium shadow-[0_0_15px_rgba(236,72,153,0.3)] hover:shadow-[0_0_25px_rgba(236,72,153,0.6)] transition-all duration-300"
                >
                  <span className="relative z-10">Connect</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-cyber-pink to-cyber-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"></span>
                </button>
              </AnchorLink>
            </li>
          </ul>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden text-gray-300 hover:text-white transition-colors p-2"
          onClick={() => settogle(!togle)}
          aria-label="Toggle menu"
        >
          {togle ? (
            <XMarkIcon className="w-6 h-6" />
          ) : (
            <Bars3Icon className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {togle && (
        <div className="absolute top-full left-0 w-full glass-panel border-t border-white/5 py-6 shadow-2xl md:hidden animate-fade-in-down">
          <ul className="flex flex-col gap-6 items-center font-display text-base font-semibold">
            {['Home', 'About', 'Skills', 'Projects'].map((item) => (
              <li key={item} className="w-full text-center">
                <AnchorLink 
                  onClick={() => settogle(false)}
                  className="text-gray-300 hover:text-white block py-2" 
                  offset={item === 'Home' ? 0 : 80} 
                  href={`#${item.toLowerCase()}`}
                >
                  {item}
                </AnchorLink>
              </li>
            ))}
            <li className="w-full text-center pt-2">
              <AnchorLink onClick={() => settogle(false)} offset={80} href="#contact" className="inline-block">
                <button
                  className="bg-gradient-to-r from-cyber-purple to-cyber-pink px-8 py-2.5 rounded-full text-white font-medium"
                >
                  Connect
                </button>
              </AnchorLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

export default Header
