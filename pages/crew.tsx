import React, { useState, useEffect } from 'react'
import Head from 'next/head'
import Navbar from '../components/Navbar'

interface CrewMember {
  name: string;
  images: {
    png: string;
    webp: string;
  };
  role: string;
  bio: string;
}

const crew: CrewMember[] = [
  {
    name: "Douglas Hurley",
    images: {
      png: "/assets/crew/image-douglas-hurley.png",
      webp: "/assets/crew/image-douglas-hurley.webp"
    },
    role: "Commander",
    bio: "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2."
  },
  {
    name: "Mark Shuttleworth",
    images: {
      png: "/assets/crew/image-mark-shuttleworth.png",
      webp: "/assets/crew/image-mark-shuttleworth.webp"
    },
    role: "Mission Specialist",
    bio: "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist."
  },
  {
    name: "Victor Glover",
    images: {
      png: "/assets/crew/image-victor-glover.png",
      webp: "/assets/crew/image-victor-glover.webp"
    },
    role: "Pilot",
    bio: "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18.He was a crew member of Expedition 64, and served as a station systems flight engineer."
  },
  {
    name: "Anousheh Ansari",
    images: {
      png: "/assets/crew/image-anousheh-ansari.png",
      webp: "/assets/crew/image-anousheh-ansari.webp"
    },
    role: "Flight Engineer",
    bio: "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space."
  }
]

export default function Crew() {
  const [currentCrew, setCurrentCrew] = useState(0)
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
    if (isMobile) return 'url("/assets/crew/background-crew-mobile.jpg")'
    if (isTablet) return 'url("/assets/crew/background-crew-tablet.jpg")'
    return 'url("/assets/crew/background-crew-desktop.jpg")'
  }

  return (
    <>
      <Head>
        <title>Space Tourism | Crew</title>
        <style>{`
          .crew-container {
            min-height: 100vh;
            background: ${getBackgroundImage()} center/cover no-repeat fixed !important;
            padding: 2rem;
            overflow-x: hidden;
          }
          
          @media (max-width: 1024px) {
            .crew-container {
              padding: 1rem;
            }
          }
          
          @media (max-width: 768px) {
            .crew-container {
              padding: 0.5rem;
            }
          }
        `}</style>
      </Head>
      <div className="crew-container">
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
            }}>02</span> MEET YOUR CREW
          </div>

          <div style={{
            display: isMobile ? 'flex' : 'grid',
            flexDirection: isMobile ? 'column-reverse' : 'row',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            gap: isMobile ? '2rem' : '3rem',
            alignItems: 'end',
            textAlign: isMobile ? 'center' : 'left',
          }}>
            <div style={{
              order: isMobile ? 2 : 1,
            }}>
              <div style={{
                fontFamily: 'Bellefair, serif',
                fontSize: isMobile ? '1.25rem' : isTablet ? '1.5rem' : '2rem',
                color: 'rgba(255, 255, 255, 0.5)',
                textTransform: 'uppercase',
                marginBottom: '1rem',
              }}>
                {crew[currentCrew].role}
              </div>
              <h2 style={{
                fontFamily: 'Bellefair, serif',
                fontSize: isMobile ? '1.5rem' : isTablet ? '2.5rem' : '3.5rem',
                marginBottom: isMobile ? '1rem' : '2rem',
                textTransform: 'uppercase',
              }}>
                {crew[currentCrew].name}
              </h2>
              <p style={{
                fontSize: isMobile ? '0.875rem' : isTablet ? '1rem' : '1.125rem',
                lineHeight: 1.6,
                color: '#D0D6F9',
                marginBottom: isMobile ? '2rem' : '3rem',
                maxWidth: isMobile ? '100%' : '450px',
              }}>
                {crew[currentCrew].bio}
              </p>

              <div style={{
                display: 'flex',
                gap: '1.5rem',
                justifyContent: isMobile ? 'center' : 'flex-start',
              }}>
                {crew.map((_, index) => (
                  <button
                    key={index}
                    style={{
                      width: '15px',
                      height: '15px',
                      borderRadius: '50%',
                      background: currentCrew === index ? '#FFFFFF' : 'rgba(255, 255, 255, 0.17)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                    }}
                    onClick={() => setCurrentCrew(index)}
                  />
                ))}
              </div>
            </div>

            <div style={{
              order: isMobile ? 1 : 2,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'end',
              borderBottom: isMobile ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
            }}>
              <img 
                src={crew[currentCrew].images.png}
                alt={crew[currentCrew].name}
                style={{
                  width: isMobile ? '250px' : isTablet ? '300px' : '400px',
                  height: isMobile ? '250px' : isTablet ? '300px' : '400px',
                }}
              />
            </div>
          </div>
        </main>
      </div>
    </>
  )
}