"use client";

import { useState } from "react";
import Image from "next/image";
import { FaInstagram, FaLinkedin } from "react-icons/fa";

const NAV_SECTIONS = [
  {
    title: "mettā muse",
    links: ["About Us", "Stories", "Artisans", "Boutiques", "Contact Us", "EU Compliances Docs"],
  },
  {
    title: "QUICK LINKS",
    links: ["Orders & Shipping", "Join/Login as a Seller", "Payment & Pricing",
            "Return & Refunds", "FAQs", "Privacy Policy", "Terms & Conditions"],
  },
];

export default function Footer() {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const toggle = (title: string) =>
    setOpenSections((p) => ({ ...p, [title]: !p[title] }));

  return (
    <footer className="site-footer">
      
      <div className="footer-top">
        <div className="container footer-top-inner">
          <div className="footer-newsletter">
            <p className="footer-heading">BE THE FIRST TO KNOW</p>
            <p className="footer-sub desktop-only">Sign up for updates from mettā muse.</p>
            <p className="footer-sub desktop-hide" style={{ lineHeight: 1.5, marginBottom: "24px" }}>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. this is simply dummy text.
            </p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                placeholder="Enter your e-mail..."
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-btn">SUBSCRIBE</button>
            </form>
          </div>

          <div className="footer-contact-col">
            <hr className="footer-hr desktop-hide" />
            
            <p className="footer-heading">CALL US</p>
            <div className="call-us-row">
              <a href="tel:+442211335360" className="footer-contact-link">+44 221 133 5360</a>
              <span className="call-us-sep desktop-hide">♦</span>
              <a href="mailto:customercare@mettamuse.com" className="footer-contact-link">
                customercare@mettamuse.com
              </a>
            </div>

            <hr className="footer-hr desktop-hide" />

            <p className="footer-heading footer-heading--mt">CURRENCY</p>
            <div className="currency-row" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Image src="/footer/United States of America (US).png" alt="US Flag" width={24} height={24} style={{ borderRadius: '50%' }} />
              <span className="desktop-only">•</span>
              <span className="call-us-sep desktop-hide" style={{ margin: 0 }}>♦</span>
              <span>USD</span>
            </div>
            <p className="footer-disclaimer desktop-only">
              Transactions will be completed in Euros and a currency reference is available on hover.
            </p>
          </div>
        </div>
      </div>

      <hr className="footer-hr" />

      
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          
          {NAV_SECTIONS.map((sec) => (
            <div key={sec.title} className="footer-col">
              <p className="footer-col-heading">{sec.title}</p>
              <ul className="footer-links">
                {sec.links.map((link) => (
                  <li key={link}><a href="/" className="footer-link">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}

          
          <div className="footer-accordions">
            {NAV_SECTIONS.map((sec) => (
              <div key={`m-${sec.title}`} className="footer-accordion">
                <button
                  className="footer-accordion-btn"
                  onClick={() => toggle(sec.title)}
                  aria-expanded={!!openSections[sec.title]}
                  type="button"
                >
                  {sec.title}
                  <svg
                    className={`footer-chevron${openSections[sec.title] ? " open" : ""}`}
                    width="12" height="7" viewBox="0 0 12 7" fill="none" aria-hidden="true"
                  >
                    <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
                {openSections[sec.title] && (
                  <ul className="footer-links footer-accordion-links">
                    {sec.links.map((link) => (
                      <li key={link}><a href="/" className="footer-link">{link}</a></li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            
            <div className="footer-accordion desktop-hide">
              <button
                className="footer-accordion-btn"
                onClick={() => toggle("FOLLOW US")}
                aria-expanded={!!openSections["FOLLOW US"]}
                type="button"
              >
                FOLLOW US
                <svg
                  className={`footer-chevron${openSections["FOLLOW US"] ? " open" : ""}`}
                  width="12" height="7" viewBox="0 0 12 7" fill="none" aria-hidden="true"
                >
                  <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
              {openSections["FOLLOW US"] && (
                <div className="footer-accordion-links" style={{ paddingBottom: "16px" }}>
                  <div className="social-links" style={{ marginBottom: 0 }}>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Instagram">
                      <FaInstagram size={18} />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
                      <FaLinkedin size={18} />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          
          <div className="footer-social-col">
            <p className="footer-col-heading desktop-only">FOLLOW US</p>
            <div className="social-links desktop-only">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                 className="social-btn" aria-label="Instagram">
                <FaInstagram size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                 className="social-btn" aria-label="LinkedIn">
                <FaLinkedin size={18} />
              </a>
            </div>

            <p className="footer-col-heading footer-col-heading--mt">mettā muse ACCEPTS</p>
            <div className="payment-badges" style={{ marginTop: "12px", display: "flex", flexWrap: "nowrap", gap: "6px" }}>
              {["gpay.png", "master.png", "paypal.png", "amex.png", "applepay.png", "opay-logo.png"].map((badge) => (
                <div key={badge} className="payment-badge" style={{ background: '#fff', borderRadius: '4px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, minWidth: 0, maxWidth: '56px', height: '34px', padding: '4px' }}>
                  <Image
                    src={`/footer/${badge}`}
                    alt={badge.replace(".png", "")}
                    width={40}
                    height={24}
                    style={{ objectFit: 'contain', width: '100%', height: '100%' }}
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="footer-copy">
        <p>Copyright © 2023 mettā muse. All rights reserved.</p>
      </div>
    </footer>
  );
}
