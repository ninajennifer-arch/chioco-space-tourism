import React, { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Navbar from '../components/Navbar'

export default function Home() {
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
        <title>Space Tourism | Home</title>
        <style>{`
          .home-container {
            min-height: 100vh;
            background: ${getBackgroundImage()} center/cover no-repeat fixed !important;
            padding: 2rem;
            overflow-x: hidden;
          }
          
          @media (max-width: 1024px) {
            .home-container {
              padding: 1rem;
            }
          }
          
          @media (max-width: 768px) {
            .home-container {
              padding: 0.5rem;
            }
          }
        `}</style>
      </Head>
      <div className="home-container">
        <Navbar />
        <main style={{
          maxWidth: '1200px',
          margin: '0 auto',
          height: isMobile ? 'auto' : 'calc(100vh - 4rem)',
          display: 'flex',
          alignItems: 'center',
          minHeight: isMobile ? '80vh' : 'auto',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr auto',
            gap: isMobile ? '5rem' : '2rem',
            alignItems: 'end',
            width: '100%',
            textAlign: isMobile ? 'center' : 'left',
          }}>
            <div style={{
              maxWidth: isMobile ? '100%' : '450px',
              margin: isMobile ? '0 auto' : '0',
            }}>
              <h5 style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontSize: isMobile ? '1rem' : isTablet ? '1.25rem' : '1.75rem',
                color: '#D0D6F9',
                letterSpacing: isMobile ? '2.36px' : '4.72px',
                marginBottom: '1.5rem',
                textTransform: 'uppercase',
              }}>
                SO, YOU WANT TO TRAVEL TO
              </h5>
              <h1 style={{
                fontFamily: 'Bellefair, serif',
                fontSize: isMobile ? '5rem' : isTablet ? '6.25rem' : '9.375rem',
                marginBottom: '1.5rem',
                textTransform: 'uppercase',
                color: '#FFFFFF',
                lineHeight: 1.1,
              }}>
                SPACE
              </h1>
              <p style={{
                fontSize: isMobile ? '1rem' : '1.125rem',
                lineHeight: 1.6,
                color: '#D0D6F9',
                maxWidth: isMobile ? '100%' : '450px',
                margin: isMobile ? '0 auto' : '0',
              }}>
                Let's face it; if you want to go to space, you might as well genuinely go to 
                outer space and not hover kind of on the edge of it. Well sit back, and relax 
                because we'll give you a truly out of this world experience!
              </p>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: isMobile ? 'center' : 'flex-end',
              alignItems: 'center',
            }}>
              <Link 
                href="/destination" 
                style={{
                  width: isMobile ? '150px' : isTablet ? '242px' : '274px',
                  height: isMobile ? '150px' : isTablet ? '242px' : '274px',
                  background: '#FFFFFF',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none',
                  color: '#0B0D17',
                  fontFamily: 'Bellefair, serif',
                  fontSize: isMobile ? '1.25rem' : isTablet ? '1.75rem' : '2rem',
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  const size = isMobile ? '44px' : isTablet ? '66px' : '88px'
                  e.currentTarget.style.boxShadow = `0 0 0 ${size} rgba(255, 255, 255, 0.1)`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                EXPLORE
              </Link>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}