import React, { useState } from 'react';

export default function Footer({ setActivePage }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const navigateTo = (pageId) => {
    setActivePage(pageId);
    window.scrollTo(0, 0);
  };

  return (
    <footer style={styles.footerContainer}>
      <div className="container footer-grid">
        
        {/* Brand Description Column */}
        <div style={styles.column}>
          <div style={styles.logo}>
            m<span style={styles.logoAlt}>arielba</span>
            <span style={styles.logoSub}>Optometric</span>
          </div>
          <p style={styles.description}>
            Dirección Clínica: <strong>Dra. Marielba de los Ángeles Pérez Acosta</strong>. Fusionamos la excelencia clínica oftalmológica con la asesoría de visagismo más refinada.
          </p>
          <div style={styles.socials}>
            <a href="https://www.facebook.com/MarielbaPereZA" target="_blank" rel="noopener noreferrer" style={styles.socialLink} aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="https://www.instagram.com/marielbaacosta/" target="_blank" rel="noopener noreferrer" style={styles.socialLink} aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
          </div>
        </div>

        {/* Links Column */}
        <div style={styles.column}>
          <h4 style={styles.columnTitle}>Explorar</h4>
          <ul style={styles.linkList}>
            <li><button onClick={() => navigateTo('home')} style={styles.linkButton}>Inicio</button></li>
            <li><button onClick={() => navigateTo('services')} style={styles.linkButton}>Servicios Visuales</button></li>
            <li><button onClick={() => navigateTo('store')} style={styles.linkButton}>Catálogo Exclusivo</button></li>
            <li><button onClick={() => navigateTo('booking')} style={styles.linkButton}>Reservar Cita</button></li>
            <li><button onClick={() => navigateTo('contact')} style={styles.linkButton}>Contacto</button></li>
          </ul>
        </div>

        {/* Hours Column */}
        <div style={styles.column}>
          <h4 style={styles.columnTitle}>Horario de Clínica</h4>
          <ul style={styles.hoursList}>
            <li style={styles.hoursItem}>
              <span style={styles.day}>Lunes - Viernes:</span>
              <span style={styles.hours}>8:00 AM - 6:00 PM</span>
            </li>
            <li style={styles.hoursItem}>
              <span style={styles.day}>Sábados:</span>
              <span style={styles.hours}>9:00 AM - 2:00 PM</span>
            </li>
            <li style={styles.hoursItem}>
              <span style={styles.day}>Domingos:</span>
              <span style={styles.closed}>Cerrado</span>
            </li>
          </ul>
          <p style={styles.address}>
            Av. Principal de Las Mercedes, Edif. Boutique 101.<br />Caracas, Venezuela
          </p>
          <p style={styles.contactEmail}>
            <span style={{ marginRight: '6px' }}>✉</span>
            <a href="mailto:marielbaperezacosta@gmail.com" className="footer-email-link" style={styles.emailLink}>
              marielbaperezacosta@gmail.com
            </a>
          </p>
        </div>

        {/* Newsletter Column */}
        <div style={styles.column}>
          <h4 style={styles.columnTitle}>Novedades & Estilo</h4>
          <p style={styles.newsletterText}>
            Subscríbete para recibir lanzamientos de nuevas colecciones de lentes y tips para el cuidado visual de la Dra. Marielba.
          </p>
          <form onSubmit={handleSubscribe} style={styles.newsletterForm}>
            <input
              type="email"
              placeholder="Tu correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />
            <button type="submit" style={styles.submitBtn}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
          {subscribed && (
            <p style={styles.successMessage}>¡Gracias por suscribirte a marielbaOptometric!</p>
          )}
        </div>

      </div>

      {/* Footer Bottom copyright */}
      <div style={styles.bottomBar}>
        <div className="container" style={styles.bottomContent}>
          <p style={styles.copyright}>
            © {new Date().getFullYear()} marielbaOptometric. Todos los derechos reservados.
          </p>
          <p style={styles.legalLinks}>
            <a href="#privacidad" style={styles.legalLink}>Privacidad</a> · <a href="#terminos" style={styles.legalLink}>Términos</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footerContainer: {
    backgroundColor: '#1E1719', // Extremely dark warm plummy black
    color: '#FCF8F8',
    padding: '4.5rem 0 0 0',
    borderTop: '1px solid var(--color-border)',
    marginTop: 'auto',
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  logo: {
    fontFamily: 'var(--font-title)',
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#FFFFFF',
    cursor: 'pointer',
    letterSpacing: '-0.5px',
  },
  logoAlt: {
    fontFamily: 'var(--font-body)',
    fontWeight: '300',
    fontSize: '1.3rem',
    color: 'var(--color-primary)',
  },
  logoSub: {
    fontFamily: 'var(--font-body)',
    fontSize: '0.7rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    color: '#D88A96',
    display: 'block',
    marginTop: '-4px',
  },
  description: {
    fontSize: '0.88rem',
    color: '#B3A6A8',
    lineHeight: '1.5',
  },
  socials: {
    display: 'flex',
    gap: '1rem',
  },
  socialLink: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: 'rgba(252, 248, 248, 0.08)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'var(--transition)',
    border: '1px solid rgba(252, 248, 248, 0.1)',
    color: '#B3A6A8',
  },
  columnTitle: {
    fontSize: '1.05rem',
    fontWeight: '600',
    color: '#FFFFFF',
    position: 'relative',
    paddingBottom: '0.5rem',
    letterSpacing: '0.5px',
  },
  linkList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.65rem',
  },
  linkButton: {
    background: 'none',
    border: 'none',
    color: '#B3A6A8',
    fontSize: '0.9rem',
    textAlign: 'left',
    padding: 0,
    cursor: 'pointer',
    fontFamily: 'var(--font-body)',
    transition: 'var(--transition)',
  },
  hoursList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
  },
  hoursItem: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.88rem',
    color: '#B3A6A8',
  },
  day: {
    fontWeight: '500',
  },
  hours: {
    color: '#FFFFFF',
  },
  closed: {
    color: 'var(--color-primary)',
    fontStyle: 'italic',
  },
  address: {
    fontSize: '0.82rem',
    color: '#9E8E91',
    lineHeight: '1.4',
    marginTop: '0.5rem',
  },
  contactEmail: {
    fontSize: '0.85rem',
    color: '#B3A6A8',
    marginTop: '0.5rem',
    display: 'flex',
    alignItems: 'center',
  },
  emailLink: {
    color: 'var(--color-primary)',
    textDecoration: 'none',
    transition: 'var(--transition)',
    fontWeight: '500',
  },
  newsletterText: {
    fontSize: '0.88rem',
    color: '#B3A6A8',
  },
  newsletterForm: {
    display: 'flex',
    borderBottom: '1px solid rgba(252, 248, 248, 0.2)',
    paddingBottom: '0.3rem',
  },
  input: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#FFFFFF',
    fontFamily: 'var(--font-body)',
    fontSize: '0.88rem',
    width: '100%',
    outline: 'none',
    padding: '0.4rem 0',
  },
  submitBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--color-primary)',
    cursor: 'pointer',
    padding: '0 0.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successMessage: {
    fontSize: '0.78rem',
    color: 'var(--color-primary)',
    marginTop: '0.5rem',
  },
  bottomBar: {
    borderTop: '1px solid rgba(252, 248, 248, 0.06)',
    padding: '1.8rem 0',
    marginTop: '3.5rem',
  },
  bottomContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  copyright: {
    fontSize: '0.8rem',
    color: '#8A7A7D',
  },
  legalLinks: {
    display: 'flex',
    gap: '1rem',
    fontSize: '0.8rem',
    color: '#8A7A7D',
  },
  legalLink: {
    transition: 'var(--transition)',
  },
};
