import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      q: '¿El examen de la vista tiene algún costo?',
      a: 'El Examen Visual Computarizado Integral tiene un costo regular de $50.00. Sin embargo, esta tarifa se abona en su totalidad (queda totalmente GRATIS) si adquieres tus cristales graduados en nuestra óptica.'
    },
    {
      q: '¿Cuánto tiempo tarda la entrega de mis lentes?',
      a: 'Para lentes monofocales básicos la entrega es de 3 a 5 días hábiles. Para lentes de alta especialidad, laboratorios digitales, antirreflejos avanzados o multifocales progresivos personalizados, el tiempo de manufactura y montaje es de 7 a 10 días hábiles.'
    },
    {
      q: '¿Ofrecen garantía sobre las monturas y cristales?',
      a: 'Sí, todas nuestras monturas de diseño cuentan con 1 año de garantía contra defectos de fábrica. En cristales recetados, brindamos una garantía de adaptación de 30 días; si tienes problemas de adaptación clínica con tu fórmula, realizamos el cambio sin costo.'
    },
    {
      q: '¿Cómo puedo enviar mi fórmula oftálmica si compro online?',
      a: 'Al finalizar tu compra en el catálogo online, puedes adjuntar tu prescripción en el cuadro de notas de entrega, o bien, nuestro equipo clínico te contactará inmediatamente por WhatsApp o llamada para recibir una foto de tu receta médica.'
    }
  ];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 8000);
    }
  };

  const toggleFaq = (index) => {
    if (activeFaq === index) {
      setActiveFaq(null);
    } else {
      setActiveFaq(index);
    }
  };

  return (
    <div style={styles.page} className="animate-fade">
      
      {/* Contact Header */}
      <section style={styles.contactHeader}>
        <div className="container">
          <span className="section-subtitle">Contacto</span>
          <h1 style={styles.contactTitle}>Estamos para asesorarte</h1>
          <p style={styles.contactDesc}>
            ¿Tienes alguna consulta clínica, o deseas ayuda para elegir tu montura boutique? Escríbenos o visítanos en nuestro espacio físico.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section style={styles.contactContent}>
        <div className="container contact-page-grid">
          
          {/* Left: Contact Info */}
          <div style={styles.infoCol}>
            <h2 style={styles.colTitle}>Boutique Las Mercedes</h2>
            <p style={styles.colIntro}>
              Visita nuestro espacio de salud y diseño visual. Contamos con estacionamiento vigilado y café de cortesía durante tu consulta.
            </p>

            <div style={styles.infoList}>
              <div style={styles.infoItem}>
                <div style={styles.iconBox}>📍</div>
                <div style={styles.infoDetails}>
                  <h4 style={styles.infoLabel}>Ubicación</h4>
                  <p style={styles.infoVal}>Av. Principal de Las Mercedes, Edif. Boutique 101. Caracas, Venezuela</p>
                </div>
              </div>

              <div style={styles.infoItem}>
                <div style={styles.iconBox}>📞</div>
                <div style={styles.infoDetails}>
                  <h4 style={styles.infoLabel}>Teléfonos</h4>
                  <p style={styles.infoVal}>+58 (212) 993-8472 · +58 (412) 321-4567</p>
                </div>
              </div>

              <div style={styles.infoItem}>
                <div style={styles.iconBox}>✉</div>
                <div style={styles.infoDetails}>
                  <h4 style={styles.infoLabel}>Correos Electrónicos</h4>
                  <p style={styles.infoVal}>marielbaperezacosta@gmail.com<br />consultas@marielbaoptometric.com</p>
                </div>
              </div>
            </div>

            {/* Simulated Elegant Location Map */}
            <div style={styles.simulatedMap}>
              <div style={styles.mapPin}>
                <div style={styles.pinCircle}></div>
                <div style={styles.pinLabel}>marielbaOptometric</div>
              </div>
              <div style={styles.mapRoad1}></div>
              <div style={styles.mapRoad2}></div>
              <span style={styles.mapGridLabel}>Calle París con Av. Principal</span>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="contact-form-col">
            {formSubmitted ? (
              <div style={styles.successFormBlock} className="animate-fade">
                <div style={styles.successCheck}>✓</div>
                <h3 style={styles.successFormTitle}>¡Mensaje Enviado con Éxito!</h3>
                <p style={styles.successFormDesc}>
                  Gracias por comunicarte con <strong>marielbaOptometric</strong>. Uno de nuestros optometristas o asesores de estilo te responderá en las próximas 2 horas hábiles.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} style={styles.contactForm}>
                <h3 style={styles.formTitle}>Envíanos un Mensaje</h3>
                
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Nombre y Apellido *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={styles.formInput}
                    placeholder="Ej. Roberto Castillo"
                  />
                </div>

                <div className="contact-form-group-row">
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Correo Electrónico *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={styles.formInput}
                      placeholder="roberto@ejemplo.com"
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Teléfono (Opcional)</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={styles.formInput}
                      placeholder="+58 414 1234567"
                    />
                  </div>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Tu Mensaje / Consulta *</label>
                  <textarea
                    rows="5"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={styles.formTextarea}
                    placeholder="Escribe tu duda clínica, pregunta sobre monturas o sugerencia..."
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={styles.sendBtn}>
                  Enviar Mensaje
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section style={styles.faqSection}>
        <div className="container" style={styles.faqContainer}>
          <div className="text-center" style={styles.faqHeader}>
            <span className="section-subtitle">Preguntas Comunes</span>
            <h2 style={styles.faqTitle}>Resuelves tus dudas</h2>
          </div>

          <div style={styles.accordionList}>
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={index} style={styles.faqItem}>
                  <button onClick={() => toggleFaq(index)} style={styles.faqTrigger}>
                    <span style={styles.faqQuestion}>{faq.q}</span>
                    <span style={{
                      ...styles.faqArrow,
                      ...(isOpen ? styles.faqArrowOpen : {})
                    }}>{isOpen ? '−' : '+'}</span>
                  </button>
                  <div style={{
                    ...styles.faqContent,
                    ...(isOpen ? styles.faqContentOpen : {})
                  }}>
                    <p style={styles.faqAnswerText}>{faq.a}</p>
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
  contactHeader: {
    padding: '4rem 0 2.5rem 0',
    backgroundColor: '#FCF8F8',
    borderBottom: '1px solid var(--color-border)',
  },
  contactTitle: {
    fontSize: '2.5rem',
    marginBottom: '0.8rem',
  },
  contactDesc: {
    fontSize: '1rem',
    color: 'var(--color-text-muted)',
    maxWidth: '650px',
  },
  contactContent: {
    padding: '4.5rem 0',
    backgroundColor: 'var(--color-bg-base)',
  },
  infoCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  colTitle: {
    fontSize: '2rem',
    fontFamily: 'var(--font-title)',
  },
  colIntro: {
    fontSize: '0.98rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.6',
  },
  infoList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    margin: '1rem 0',
  },
  infoItem: {
    display: 'flex',
    gap: '1.2rem',
    alignItems: 'flex-start',
  },
  iconBox: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: 'var(--color-primary-light)',
    color: 'var(--color-primary-dark)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.1rem',
    flexShrink: 0,
    boxShadow: 'var(--shadow-sm)',
  },
  infoDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.2rem',
  },
  infoLabel: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: 'var(--color-text-main)',
    fontFamily: 'var(--font-body)',
  },
  infoVal: {
    fontSize: '0.88rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.5',
  },
  simulatedMap: {
    height: '200px',
    backgroundColor: '#FAF1F2',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-md)',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.02)',
  },
  mapPin: {
    position: 'absolute',
    top: '40%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 3,
  },
  pinCircle: {
    width: '14px',
    height: '14px',
    borderRadius: '50%',
    backgroundColor: 'var(--color-primary-dark)',
    border: '2px solid #FFFFFF',
    boxShadow: '0 0 10px rgba(216, 138, 150, 0.7)',
    animation: 'pulse 1.8s infinite',
  },
  pinLabel: {
    fontSize: '0.72rem',
    fontWeight: '700',
    backgroundColor: 'var(--color-text-main)',
    color: '#FFFFFF',
    padding: '3px 8px',
    borderRadius: '4px',
    marginTop: '6px',
    boxShadow: '0 3px 8px rgba(0,0,0,0.15)',
  },
  mapRoad1: {
    position: 'absolute',
    top: '55%',
    left: 0,
    right: 0,
    height: '24px',
    backgroundColor: '#FFFFFF',
    transform: 'rotate(-4deg)',
    zIndex: 1,
    borderTop: '1px solid rgba(239, 228, 229, 0.7)',
    borderBottom: '1px solid rgba(239, 228, 229, 0.7)',
  },
  mapRoad2: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '42%',
    width: '24px',
    backgroundColor: '#FFFFFF',
    transform: 'rotate(10deg)',
    zIndex: 1,
    borderLeft: '1px solid rgba(239, 228, 229, 0.7)',
    borderRight: '1px solid rgba(239, 228, 229, 0.7)',
  },
  mapGridLabel: {
    position: 'absolute',
    bottom: '10px',
    right: '15px',
    fontSize: '0.68rem',
    color: 'var(--color-text-muted)',
    fontStyle: 'italic',
    zIndex: 2,
  },
  contactForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  formTitle: {
    fontSize: '1.5rem',
    fontFamily: 'var(--font-title)',
    marginBottom: '0.5rem',
  },
  formInput: {
    padding: '0.65rem 0.8rem',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.9rem',
    outline: 'none',
    fontFamily: 'var(--font-body)',
  },
  formTextarea: {
    padding: '0.65rem 0.8rem',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.9rem',
    outline: 'none',
    fontFamily: 'var(--font-body)',
    resize: 'vertical',
  },
  sendBtn: {
    padding: '0.75rem 0',
    marginTop: '0.5rem',
    fontSize: '0.9rem',
  },
  successFormBlock: {
    textAlign: 'center',
    padding: '3rem 1rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
  },
  successCheck: {
    width: '45px',
    height: '45px',
    borderRadius: '50%',
    backgroundColor: 'var(--color-success)',
    color: '#FFFFFF',
    fontSize: '1.2rem',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 10px rgba(125, 166, 147, 0.3)',
  },
  successFormTitle: {
    fontSize: '1.4rem',
    fontFamily: 'var(--font-title)',
  },
  successFormDesc: {
    fontSize: '0.9rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.6',
  },

  faqSection: {
    padding: '5.5rem 0',
    backgroundColor: '#FFFFFF',
    borderTop: '1px solid var(--color-border)',
  },
  faqContainer: {
    maxWidth: '800px',
  },
  faqHeader: {
    marginBottom: '3rem',
  },
  faqTitle: {
    fontSize: '2.2rem',
    margin: '0.5rem 0 0 0',
  },
  accordionList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  faqItem: {
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-md)',
    overflow: 'hidden',
    backgroundColor: 'var(--color-bg-base)',
    transition: 'var(--transition)',
  },
  faqTrigger: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.25rem 1.8rem',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textAlign: 'left',
    fontFamily: 'var(--font-body)',
  },
  faqQuestion: {
    fontSize: '1.05rem',
    fontWeight: '600',
    color: 'var(--color-text-main)',
  },
  faqArrow: {
    fontSize: '1.2rem',
    color: 'var(--color-primary-dark)',
    fontWeight: '600',
    transition: 'transform 0.3s ease',
  },
  faqArrowOpen: {
    color: 'var(--color-text-main)',
  },
  faqContent: {
    maxHeight: 0,
    overflow: 'hidden',
    padding: '0 1.8rem',
    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
    backgroundColor: '#FFFFFF',
  },
  faqContentOpen: {
    maxHeight: '150px',
    padding: '1rem 1.8rem 1.5rem 1.8rem',
    borderTop: '1px dashed var(--color-border)',
  },
  faqAnswerText: {
    fontSize: '0.9rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.6',
  },
};

// Pulse animation for the custom map pin in CSS-in-JS style
if (typeof window !== 'undefined') {
  const mapStyle = document.createElement('style');
  mapStyle.textContent = `
    @keyframes pulse {
      0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(216, 138, 150, 0.7); }
      70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(216, 138, 150, 0); }
      100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(216, 138, 150, 0); }
    }
  `;
  document.head.appendChild(mapStyle);
}
