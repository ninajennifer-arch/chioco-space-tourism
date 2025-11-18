import React, { useState, useEffect } from 'react'
import Head from 'next/head'
import Navbar from '../components/Navbar'

export default function About() {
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
    if (isMobile) return 'url("/assets/home/background-home-mobile.jpg")'
    if (isTablet) return 'url("/assets/home/background-home-tablet.jpg")'
    return 'url("/assets/home/background-home-desktop.jpg")'
  }

  return (
    <>
      <Head>
        <title>Space Tourism | About</title>
        <style>{`
          .about-container {
            min-height: 100vh;
            background: ${getBackgroundImage()} center/cover no-repeat fixed !important;
            padding: 2rem;
            overflow-x: hidden;
          }
          
          @media (max-width: 1024px) {
            .about-container {
              padding: 1rem;
            }
          }
          
          @media (max-width: 768px) {
            .about-container {
              padding: 0.5rem;
            }
          }
        `}</style>
      </Head>
      <div className="about-container">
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
            marginBottom: '3rem',
            textAlign: isMobile ? 'center' : 'left',
            paddingLeft: isMobile ? '0' : '2rem',
          }}>
            <span style={{
              color: 'rgba(255, 255, 255, 0.25)',
              fontWeight: 700,
              marginRight: '1rem',
            }}>04</span> ABOUT US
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
              color: '#D0D6F9',
              fontSize: isMobile ? '1rem' : '1.125rem',
              lineHeight: 1.6,
            }}>
              <h2 style={{ 
                fontFamily: 'Bellefair, serif', 
                fontSize: isMobile ? '2rem' : isTablet ? '2.5rem' : '3rem', 
                marginBottom: '2rem', 
                color: '#FFFFFF' 
              }}>
                Our Mission
              </h2>
              <p style={{ marginBottom: '1.5rem' }}>
                At Space Tourism, we believe that space exploration should be accessible to everyone. 
                Our mission is to make space travel a reality for ordinary people, not just astronauts.
              </p>
              <p style={{ marginBottom: '1.5rem' }}>
                Founded in 2024, we are pioneering the next era of human spaceflight. With cutting-edge 
                technology and a passionate team, we're bringing the stars within reach.
              </p>
              <p>
                Join us on this incredible journey as we push the boundaries of what's possible and 
                open up the final frontier for all of humanity.
              </p>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
            }}>
              <div style={{
                width: isMobile ? '300px' : isTablet ? '400px' : '400px',
                height: isMobile ? '300px' : isTablet ? '400px' : '400px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#D0D6F9',
                fontSize: isMobile ? '1.25rem' : '1.5rem',
              }}>
                About Us Image
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}