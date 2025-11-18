import React, { useState, useEffect } from 'react'
import Head from 'next/head'
import Navbar from '../components/Navbar'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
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
        <title>Space Tourism | Login</title>
        <style>{`
          .login-container {
            min-height: 100vh;
            background: ${getBackgroundImage()} center/cover no-repeat fixed !important;
            padding: 2rem;
            overflow-x: hidden;
          }
          
          @media (max-width: 1024px) {
            .login-container {
              padding: 1rem;
            }
          }
          
          @media (max-width: 768px) {
            .login-container {
              padding: 0.5rem;
            }
          }
        `}</style>
      </Head>
      <div className="login-container">
        <Navbar />
        <main style={{
          maxWidth: '1200px',
          margin: '0 auto',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: 'calc(100vh - 4rem)',
        }}>
          <div>
            <div style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontSize: isMobile ? '1.25rem' : isTablet ? '1.5rem' : '1.75rem',
              letterSpacing: '4.72px',
              textTransform: 'uppercase',
              marginBottom: '3rem',
              textAlign: 'center',
            }}>
              <span style={{
                color: 'rgba(255, 255, 255, 0.25)',
                fontWeight: 700,
                marginRight: '1rem',
              }}>05</span> LOGIN
            </div>
            <form style={{
              background: 'rgba(255, 255, 255, 0.04)',
              backdropFilter: 'blur(40px)',
              padding: isMobile ? '2rem' : '3rem',
              borderRadius: '10px',
              width: '100%',
              maxWidth: '400px',
            }} onSubmit={(e) => {
              e.preventDefault()
              console.log('Login attempted with:', { email, password })
            }}>
              <div style={{ marginBottom: '2rem' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  color: '#D0D6F9',
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontSize: '1rem',
                  letterSpacing: '2.7px',
                }}>
                  EMAIL
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '5px',
                    color: '#FFFFFF',
                    fontSize: '1rem',
                    fontFamily: 'Barlow, sans-serif',
                  }}
                  required
                />
              </div>
              <div style={{ marginBottom: '2rem' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  color: '#D0D6F9',
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontSize: '1rem',
                  letterSpacing: '2.7px',
                }}>
                  PASSWORD
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '5px',
                    color: '#FFFFFF',
                    fontSize: '1rem',
                    fontFamily: 'Barlow, sans-serif',
                  }}
                  required
                />
              </div>
              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: '#FFFFFF',
                  color: '#0B0D17',
                  border: 'none',
                  borderRadius: '5px',
                  fontFamily: 'Bellefair, serif',
                  fontSize: '1.125rem',
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#D0D6F9';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#FFFFFF';
                }}
              >
                LOGIN
              </button>
            </form>
          </div>
        </main>
      </div>
    </>
  )
}