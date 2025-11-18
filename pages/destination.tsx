import React, { useState, useEffect } from 'react'
import Head from 'next/head'
import Navbar from '../components/Navbar'

interface Destination {
  name: string;
  images: {
    png: string;
    webp: string;
  };
  description: string;
  distance: string;
  travel: string;
}

const destinations: Destination[] = [
  {
    name: "Moon",
    images: {
      png: "/assets/destination/image-moon.png",
      webp: "/assets/destination/image-moon.webp"
    },
    description: "See our planet as you've never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you're there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
    distance: "384,400 km",
    travel: "3 days"
  },
  {
    name: "Mars",
    images: {
      png: "/assets/destination/image-mars.png",
      webp: "/assets/destination/image-mars.webp"
    },
    description: "Don't forget to pack your hiking boots. You'll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It's two and a half times the size of Everest!",
    distance: "225 mil. km",
    travel: "9 months"
  },
  {
    name: "Europa",
    images: {
      png: "/assets/destination/image-europa.png",
      webp: "/assets/destination/image-europa.webp"
    },
    description: "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover's dream. With an icy surface, it's perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.",
    distance: "628 mil. km",
    travel: "3 years"
  },
  {
    name: "Titan",
    images: {
      png: "/assets/destination/image-titan.png",
      webp: "/assets/destination/image-titan.webp"
    },
    description: "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of the Rings of Saturn.",
    distance: "1.6 bil. km",
    travel: "7 years"
  }
]

export default function Destination() {
  const [currentDestination, setCurrentDestination] = useState(0)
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
    if (isMobile) return 'url("/assets/destination/background-destination-mobile.jpg")'
    if (isTablet) return 'url("/assets/destination/background-destination-tablet.jpg")'
    return 'url("/assets/destination/background-destination-desktop.jpg")'
  }

  return (
    <>
      <Head>
        <title>Space Tourism | Destination</title>
        <style>{`
          .destination-container {
            min-height: 100vh;
            background: ${getBackgroundImage()} center/cover no-repeat fixed !important;
            padding: 2rem;
            overflow-x: hidden;
          }
          
          @media (max-width: 1024px) {
            .destination-container {
              padding: 1rem;
            }
          }
          
          @media (max-width: 768px) {
            .destination-container {
              padding: 0.5rem;
            }
          }
        `}</style>
      </Head>
      <div className="destination-container">
        <Navbar />
        <main style={{
          maxWidth: '1200px',
          margin: '0 auto',
          paddingTop: '2rem',
        }}>
          <div style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            fontSize: isMobile ? '1.25rem' : isTablet ? '1.5rem' : '1.75rem',
            letterSpacing: '4.72px',
            textTransform: 'uppercase',
            marginBottom: isMobile ? '2rem' : '3rem',
            textAlign: isMobile ? 'center' : 'left',
            paddingLeft: isMobile ? '0' : '2rem',
          }}>
            <span style={{
              color: 'rgba(255, 255, 255, 0.25)',
              fontWeight: 700,
              marginRight: '1rem',
            }}>01</span> PICK YOUR DESTINATION
          </div>

          <div style={{
            display: isMobile ? 'flex' : 'grid',
            flexDirection: isMobile ? 'column' : 'row',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            gap: isMobile ? '2rem' : '5rem',
            alignItems: 'center',
            textAlign: isMobile ? 'center' : 'left',
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
            }}>
              <img 
                src={destinations[currentDestination].images.png}
                alt={destinations[currentDestination].name}
                style={{
                  width: isMobile ? '200px' : isTablet ? '300px' : '400px',
                  height: isMobile ? '200px' : isTablet ? '300px' : '400px',
                }}
              />
            </div>

            <div style={{
              maxWidth: isMobile ? '100%' : '500px',
            }}>
              <div style={{
                display: 'flex',
                gap: isMobile ? '1rem' : '2rem',
                marginBottom: '2rem',
                justifyContent: isMobile ? 'center' : 'flex-start',
              }}>
                {destinations.map((dest, index) => (
                  <button
                    key={dest.name}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: currentDestination === index ? '#FFFFFF' : '#D0D6F9',
                      fontFamily: 'Barlow Condensed, sans-serif',
                      fontSize: isMobile ? '0.875rem' : '1rem',
                      letterSpacing: '2.7px',
                      textTransform: 'uppercase',
                      padding: '0.5rem 0',
                      borderBottom: `2px solid ${currentDestination === index ? '#FFFFFF' : 'transparent'}`,
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                    }}
                    onClick={() => setCurrentDestination(index)}
                  >
                    {dest.name.toUpperCase()}
                  </button>
                ))}
              </div>

              <h2 style={{
                fontFamily: 'Bellefair, serif',
                fontSize: isMobile ? '2.5rem' : isTablet ? '4rem' : '5rem',
                marginBottom: '1rem',
                textTransform: 'uppercase',
              }}>
                {destinations[currentDestination].name}
              </h2>

              <p style={{
                fontSize: isMobile ? '1rem' : '1.125rem',
                lineHeight: 1.6,
                color: '#D0D6F9',
                marginBottom: '2rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                paddingBottom: '2rem',
              }}>
                {destinations[currentDestination].description}
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                gap: isMobile ? '1.5rem' : '2rem',
              }}>
                <div style={{
                  textTransform: 'uppercase',
                }}>
                  <div style={{
                    fontFamily: 'Barlow Condensed, sans-serif',
                    fontSize: '0.875rem',
                    letterSpacing: '2.36px',
                    color: '#D0D6F9',
                    marginBottom: '0.75rem',
                  }}>
                    AVG. DISTANCE
                  </div>
                  <div style={{
                    fontFamily: 'Bellefair, serif',
                    fontSize: '1.75rem',
                  }}>
                    {destinations[currentDestination].distance}
                  </div>
                </div>
                <div style={{
                  textTransform: 'uppercase',
                }}>
                  <div style={{
                    fontFamily: 'Barlow Condensed, sans-serif',
                    fontSize: '0.875rem',
                    letterSpacing: '2.36px',
                    color: '#D0D6F9',
                    marginBottom: '0.75rem',
                  }}>
                    EST. TRAVEL TIME
                  </div>
                  <div style={{
                    fontFamily: 'Bellefair, serif',
                    fontSize: '1.75rem',
                  }}>
                    {destinations[currentDestination].travel}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}