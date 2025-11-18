import React, { useState, useEffect } from 'react'
import Head from 'next/head'
import Navbar from '../components/Navbar'

interface Technology {
  name: string;
  images: {
    portrait: string;
    landscape: string;
  };
  description: string;
}

const technologies: Technology[] = [
  {
    name: "Launch vehicle",
    images: {
      portrait: "/assets/technology/image-launch-vehicle-portrait.jpg",
      landscape: "/assets/technology/image-launch-vehicle-landscape.jpg"
    },
    description: "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!"
  },
  {
    name: "Spaceport",
    images: {
      portrait: "/assets/technology/image-spaceport-portrait.jpg",
      landscape: "/assets/technology/image-spaceport-landscape.jpg"
    },
    description: "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth's rotation for launch."
  },
  {
    name: "Space capsule",
    images: {
      portrait: "/assets/technology/image-space-capsule-portrait.jpg",
      landscape: "/assets/technology/image-space-capsule-landscape.jpg"
    },
    description: "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained."
  }
]

export default function Technology() {
  const [currentTech, setCurrentTech] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      setIsMobile(width <= 768)
      setIsTablet(width > 768 && width <= 1024)
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const getBackgroundImage = () => {
    if (isMobile) return 'url("/assets/technology/background-technology-mobile.jpg")'
    if (isTablet) return 'url("/assets/technology/background-technology-tablet.jpg")'
    return 'url("/assets/technology/background-technology-desktop.jpg")'
  }

  return (
    <>
      <Head>
        <title>Space Tourism | Technology</title>
        <style>{`
          .technology-container {
            min-height: 100vh;
            background: ${getBackgroundImage()} center/cover no-repeat fixed !important;
            padding: 2rem;
            overflow-x: hidden;
          }
          
          @media (max-width: 1024px) {
            .technology-container {
              padding: 1rem;
            }
          }
          
          @media (max-width: 768px) {
            .technology-container {
              padding: 0.5rem;
            }
          }
        `}</style>
      </Head>
      <div className="technology-container">
        <Navbar />
        <main style={{
          maxWidth: '1440px',
          margin: '0 auto',
          paddingTop: '2rem',
          minHeight: '80vh',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            fontSize: '1.75rem',
            letterSpacing: '4.72px',
            textTransform: 'uppercase',
            marginBottom: '3rem',
            textAlign: isMobile ? 'center' : 'left',
            paddingLeft: isMobile ? '0' : '2rem',
          }}>
            <span style={{
              color: 'rgba(255, 255, 255, 0.25)',
              fontWeight: 700,
              marginRight: '1rem',
            }}>03</span> SPACE LAUNCH 101
          </div>

          {/* Desktop/Tablet Layout */}
          {!isMobile && (
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '2rem',
              padding: '0 2rem',
              flex: 1,
            }}>
              {/* Left Side - Navigation and Content */}
              <div style={{
                display: 'flex',
                gap: '5rem',
                maxWidth: '600px',
              }}>
                {/* Navigation Dots */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2rem',
                }}>
                  {technologies.map((_, index) => (
                    <button
                      key={index}
                      style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        border: currentTech === index ? 'none' : '1px solid rgba(255, 255, 255, 0.25)',
                        background: currentTech === index ? '#FFFFFF' : 'transparent',
                        color: currentTech === index ? '#0B0D17' : '#FFFFFF',
                        fontFamily: 'Bellefair, serif',
                        fontSize: '2rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      onClick={() => setCurrentTech(index)}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                {/* Content */}
                <div style={{
                  maxWidth: '470px',
                }}>
                  <div style={{
                    fontFamily: 'Barlow Condensed, sans-serif',
                    fontSize: '1rem',
                    letterSpacing: '2.7px',
                    color: '#D0D6F9',
                    marginBottom: '1rem',
                  }}>
                    THE TERMINOLOGY...
                  </div>
                  <h2 style={{
                    fontFamily: 'Bellefair, serif',
                    fontSize: '3.5rem',
                    marginBottom: '1.5rem',
                    textTransform: 'uppercase',
                    color: '#FFFFFF',
                  }}>
                    {technologies[currentTech].name}
                  </h2>
                  <p style={{
                    fontSize: '1.125rem',
                    lineHeight: 1.6,
                    color: '#D0D6F9',
                  }}>
                    {technologies[currentTech].description}
                  </p>
                </div>
              </div>

              {/* Right Side - Large Image */}
              <div style={{
                flex: '0 0 auto',
              }}>
                <img 
                  src={technologies[currentTech].images.portrait}
                  alt={technologies[currentTech].name}
                  style={{
                    width: isTablet ? '400px' : '500px',
                    height: isTablet ? '400px' : '500px',
                    objectFit: 'cover',
                  }}
                />
              </div>
            </div>
          )}

          {/* Mobile Layout */}
          {isMobile && (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '2rem',
              padding: '0 1rem',
              flex: 1,
            }}>
              {/* Image at top for mobile */}
              <div style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
              }}>
                <img 
                  src={technologies[currentTech].images.landscape}
                  alt={technologies[currentTech].name}
                  style={{
                    width: '100%',
                    maxWidth: '768px',
                    height: '300px',
                    objectFit: 'cover',
                  }}
                />
              </div>

              {/* Navigation Dots - Horizontal for mobile */}
              <div style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center',
              }}>
                {technologies.map((_, index) => (
                  <button
                    key={index}
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      border: currentTech === index ? 'none' : '1px solid rgba(255, 255, 255, 0.25)',
                      background: currentTech === index ? '#FFFFFF' : 'transparent',
                      color: currentTech === index ? '#0B0D17' : '#FFFFFF',
                      fontFamily: 'Bellefair, serif',
                      fontSize: '1rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    onClick={() => setCurrentTech(index)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              {/* Content */}
              <div style={{
                maxWidth: '100%',
                textAlign: 'center',
              }}>
                <div style={{
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontSize: '0.875rem',
                  letterSpacing: '2.36px',
                  color: '#D0D6F9',
                  marginBottom: '1rem',
                }}>
                  THE TERMINOLOGY...
                </div>
                <h2 style={{
                  fontFamily: 'Bellefair, serif',
                  fontSize: '1.5rem',
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                  color: '#FFFFFF',
                }}>
                  {technologies[currentTech].name}
                </h2>
                <p style={{
                  fontSize: '1rem',
                  lineHeight: 1.6,
                  color: '#D0D6F9',
                }}>
                  {technologies[currentTech].description}
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  )
}