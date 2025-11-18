import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Image from 'next/image';
import styles from '../styles/Navbar.module.css';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();

  // Check screen size on mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) {
        setIsMenuOpen(false); // Close menu when resizing to desktop
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path: string): boolean => {
    return router.pathname === path;
  };

  // Close menu when route changes
  useEffect(() => {
    const handleRouteChange = () => {
      setIsMenuOpen(false);
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router]);

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Image 
          src="/assets/shared/logo.svg" 
          alt="Space Tourism Logo" 
          width={48}
          height={48}
        />
      </div>

      <button 
        className={`${styles.mobileMenuButton} ${isMenuOpen ? styles.active : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={`${styles.nav} ${isMenuOpen ? styles.open : ''}`}>
        <div className={styles.navBackground}></div>
        
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <Link 
              href="/" 
              className={`${styles.navLink} ${isActive('/') ? styles.active : ''}`}
              onClick={closeMenu}
            >
              <span className={styles.navNumber}>00</span>
              <span className={styles.navText}>HOME</span>
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link 
              href="/destination" 
              className={`${styles.navLink} ${isActive('/destination') ? styles.active : ''}`}
              onClick={closeMenu}
            >
              <span className={styles.navNumber}>01</span>
              <span className={styles.navText}>DESTINATION</span>
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link 
              href="/crew" 
              className={`${styles.navLink} ${isActive('/crew') ? styles.active : ''}`}
              onClick={closeMenu}
            >
              <span className={styles.navNumber}>02</span>
              <span className={styles.navText}>CREW</span>
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link 
              href="/technology" 
              className={`${styles.navLink} ${isActive('/technology') ? styles.active : ''}`}
              onClick={closeMenu}
            >
              <span className={styles.navNumber}>03</span>
              <span className={styles.navText}>TECHNOLOGY</span>
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link 
              href="/about" 
              className={`${styles.navLink} ${isActive('/about') ? styles.active : ''}`}
              onClick={closeMenu}
            >
              <span className={styles.navNumber}>04</span>
              <span className={styles.navText}>ABOUT</span>
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link 
              href="/login" 
              className={`${styles.navLink} ${isActive('/login') ? styles.active : ''}`}
              onClick={closeMenu}
            >
              <span className={styles.navNumber}>05</span>
              <span className={styles.navText}>LOGIN</span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;