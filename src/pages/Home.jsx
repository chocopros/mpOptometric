import React from 'react';

export default function Home({ setActivePage }) {
  const featuredProducts = [
    {
      id: 'f1',
      name: 'Rose Gold Silhouette',
      price: '$180.00',
      category: 'Recetados',
      image: '/assets/frame_round.png',
    },
    {
      id: 'f2',
      name: 'Dusty Rose Cat-Eye',
      price: '$210.00',
      category: 'Recetados',
      image: '/assets/frame_cateye.png',
    },
    {
      id: 'f3',
      name: 'Crystal Blush Square',
      price: '$195.00',
      category: 'Recetados',
      image: '/assets/frame_square.png',
    },
  ];

  return (
    <div style={styles.page}>
      
      {/* Hero Section */}
      <section style={styles.heroSection} className="animate-fade">
        <div className="container hero-grid">
          <div style={styles.heroText}>
            <span style={styles.heroSubtitle}>Alta Optometría & Estilo Boutique</span>
            <h1 style={styles.heroTitle}>
              Tu visión, redefinida con <span style={styles.accentText}>elegancia</span>
            </h1>
            <p style={styles.heroDesc}>
              En <strong>marielbaOptometric</strong> unimos la precisión científica de la salud visual con la exclusividad del diseño de autor. Encuentra marcos que complementan tu rostro y realzan tu personalidad.
            </p>
            <div style={styles.heroCta}>
              <button onClick={() => setActivePage('booking')} className="btn btn-primary" style={styles.ctaBtn}>
                Agendar Examen
              </button>
              <button onClick={() => setActivePage('store')} className="btn btn-secondary" style={styles.ctaBtn}>
                Ver Colección
              </button>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <img src="/assets/hero_bg.png" alt="marielbaOptometric Boutique" style={styles.heroImage} />
            <div style={styles.heroImageOverlay}></div>
          </div>
        </div>
      </section>

      {/* Philosophy Statement */}
      <section style={styles.philosophySection}>
        <div className="container" style={styles.philosophyContainer}>
          <span style={styles.philosophySubtitle}>Nuestra Filosofía</span>
          <h2 style={styles.philosophyTitle}>Salud Visual y Estética Facial en Perfecta Armonía</h2>
          <p style={styles.philosophyText}>
            Creemos que tus lentes son tu carta de presentación más importante. No solo realizamos evaluaciones clínicas exhaustivas con tecnología de vanguardia, sino que te guiamos a través del arte del <strong>visajismo</strong> para encontrar la montura ideal según las proporciones de tu rostro, tono de piel y estilo de vida.
          </p>
          <div className="values-grid">
            <div style={styles.valueCard}>
              <div style={styles.valueIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 12c0-3-6-9-10-9S2 9 2 12s6 9 10 9 10-6 10-9z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </div>
              <h3 style={styles.valueCardTitle}>Examen de Precisión</h3>
              <p style={styles.valueCardText}>Evaluaciones integrales computarizadas para garantizar una refracción exacta y monitoreo de salud ocular.</p>
            </div>
            <div style={styles.valueCard}>
              <div style={styles.valueIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3 style={styles.valueCardTitle}>Estilo de Autor</h3>
              <p style={styles.valueCardText}>Monturas exclusivas en acetato de cristal y metales nobles seleccionadas bajo estándares de alta costura.</p>
            </div>
            <div style={styles.valueCard}>
              <div style={styles.valueIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="7"></circle>
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                </svg>
              </div>
              <h3 style={styles.valueCardTitle}>Garantía de Calidad</h3>
              <p style={styles.valueCardText}>Lentes de laboratorio con tratamientos antirreflejo premium, filtro azul y recubrimientos anti-rayaduras.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section (NEW PROFILE FEATURE) */}
      <section style={styles.founderSection}>
        <div className="container founder-grid">
          <div style={styles.founderImgContainer}>
            <img src="/assets/marielba_profile.png" alt="Dra. Marielba de los Ángeles Pérez Acosta" style={styles.founderImg} />
            <div style={styles.founderImgBorder}></div>
          </div>
          <div style={styles.founderText}>
            <span style={styles.founderSubtitle}>Optometrista & Fundadora</span>
            <h2 style={styles.founderName}>Dra. Marielba de los Ángeles Pérez Acosta</h2>
            <div style={styles.founderQuoteBlock}>
              <p style={styles.founderQuote}>
                "Mi misión clínica y artística es cuidar de tu salud ocular aportando la mayor exactitud diagnóstica, mientras te ayudo a expresar tu verdadera esencia y estilo a través de monturas boutique de autor."
              </p>
            </div>
            <p style={styles.founderBio}>
              Con amplia trayectoria en optometría computarizada y una gran pasión por el diseño de modas y visagismo facial, la Dra. Marielba lidera personalmente cada consulta en nuestra sede boutique en Las Mercedes. Su enfoque combina la rigurosidad científica de la salud visual con la curaduría estética de tendencias globales.
            </p>
            
            {/* Real Social links */}
            <div style={styles.founderSocialRow}>
              <span style={styles.socialLabel}>Conéctate conmigo:</span>
              <div style={styles.socialButtons}>
                <a href="https://www.facebook.com/MarielbaPereZA" target="_blank" rel="noopener noreferrer" style={styles.fSocialLink} aria-label="Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                  <span>Facebook</span>
                </a>
                <a href="https://www.instagram.com/marielbaacosta/" target="_blank" rel="noopener noreferrer" style={styles.fSocialLink} aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            <button onClick={() => setActivePage('booking')} className="btn btn-primary" style={styles.founderBtn}>
              Agendar consulta con Dra. Marielba
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={styles.featuredSection}>
        <div className="container">
          <div className="text-center" style={styles.featuredHeader}>
            <span style={styles.featuredSubtitle}>Curaduría de Temporada</span>
            <h2 style={styles.featuredTitle}>Diseños Destacados</h2>
            <p style={styles.featuredText}>Un vistazo a nuestras monturas más codiciadas, diseñadas con sutiles toques rosas y metales finos.</p>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <div key={product.id} style={styles.productCard} className="product-card-hover">
                <div style={styles.productImgContainer}>
                  <img src={product.image} alt={product.name} style={styles.productImg} />
                </div>
                <div style={styles.productDetails}>
                  <span style={styles.productCategory}>{product.category}</span>
                  <h3 style={styles.productName}>{product.name}</h3>
                  <div style={styles.productFooter}>
                    <span style={styles.productPrice}>{product.price}</span>
                    <button onClick={() => setActivePage('store')} style={styles.productLink}>
                      Ver Detalles →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center" style={styles.allProductsCta}>
            <button onClick={() => setActivePage('store')} className="btn btn-secondary">
              Ver Catálogo Completo
            </button>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section style={styles.testimonialsSection}>
        <div className="container">
          <div className="text-center" style={styles.featuredHeader}>
            <span style={styles.featuredSubtitle}>Experiencias marielba</span>
            <h2 style={styles.featuredTitle}>Lo que dicen nuestros clientes</h2>
          </div>
          <div className="testimonials-grid">
            <div style={styles.testimonialCard}>
              <div style={styles.quoteIcon}>“</div>
              <p style={styles.testimonialText}>
                No solo obtuve una prescripción exacta que me alivió la fatiga digital, sino que la montura Rose Gold me queda impecable. La asesoría según la forma de mi rostro fue excepcional. ¡Totalmente recomendados!
              </p>
              <div style={styles.testimonialAuthor}>
                <span style={styles.authorName}>Valeria Mendoza</span>
                <span style={styles.authorRole}>Diseñadora de Interiores</span>
              </div>
            </div>
            <div style={styles.testimonialCard}>
              <div style={styles.quoteIcon}>“</div>
              <p style={styles.testimonialText}>
                La experiencia en marielbaOptometric es de primer nivel. El espacio clínico es impecable, el equipo de diagnóstico es moderno y sus lentes en acetato rosa translúcido son lo más elegante que he usado.
              </p>
              <div style={styles.testimonialAuthor}>
                <span style={styles.authorName}>Alejandro Ruiz</span>
                <span style={styles.authorRole}>Consultor Corporativo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
  },
  heroSection: {
    padding: '3rem 0',
    backgroundColor: '#FCF8F8',
    overflow: 'hidden',
  },
  heroText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  heroSubtitle: {
    fontSize: '0.82rem',
    textTransform: 'uppercase',
    letterSpacing: '2.5px',
    color: 'var(--color-primary-dark)',
    fontWeight: '600',
  },
  heroTitle: {
    fontSize: '3.6rem',
    lineHeight: '1.1',
    letterSpacing: '-1.5px',
  },
  accentText: {
    color: 'var(--color-primary-dark)',
    fontStyle: 'italic',
  },
  heroDesc: {
    fontSize: '1.08rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.6',
    maxWidth: '520px',
  },
  heroCta: {
    display: 'flex',
    gap: '1.2rem',
    marginTop: '1rem',
  },
  ctaBtn: {
    padding: '0.9rem 2.2rem',
    fontSize: '0.95rem',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  heroImageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(to bottom, rgba(216,138,150,0.05), rgba(46,40,41,0.15))',
  },
  
  philosophySection: {
    padding: '6rem 0',
    backgroundColor: '#FFFFFF',
    borderTop: '1px solid var(--color-border)',
    borderBottom: '1px solid var(--color-border)',
  },
  philosophyContainer: {
    maxWidth: '900px',
    textAlign: 'center',
  },
  philosophySubtitle: {
    fontSize: '0.82rem',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    color: 'var(--color-primary)',
    fontWeight: '600',
  },
  philosophyTitle: {
    fontSize: '2.2rem',
    margin: '0.8rem 0 1.5rem 0',
  },
  philosophyText: {
    fontSize: '1.1rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.7',
    marginBottom: '3.5rem',
  },
  valueCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
    padding: '1.5rem',
    borderRadius: 'var(--radius-md)',
    backgroundColor: 'var(--color-primary-ultra-light)',
    border: '1px solid rgba(216, 138, 150, 0.15)',
    transition: 'var(--transition)',
  },
  valueIcon: {
    color: 'var(--color-primary-dark)',
    width: '45px',
    height: '45px',
    borderRadius: '8px',
    backgroundColor: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-sm)',
  },
  valueCardTitle: {
    fontSize: '1.25rem',
    fontFamily: 'var(--font-title)',
  },
  valueCardText: {
    fontSize: '0.88rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.5',
  },

  /* Founder Profile styling */
  founderSection: {
    padding: '6.5rem 0',
    backgroundColor: '#FFFFFF',
    borderBottom: '1px solid var(--color-border)',
  },
  founderImgContainer: {
    position: 'relative',
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-md)',
    height: '380px',
    maxWidth: '320px',
    justifySelf: 'center',
  },
  founderImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  founderImgBorder: {
    position: 'absolute',
    top: '10px',
    left: '10px',
    right: '10px',
    bottom: '10px',
    border: '1px solid rgba(216, 138, 150, 0.4)',
    borderRadius: 'calc(var(--radius-lg) - 10px)',
    pointerEvents: 'none',
  },
  founderText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
    textAlign: 'left',
  },
  founderSubtitle: {
    fontSize: '0.82rem',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    color: 'var(--color-primary-dark)',
    fontWeight: '600',
  },
  founderName: {
    fontSize: '2.1rem',
    fontFamily: 'var(--font-title)',
    lineHeight: '1.2',
  },
  founderQuoteBlock: {
    borderLeft: '3px solid var(--color-primary)',
    paddingLeft: '1.2rem',
    margin: '0.5rem 0',
  },
  founderQuote: {
    fontStyle: 'italic',
    fontSize: '1.1rem',
    color: 'var(--color-text-main)',
    lineHeight: '1.5',
  },
  founderBio: {
    fontSize: '0.95rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.6',
  },
  founderSocialRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
    marginTop: '0.5rem',
  },
  socialLabel: {
    fontSize: '0.8rem',
    fontWeight: '600',
    color: 'var(--color-text-main)',
  },
  socialButtons: {
    display: 'flex',
    gap: '1rem',
  },
  fSocialLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 1rem',
    backgroundColor: 'var(--color-primary-ultra-light)',
    border: '1px solid var(--color-border)',
    borderRadius: '20px',
    color: 'var(--color-primary-dark)',
    fontSize: '0.85rem',
    fontWeight: '600',
    transition: 'var(--transition)',
  },
  founderBtn: {
    alignSelf: 'flex-start',
    marginTop: '1rem',
    padding: '0.75rem 2rem',
  },

  featuredSection: {
    padding: '6rem 0',
    backgroundColor: '#FCF8F8',
  },
  featuredHeader: {
    maxWidth: '600px',
    margin: '0 auto 3.5rem auto',
    textAlign: 'center',
  },
  featuredSubtitle: {
    fontSize: '0.82rem',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    color: 'var(--color-primary)',
    fontWeight: '600',
  },
  featuredTitle: {
    fontSize: '2.2rem',
    margin: '0.5rem 0 1rem 0',
  },
  featuredText: {
    fontSize: '0.95rem',
    color: 'var(--color-text-muted)',
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 'var(--radius-md)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)',
    border: '1px solid var(--color-border)',
    transition: 'var(--transition)',
    display: 'flex',
    flexDirection: 'column',
  },
  productImgContainer: {
    backgroundColor: '#FAF5F5',
    height: '260px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1.5rem',
    overflow: 'hidden',
  },
  productImg: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    transition: 'transform 0.5s ease',
  },
  productDetails: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  productCategory: {
    fontSize: '0.75rem',
    color: 'var(--color-primary-dark)',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  productName: {
    fontSize: '1.2rem',
    fontFamily: 'var(--font-title)',
  },
  productFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '0.5rem',
  },
  productPrice: {
    fontWeight: '600',
    color: 'var(--color-text-main)',
    fontSize: '1.05rem',
  },
  productLink: {
    background: 'none',
    border: 'none',
    color: 'var(--color-primary-dark)',
    fontWeight: '600',
    fontSize: '0.85rem',
    cursor: 'pointer',
    fontFamily: 'var(--font-body)',
  },
  allProductsCta: {
    marginTop: '3.5rem',
  },

  testimonialsSection: {
    padding: '6rem 0',
    backgroundColor: '#FFFFFF',
    borderTop: '1px solid var(--color-border)',
  },
  testimonialCard: {
    padding: '2.5rem',
    backgroundColor: 'var(--color-primary-ultra-light)',
    borderRadius: 'var(--radius-lg)',
    border: '1px solid rgba(216, 138, 150, 0.12)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
    position: 'relative',
  },
  quoteIcon: {
    fontSize: '4.5rem',
    fontFamily: 'var(--font-title)',
    color: 'rgba(216, 138, 150, 0.25)',
    position: 'absolute',
    top: '5px',
    left: '20px',
    lineHeight: '0',
  },
  testimonialText: {
    fontSize: '1rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.6',
    zIndex: 1,
  },
  testimonialAuthor: {
    display: 'flex',
    flexDirection: 'column',
    marginTop: 'auto',
  },
  authorName: {
    fontWeight: '600',
    fontSize: '0.95rem',
    color: 'var(--color-text-main)',
  },
  authorRole: {
    fontSize: '0.78rem',
    color: 'var(--color-primary-dark)',
  },
};

// CSS support for card hover selector and social link hover states
if (typeof window !== 'undefined') {
  const customStyles = document.createElement('style');
  customStyles.textContent = `
    .product-card-hover:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-md) !important;
      border-color: rgba(216, 138, 150, 0.4) !important;
    }
    .product-card-hover:hover img {
      transform: scale(1.06);
    }
    a[style*="background-color: var(--color-primary-ultra-light)"]:hover {
      background-color: var(--color-primary-light) !important;
      border-color: var(--color-primary) !important;
      transform: translateY(-1px);
    }
  `;
  document.head.appendChild(customStyles);
}
