"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            className="menu-btn"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            type="button"
          >
            <svg width="24" height="24" viewBox="-2 -5 24 24" fill="none" aria-hidden="true">
              <rect width="20" height="2" rx="1" fill="currentColor" />
              <rect y="6" width="20" height="2" rx="1" fill="currentColor" />
              <rect y="12" width="20" height="2" rx="1" fill="currentColor" />
            </svg>
          </button>

          <span className="logo-mark" aria-hidden="true">
            <svg width="32" height="32" viewBox="-2 -2 32 32" fill="none">
              <circle cx="14" cy="14" r="12.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M14 1.5Q21 14 14 26.5Q7 14 14 1.5Z" stroke="currentColor" strokeWidth="1.2" fill="none" />
              <path d="M1.5 14Q14 7 26.5 14Q14 21 1.5 14Z" stroke="currentColor" strokeWidth="1.2" fill="none" />
            </svg>
          </span>
        </div>

        <Link href="/" className="logo-wordmark" aria-label="mettā muse home">
          LOGO
        </Link>

        <div className="header-actions">
          <button className="icon-btn" aria-label="Search" type="button">
            <svg width="24" height="24" viewBox="-2 -2 24 24" fill="none" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="7" stroke="currentColor" strokeWidth="1.5" />
              <path d="M14 14L18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <button className="icon-btn" aria-label="Wishlist" type="button">
            <svg width="24" height="24" viewBox="-2 -3 24 24" fill="none" aria-hidden="true">
              <path d="M10 16.5C10 16.5 1.5 11 1.5 5.5C1.5 3 3.5 1 6 1 7.8 1 9.2 2 10 3 10.8 2 12.2 1 14 1 16.5 1 18.5 3 18.5 5.5 18.5 11 10 16.5 10 16.5Z" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          <button className="icon-btn" aria-label="Shopping bag" type="button" style={{ display: 'flex', alignItems: 'center' }}>
            <svg width="24" height="24" viewBox="1.5 1.5 17 17" fill="none" aria-hidden="true">
              <path d="M4 6H16L14 17H6L4 6Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M7 6C7 6 7 3 10 3C13 3 13 6 13 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
          
          <button className="icon-btn desktop-only" aria-label="Account" type="button">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="10" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
              <path d="M3 18C3 18 4 13 10 13C16 13 17 18 17 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <button className="lang-btn desktop-only" aria-label="Change language" type="button">
            ENG
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
              <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      
      <nav className="main-nav" aria-label="Main navigation">
        <Link href="/">SHOP</Link>
        <Link href="/">SKILLS</Link>
        <Link href="/">STORIES</Link>
        <Link href="/">ABOUT</Link>
        <Link href="/">CONTACT US</Link>
      </nav>

      
      {menuOpen && (
        <>
          <div
            className="nav-overlay"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <button
              className="close-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              type="button"
            >
              ✕
            </button>
            <Link href="/" onClick={() => setMenuOpen(false)}>SHOP</Link>
            <Link href="/" onClick={() => setMenuOpen(false)}>SKILLS</Link>
            <Link href="/" onClick={() => setMenuOpen(false)}>STORIES</Link>
            <Link href="/" onClick={() => setMenuOpen(false)}>ABOUT</Link>
            <Link href="/" onClick={() => setMenuOpen(false)}>CONTACT US</Link>
          </nav>
        </>
      )}
    </header>
  );
}
