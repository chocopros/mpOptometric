import React, { useState } from 'react';

export default function Navbar({ activePage, setActivePage, cartCount, toggleCart }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Inicio' },
    { id: 'services', label: 'Servicios' },
    { id: 'store', label: 'Catálogo' },
    { id: 'booking', label: 'Citas' },
    { id: 'contact', label: 'Contacto' },
  ];

  const handleNavClick = (id) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav style={styles.navContainer}>
      <div className="container" style={styles.navbar}>
        {/* Brand Logo */}
        <div style={styles.logo} onClick={() => handleNavClick('home')}>
          m<span style={styles.logoAlt}>arielba</span>
          <span style={styles.logoSub}>Optometric</span>
        </div>

        {/* Desktop Navigation Links (now uses responsive className instead of inline @media) */}
        <div className="navbar-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                ...styles.navLink,
                ...(activePage === item.id ? styles.activeNavLink : {}),
              }}
            >
              {item.label}
              {activePage === item.id && <span style={styles.activeDot} />}
            </button>
          ))}
        </div>

        {/* Right side items (Cart + Mobile Toggle) */}
        <div style={styles.rightSection}>
          <button onClick={toggleCart} style={styles.cartButton} aria-label="Carrito de compras">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {cartCount > 0 && <span style={styles.cartBadge}>{cartCount}</span>}
          </button>

          {/* Mobile Menu Button (uses className responsive trigger) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="navbar-mobile-toggle"
            style={styles.mobileToggleBtn}
            aria-label="Menú móvil"
          >
            {mobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div style={styles.mobileMenu}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                ...styles.mobileNavLink,
                ...(activePage === item.id ? styles.mobileActiveNavLink : {}),
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

const styles = {
  navContainer: {
    position: 'sticky',
    top: 0,
    left: 0,
    right: 0,
    height: 'var(--header-height)',
    backgroundColor: 'rgba(252, 248, 248, 0.85)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--color-border)',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    transition: 'var(--transition)',
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '100%',
  },
  logo: {
    fontFamily: 'var(--font-title)',
    fontSize: '1.65rem',
    fontWeight: '600',
    color: 'var(--color-text-main)',
    cursor: 'pointer',
    letterSpacing: '-0.5px',
    userSelect: 'none',
  },
  logoAlt: {
    fontFamily: 'var(--font-body)',
    fontWeight: '300',
    fontSize: '1.4rem',
    color: 'var(--color-primary-dark)',
  },
  logoSub: {
    fontFamily: 'var(--font-body)',
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '2.5px',
    color: 'var(--color-text-muted)',
    display: 'block',
    marginTop: '-4px',
    paddingLeft: '2px',
  },
  navLink: {
    background: 'none',
    border: 'none',
    fontFamily: 'var(--font-body)',
    fontSize: '0.92rem',
    fontWeight: '500',
    color: 'var(--color-text-muted)',
    cursor: 'pointer',
    position: 'relative',
    padding: '0.4rem 0',
    marginLeft: '2rem',
    transition: 'var(--transition)',
  },
  activeNavLink: {
    color: 'var(--color-text-main)',
    fontWeight: '600',
  },
  activeDot: {
    position: 'absolute',
    bottom: '-2px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    backgroundColor: 'var(--color-primary)',
  },
  rightSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.2rem',
  },
  cartButton: {
    background: 'none',
    border: 'none',
    color: 'var(--color-text-main)',
    cursor: 'pointer',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.4rem',
    borderRadius: '50%',
    transition: 'var(--transition)',
  },
  cartBadge: {
    position: 'absolute',
    top: '-2px',
    right: '-2px',
    backgroundColor: 'var(--color-primary)',
    color: '#FFFFFF',
    fontSize: '0.7rem',
    fontWeight: '700',
    minWidth: '16px',
    height: '16px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 4px',
    boxShadow: '0 2px 5px rgba(216, 138, 150, 0.4)',
  },
  mobileToggleBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--color-text-main)',
    cursor: 'pointer',
    padding: '0.4rem',
  },
  mobileMenu: {
    position: 'absolute',
    top: 'var(--header-height)',
    left: 0,
    right: 0,
    backgroundColor: 'var(--color-bg-card)',
    borderBottom: '1px solid var(--color-border)',
    padding: '1.5rem 2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
    boxShadow: 'var(--shadow-md)',
    animation: 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
    zIndex: 999,
  },
  mobileNavLink: {
    background: 'none',
    border: 'none',
    fontFamily: 'var(--font-body)',
    fontSize: '1.05rem',
    fontWeight: '500',
    color: 'var(--color-text-muted)',
    textAlign: 'left',
    padding: '0.5rem 0',
    cursor: 'pointer',
    width: '100%',
    borderBottom: '1px solid rgba(239, 228, 229, 0.4)',
  },
  mobileActiveNavLink: {
    color: 'var(--color-primary-dark)',
    fontWeight: '600',
    paddingLeft: '0.5rem',
    borderLeft: '2px solid var(--color-primary)',
  },
};
