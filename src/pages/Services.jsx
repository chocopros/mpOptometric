import React, { useState } from 'react';

export default function Services({ setActivePage, setPreSelectedService }) {
  const [expandedCard, setExpandedCard] = useState(null);

  const services = [
    {
      id: 'exam-completo',
      name: 'Examen Visual Computarizado Integral',
      shortDesc: 'Evaluación oftalmológica completa con tecnología de refracción digital computarizada.',
      price: '$50.00',
      note: 'Gratis con la compra de tus cristales',
      duration: '45 minutos',
      includes: [
        'Refracción computarizada digital de alta precisión',
        'Tonometría ocular (medición de presión intraocular)',
        'Evaluación preliminar de retina y fondo de ojo',
        'Prueba de agudeza visual y balance muscular',
        'Diagnóstico y receta de corrección óptica'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10"></circle>
          <circle cx="12" cy="12" r="3"></circle>
        </svg>
      )
    },
    {
      id: 'visagismo',
      name: 'Asesoría de Visagismo & Estilo de Monturas',
      shortDesc: 'Encuentra las monturas perfectas guiado por estilistas expertos en geometría facial y colorimetría.',
      price: '$30.00',
      note: 'Sin costo al adquirir montura y cristales',
      duration: '30 minutos',
      includes: [
        'Análisis morfológico de la estructura del rostro (óvalo, cuadrado, corazón, etc.)',
        'Estudio de colorimetría para identificar tonos de piel y cabello ideales',
        'Selección personalizada de 5 a 8 monturas de autor',
        'Alineación y ajustes ergonómicos ergonómicos personalizados',
        'Recomendaciones de espesor y filtros de cristales ideales para tu fisonomía'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          <path d="M2 12h20"></path>
        </svg>
      )
    },
    {
      id: 'lentes-contacto',
      name: 'Adaptación de Lentes de Contacto Especializados',
      shortDesc: 'Ajuste personalizado y entrenamiento para lentes de contacto blandos, tóricos o multifocales.',
      price: '$60.00',
      note: 'Incluye kit de inicio y solución de limpieza',
      duration: '60 minutos',
      includes: [
        'Topografía corneal computarizada',
        'Evaluación de película lagrimal',
        'Pruebas de lentes de contacto de diagnóstico',
        'Clase práctica de colocación, retiro e higiene',
        'Consulta de control de seguimiento a los 7 días'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <ellipse cx="12" cy="12" rx="10" ry="6"></ellipse>
          <circle cx="12" cy="12" r="1"></circle>
        </svg>
      )
    },
    {
      id: 'pediatria',
      name: 'Optometría Infantil & Pediátrica',
      shortDesc: 'Exámenes visuales didácticos y recreativos diseñados especialmente para el cuidado ocular de niños.',
      price: '$45.00',
      note: 'Para niños de 4 a 12 años',
      duration: '40 minutos',
      includes: [
        'Examen de agudeza visual interactiva adaptada para niños',
        'Evaluación de estrabismo y motilidad ocular',
        'Despistaje de ambliopía (ojo vago)',
        'Test de daltonismo (visión de colores)',
        'Informe escolar clínico y recomendaciones para el aula'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"></path>
          <circle cx="12" cy="10" r="4"></circle>
          <path d="M8 2h8"></path>
        </svg>
      )
    }
  ];

  const handleBookService = (serviceName) => {
    setPreSelectedService(serviceName);
    setActivePage('booking');
    window.scrollTo(0, 0);
  };

  const toggleExpand = (id) => {
    if (expandedCard === id) {
      setExpandedCard(null);
    } else {
      setExpandedCard(id);
    }
  };

  return (
    <div style={styles.page} className="animate-fade">
      
      {/* Intro Split Section */}
      <section style={styles.introSection}>
        <div className="container services-intro-grid">
          <div className="hero-image-wrapper">
            <img src="/assets/service_exam.png" alt="Exámenes Clínicos marielbaOptometric" style={styles.introImage} />
            <div style={styles.badgeOverlay}>Excelencia Ocular</div>
          </div>
          <div style={styles.introText}>
            <span className="section-subtitle">Servicios Premium</span>
            <h1 style={styles.introTitle}>Cuidado Clínico y Estética de Vanguardia</h1>
            <p style={styles.introParagraph}>
              En <strong>marielbaOptometric</strong> nos enorgullece brindar una experiencia de salud visual inigualable. Combinamos la experiencia de ópticos y optometristas titulados con equipos computarizados alemanes de última generación para obtener diagnósticos milimétricos.
            </p>
            <p style={styles.introParagraph}>
              Entendemos que la salud ocular no está reñida con el estilo. Por ello, todas nuestras consultas se complementan con análisis estéticos para que lleves la montura idónea para tu tipo de rostro y tu graduación técnica.
            </p>
            <div style={styles.quickStats}>
              <div style={styles.statBox}>
                <span style={styles.statNum}>100%</span>
                <span style={styles.statLabel}>Precisión Refractiva</span>
              </div>
              <div style={styles.statBox}>
                <span style={styles.statNum}>+200</span>
                <span style={styles.statLabel}>Monturas de Autor</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services List Section */}
      <section style={styles.servicesSection}>
        <div className="container">
          <div className="text-center" style={styles.sectionHeader}>
            <span style={styles.servicesSubtitle}>Nuestras Especialidades</span>
            <h2 style={styles.servicesTitle}>Consultas Disponibles</h2>
            <p style={styles.servicesIntroText}>Selecciona un servicio para explorar lo que incluye, conocer tarifas y agendar tu cita.</p>
          </div>

          <div style={styles.servicesGrid}>
            {services.map((service) => {
              const isExpanded = expandedCard === service.id;
              return (
                <div key={service.id} style={{
                  ...styles.serviceCard,
                  ...(isExpanded ? styles.serviceCardExpanded : {})
                }}>
                  <div style={styles.cardHeader} onClick={() => toggleExpand(service.id)}>
                    <div style={styles.iconBox}>{service.icon}</div>
                    <div style={styles.cardHeaderTitle}>
                      <h3 style={styles.serviceNameText}>{service.name}</h3>
                      <div style={styles.metaRow}>
                        <span style={styles.durationTag}>⏱ {service.duration}</span>
                        <span style={styles.priceTag}>{service.price}</span>
                      </div>
                    </div>
                    <div style={styles.arrowIcon}>
                      {isExpanded ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="18 15 12 9 6 15"></polyline>
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      )}
                    </div>
                  </div>

                  <div style={{
                    ...styles.cardBody,
                    ...(isExpanded ? styles.cardBodyShow : {})
                  }}>
                    <p style={styles.longDesc}>{service.shortDesc}</p>
                    <div style={styles.includesBlock}>
                      <h4 style={styles.includesTitle}>¿Qué incluye esta consulta?</h4>
                      <ul className="services-includes-list" style={styles.includesList}>
                        {service.includes.map((inc, index) => (
                          <li key={index} style={styles.includesItem}>
                            <span style={styles.checkIcon}>✓</span>
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div style={styles.cardFooter}>
                      <div style={styles.noteBlock}>
                        <span style={styles.noteLabel}>Nota:</span>
                        <span style={styles.noteText}>{service.note}</span>
                      </div>
                      <button
                        onClick={() => handleBookService(service.name)}
                        className="btn btn-primary"
                        style={styles.bookBtn}
                      >
                        Agendar Turno
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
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
  introSection: {
    padding: '4.5rem 0',
    backgroundColor: '#FFFFFF',
    borderBottom: '1px solid var(--color-border)',
  },
  introImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  badgeOverlay: {
    position: 'absolute',
    bottom: '20px',
    left: '20px',
    backgroundColor: 'var(--color-text-main)',
    color: '#FFFFFF',
    padding: '0.5rem 1.2rem',
    fontSize: '0.8rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    borderRadius: 'var(--radius-sm)',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
  },
  introText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  introTitle: {
    fontSize: '2.5rem',
    lineHeight: '1.2',
  },
  introParagraph: {
    fontSize: '1.02rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.6',
  },
  quickStats: {
    display: 'flex',
    gap: '2.5rem',
    marginTop: '0.5rem',
  },
  statBox: {
    display: 'flex',
    flexDirection: 'column',
  },
  statNum: {
    fontSize: '2.2rem',
    fontWeight: '600',
    color: 'var(--color-primary-dark)',
    fontFamily: 'var(--font-title)',
    lineHeight: '1',
  },
  statLabel: {
    fontSize: '0.78rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    color: 'var(--color-text-muted)',
    marginTop: '4px',
    fontWeight: '600',
  },

  servicesSection: {
    padding: '5.5rem 0',
    backgroundColor: 'var(--color-bg-base)',
  },
  sectionHeader: {
    maxWidth: '620px',
    margin: '0 auto 3.5rem auto',
    textAlign: 'center',
  },
  servicesSubtitle: {
    fontSize: '0.82rem',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    color: 'var(--color-primary)',
    fontWeight: '600',
  },
  servicesTitle: {
    fontSize: '2.2rem',
    margin: '0.5rem 0 1rem 0',
  },
  servicesIntroText: {
    fontSize: '0.95rem',
    color: 'var(--color-text-muted)',
  },
  servicesGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    maxWidth: '850px',
    margin: '0 auto',
  },
  serviceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--color-border)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)',
    transition: 'var(--transition)',
  },
  serviceCardExpanded: {
    boxShadow: 'var(--shadow-md)',
    borderColor: 'rgba(216, 138, 150, 0.35)',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    padding: '1.8rem',
    cursor: 'pointer',
    userSelect: 'none',
    gap: '1.5rem',
  },
  iconBox: {
    color: 'var(--color-primary-dark)',
    backgroundColor: 'var(--color-primary-light)',
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  cardHeaderTitle: {
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.3rem',
  },
  serviceNameText: {
    fontSize: '1.35rem',
    fontWeight: '500',
    fontFamily: 'var(--font-title)',
  },
  metaRow: {
    display: 'flex',
    gap: '1.2rem',
  },
  durationTag: {
    fontSize: '0.8rem',
    color: 'var(--color-text-muted)',
    fontWeight: '500',
  },
  priceTag: {
    fontSize: '0.82rem',
    color: 'var(--color-primary-dark)',
    fontWeight: '700',
    backgroundColor: 'var(--color-primary-ultra-light)',
    padding: '1px 8px',
    borderRadius: '4px',
  },
  arrowIcon: {
    color: 'var(--color-text-muted)',
    display: 'flex',
    alignItems: 'center',
  },
  cardBody: {
    maxHeight: 0,
    overflow: 'hidden',
    padding: '0 1.8rem',
    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
    display: 'flex',
    flexDirection: 'column',
  },
  cardBodyShow: {
    maxHeight: '800px',
    padding: '0 1.8rem 1.8rem 1.8rem',
    borderTop: '1px dashed var(--color-border)',
    marginTop: '0.2rem',
    paddingTop: '1.5rem',
  },
  longDesc: {
    fontSize: '0.98rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.6',
    marginBottom: '1.5rem',
  },
  includesBlock: {
    backgroundColor: 'var(--color-bg-base)',
    padding: '1.5rem',
    borderRadius: 'var(--radius-sm)',
    marginBottom: '1.8rem',
  },
  includesTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: '0.8rem',
    fontFamily: 'var(--font-body)',
  },
  includesList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  includesItem: {
    display: 'flex',
    gap: '0.5rem',
    fontSize: '0.88rem',
    color: 'var(--color-text-muted)',
    alignItems: 'flex-start',
  },
  checkIcon: {
    color: 'var(--color-primary-dark)',
    fontWeight: '700',
    fontSize: '0.9rem',
    lineHeight: '1',
  },
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1.2rem',
    borderTop: '1px solid var(--color-border)',
    paddingTop: '1.2rem',
  },
  noteBlock: {
    display: 'flex',
    gap: '0.4rem',
    fontSize: '0.85rem',
  },
  noteLabel: {
    fontWeight: '600',
    color: 'var(--color-text-main)',
  },
  noteText: {
    color: 'var(--color-text-muted)',
    fontStyle: 'italic',
  },
  bookBtn: {
    padding: '0.65rem 1.8rem',
    fontSize: '0.88rem',
  },
};
