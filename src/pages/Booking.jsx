import React, { useState, useEffect } from 'react';

export default function Booking({ preSelectedService, setPreSelectedService }) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [patientData, setPatientData] = useState({ name: '', phone: '', email: '', note: '' });
  const [ticketCode, setTicketCode] = useState('');

  // Pre-selection listener (when user redirects from Services page)
  useEffect(() => {
    if (preSelectedService) {
      setSelectedService(preSelectedService);
      setPreSelectedService(''); // clear global trigger
      setStep(2); // Skip directly to date picker!
    }
  }, [preSelectedService]);

  const services = [
    { name: 'Examen Visual Computarizado Integral', price: '$50.00', duration: '45 min' },
    { name: 'Asesoría de Visagismo & Estilo de Monturas', price: '$30.00', duration: '30 min' },
    { name: 'Adaptación de Lentes de Contacto Especializados', price: '$60.00', duration: '60 min' },
    { name: 'Optometría Infantil & Pediátrica', price: '$45.00', duration: '40 min' },
  ];

  // Calendar dates generation (Current month, starting from today)
  const [calendarDays, setCalendarDays] = useState([]);
  const [currentMonthName, setCurrentMonthName] = useState('');

  useEffect(() => {
    const today = new Date();
    const daysArray = [];
    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    
    setCurrentMonthName(months[today.getMonth()]);

    // Generate next 28 days for booking flexibility
    for (let i = 1; i <= 28; i++) {
      const nextDay = new Date(today);
      nextDay.setDate(today.getDate() + i);
      daysArray.push(nextDay);
    }
    setCalendarDays(daysArray);
  }, []);

  // Realistic hourly slots
  const timeSlots = [
    { time: '08:30 AM', available: true },
    { time: '09:30 AM', available: false }, // busy
    { time: '10:30 AM', available: true },
    { time: '11:30 AM', available: true },
    { time: '02:00 PM', available: false }, // busy
    { time: '03:00 PM', available: true },
    { time: '04:00 PM', available: true },
    { time: '05:00 PM', available: true }
  ];

  const handleSelectService = (serviceName) => {
    setSelectedService(serviceName);
    setStep(2);
  };

  const handleSelectDay = (day) => {
    if (day.getDay() === 0) return; // Sunday closed
    setSelectedDate(day);
    setSelectedTime(''); // Reset selected time when date changes
  };

  const handleGoToDetails = () => {
    if (selectedDate && selectedTime) {
      setStep(3);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (patientData.name && patientData.phone && patientData.email) {
      // Generate custom booking ticket code
      const code = 'MO-2026-' + Math.floor(1000 + Math.random() * 9000);
      setTicketCode(code);
      setStep(4);
    }
  };

  const resetBooking = () => {
    setStep(1);
    setSelectedService('');
    setSelectedDate(null);
    setSelectedTime('');
    setPatientData({ name: '', phone: '', email: '', note: '' });
  };

  const formatDate = (date) => {
    if (!date) return '';
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    return `${days[date.getDay()]} ${date.getDate()} de ${currentMonthName}`;
  };

  return (
    <div style={styles.page} className="animate-fade">
      
      {/* Booking Header */}
      <section style={styles.bookingHeader}>
        <div className="container">
          <span className="section-subtitle">Salud Ocular</span>
          <h1 style={styles.bookingTitle}>Sistema de Citas Digital</h1>
          <p style={styles.bookingDesc}>
            Agenda tu cita en menos de 2 minutos. Selecciona el servicio clínico o estético, escoge tu fecha y obtén tu boleto de cita virtual de forma instantánea.
          </p>

          {/* Stepper Indicator */}
          <div className="booking-stepper">
            {[
              { num: 1, label: 'Servicio' },
              { num: 2, label: 'Fecha y Hora' },
              { num: 3, label: 'Tus Datos' },
              { num: 4, label: 'Tu Boleto' }
            ].map((s) => (
              <div key={s.num} style={styles.stepIndicatorWrapper}>
                <div style={{
                  ...styles.stepNumber,
                  ...(step === s.num ? styles.stepNumberActive : {}),
                  ...(step > s.num ? styles.stepNumberCompleted : {})
                }}>
                  {step > s.num ? '✓' : s.num}
                </div>
                <span style={{
                  ...styles.stepLabel,
                  ...(step === s.num ? styles.stepLabelActive : {})
                }}>{s.label}</span>
                {s.num < 4 && <div className="booking-step-connector"></div>}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Wizard Content */}
      <section style={styles.bookingContent}>
        <div className="container" style={styles.wizardContainer}>
          
          {/* STEP 1: SERVICE CHOICE */}
          {step === 1 && (
            <div className="booking-step-panel animate-fade">
              <h2 style={styles.stepTitle}>Selecciona el Servicio</h2>
              <p style={styles.stepSubtitle}>Ofrecemos consultas clínicas de alta gama y asesoría estética personalizada.</p>
              
              <div style={styles.servicesGrid}>
                {services.map((srv) => (
                  <div key={srv.name} style={styles.serviceItemCard} onClick={() => handleSelectService(srv.name)}>
                    <div style={styles.serviceInfo}>
                      <h3 style={styles.serviceName}>{srv.name}</h3>
                      <div style={styles.serviceMeta}>
                        <span style={styles.metaLabel}>⏱ Duración: {srv.duration}</span>
                        <span style={styles.metaLabel}>·</span>
                        <span style={styles.metaLabel}>Tarifa: {srv.price}</span>
                      </div>
                    </div>
                    <div style={styles.selectArrow}>→</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: DATE & TIME SELECTOR */}
          {step === 2 && (
            <div className="booking-step-panel animate-fade">
              <div style={styles.panelHeaderRow}>
                <button onClick={() => setStep(1)} style={styles.backBtn}>← Volver</button>
                <h2 style={styles.stepTitle}>Selecciona Fecha y Hora</h2>
              </div>
              <p style={styles.selectedServiceBanner}>
                Servicio seleccionado: <strong>{selectedService}</strong>
              </p>

              <div className="booking-date-time-grid">
                
                {/* Visual Calendar */}
                <div style={styles.calendarBlock}>
                  <h4 style={styles.calendarMonthTitle}>{currentMonthName} 2026</h4>
                  <div style={styles.calendarWeekdays}>
                    {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(d => (
                      <span key={d} style={styles.weekdayLabel}>{d}</span>
                    ))}
                  </div>
                  <div style={styles.calendarGrid}>
                    {calendarDays.map((day, idx) => {
                      const isSunday = day.getDay() === 0;
                      const isSelected = selectedDate && selectedDate.toDateString() === day.toDateString();
                      return (
                        <button
                          key={idx}
                          disabled={isSunday}
                          onClick={() => handleSelectDay(day)}
                          style={{
                            ...styles.calendarDayBtn,
                            ...(isSunday ? styles.calendarDaySunday : {}),
                            ...(isSelected ? styles.calendarDaySelected : {})
                          }}
                        >
                          <span style={styles.dayNum}>{day.getDate()}</span>
                          {isSunday && <span style={styles.sundayClosed}>Cerrado</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Hour Slots */}
                <div style={styles.hoursBlock}>
                  <h4 style={styles.hoursTitle}>
                    {selectedDate ? `Horarios para el ${formatDate(selectedDate)}` : 'Selecciona un día en el calendario'}
                  </h4>
                  
                  {selectedDate ? (
                    <div style={styles.hoursGrid}>
                      {timeSlots.map((slot, index) => (
                        <button
                          key={index}
                          disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                          style={{
                            ...styles.hourBtn,
                            ...(!slot.available ? styles.hourBtnBusy : {}),
                            ...(selectedTime === slot.time ? styles.hourBtnSelected : {})
                          }}
                        >
                          {slot.time}
                          {!slot.available && <span style={styles.busyLabel}>Reservado</span>}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div style={styles.hoursPlaceholder}>
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ color: 'var(--color-primary)' }}>
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                      <p>Por favor, haz clic sobre una fecha disponible a la izquierda para ver los horarios.</p>
                    </div>
                  )}
                </div>

              </div>

              <div style={styles.wizardFooter}>
                <button
                  onClick={handleGoToDetails}
                  disabled={!selectedDate || !selectedTime}
                  className="btn btn-primary"
                  style={styles.nextBtn}
                >
                  Continuar a Datos
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PATIENT REGISTRATION FORM */}
          {step === 3 && (
            <div className="booking-step-panel animate-fade">
              <div style={styles.panelHeaderRow}>
                <button onClick={() => setStep(2)} style={styles.backBtn}>← Volver</button>
                <h2 style={styles.stepTitle}>Información del Paciente</h2>
              </div>
              <p style={styles.selectedServiceBanner}>
                Cita el <strong>{formatDate(selectedDate)}</strong> a las <strong>{selectedTime}</strong>
              </p>

              <form onSubmit={handleFormSubmit} style={styles.patientForm}>
                <div className="booking-form-row-two">
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Nombre y Apellido del Paciente *</label>
                    <input
                      type="text"
                      required
                      value={patientData.name}
                      onChange={(e) => setPatientData({ ...patientData, name: e.target.value })}
                      style={styles.inputField}
                      placeholder="Ej. María Valentina Gómez"
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Número Telefónico de Contacto *</label>
                    <input
                      type="tel"
                      required
                      value={patientData.phone}
                      onChange={(e) => setPatientData({ ...patientData, phone: e.target.value })}
                      style={styles.inputField}
                      placeholder="Ej. +58 424 9876543"
                    />
                  </div>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Correo Electrónico *</label>
                  <input
                    type="email"
                    required
                    value={patientData.email}
                    onChange={(e) => setPatientData({ ...patientData, email: e.target.value })}
                    style={styles.inputField}
                    placeholder="Ej. maria.gomez@gmail.com"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>¿Cuáles son tus síntomas o motivos de consulta? (Opcional)</label>
                  <textarea
                    rows="3"
                    value={patientData.note}
                    onChange={(e) => setPatientData({ ...patientData, note: e.target.value })}
                    style={styles.textareaField}
                    placeholder="Ej. Siento fatiga visual al trabajar en la computadora, o busco renovación de fórmula oftálmica..."
                  />
                </div>

                <div style={styles.formConsentBlock}>
                  <input type="checkbox" id="consent" required defaultChecked style={styles.checkbox} />
                  <label htmlFor="consent" style={styles.consentLabel}>
                    Acepto asistir puntualmente a mi examen de vista y autorizo a marielbaOptometric a almacenar mis datos de reserva clínicos.
                  </label>
                </div>

                <div style={styles.wizardFooter}>
                  <button type="submit" className="btn btn-primary" style={styles.nextBtn}>
                    Agendar & Generar Boleto
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* STEP 4: DIGITAL TICKET CONFIRMATION */}
          {step === 4 && (
            <div className="booking-step-panel animate-fade">
              <div style={styles.successBlock}>
                <div style={styles.successBadge}>✓</div>
                <h2 style={styles.successTitle}>¡Cita Confirmada Exitosamente!</h2>
                <p style={styles.successSubtitle}>Hemos enviado los detalles y el boleto a tu correo electrónico ({patientData.email}).</p>
              </div>

              {/* Digital Ticket Graphic */}
              <div className="booking-ticket-card">
                <div className="booking-ticket-left">
                  <div style={styles.ticketBrand}>m<span>arielba</span><span style={styles.ticketSubBrand}>Optometric</span></div>
                  
                  <div style={styles.ticketDetailsGrid}>
                    <div style={styles.ticketDetailBox}>
                      <span style={styles.tLabel}>Servicio</span>
                      <span style={styles.tValue}>{selectedService}</span>
                    </div>
                    <div style={styles.ticketDetailBox}>
                      <span style={styles.tLabel}>Especialista</span>
                      <span style={styles.tValue}>Dra. Marielba de los Ángeles Pérez Acosta</span>
                    </div>
                    <div style={styles.ticketDetailBox}>
                      <span style={styles.tLabel}>Fecha de la Cita</span>
                      <span style={styles.tValue}>{formatDate(selectedDate)}</span>
                    </div>
                    <div style={styles.ticketDetailBox}>
                      <span style={styles.tLabel}>Hora de Ingreso</span>
                      <span style={styles.tValue}>{selectedTime}</span>
                    </div>
                    <div style={styles.ticketDetailBox}>
                      <span style={styles.tLabel}>Paciente</span>
                      <span style={styles.tValue}>{patientData.name}</span>
                    </div>
                    <div style={styles.ticketDetailBox}>
                      <span style={styles.tLabel}>Sede</span>
                      <span style={styles.tValue}>Sede Las Mercedes, boutique 101</span>
                    </div>
                  </div>

                  <div style={styles.ticketDivider}></div>
                  
                  <div style={styles.ticketClinicalNotice}>
                    <strong>Indicaciones Importantes:</strong><br />
                    1. Por favor presentarse 10 minutos antes de la hora indicada.<br />
                    2. Si utiliza lentes recetados o de contacto actualmente, le rogamos traerlos para evaluación.<br />
                    3. La duración aproximada del examen es de 45 minutos.
                  </div>
                </div>

                <div style={styles.ticketRight}>
                  <div style={styles.ticketCodeTitle}>CÓDIGO DE RESERVA</div>
                  <div style={styles.ticketCodeNum}>{ticketCode}</div>
                  <div style={styles.ticketQrPlaceholder}>
                    <div style={styles.qrGrid}>
                      {[...Array(49)].map((_, i) => (
                        <div key={i} style={{
                          backgroundColor: Math.random() > 0.4 ? 'var(--color-text-main)' : 'transparent',
                          width: '100%',
                          height: '100%'
                        }} />
                      ))}
                    </div>
                  </div>
                  <div style={styles.ticketSecurityText}>marielbaOptometric CLINICAL VERIFIED</div>
                </div>
              </div>

              <div className="booking-ticket-actions">
                <button onClick={() => window.print()} className="btn btn-secondary" style={styles.actionBtn}>
                  🖨 Imprimir Ticket
                </button>
                <button onClick={resetBooking} className="btn btn-primary" style={styles.actionBtn}>
                  Agendar Nueva Consulta
                </button>
              </div>
            </div>
          )}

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
  bookingHeader: {
    padding: '4rem 0 2.5rem 0',
    backgroundColor: '#FCF8F8',
    borderBottom: '1px solid var(--color-border)',
  },
  bookingTitle: {
    fontSize: '2.5rem',
    marginBottom: '0.8rem',
  },
  bookingDesc: {
    fontSize: '1rem',
    color: 'var(--color-text-muted)',
    maxWidth: '650px',
    marginBottom: '2.5rem',
  },
  stepper: {
    display: 'flex',
    justifyContent: 'space-between',
    maxWidth: '750px',
    margin: '0 auto',
    position: 'relative',
  },
  stepIndicatorWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    flex: 1,
    position: 'relative',
  },
  stepNumber: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#FFFFFF',
    border: '2px solid var(--color-border)',
    color: 'var(--color-text-muted)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.88rem',
    fontWeight: '700',
    zIndex: 2,
    transition: 'var(--transition)',
  },
  stepNumberActive: {
    borderColor: 'var(--color-primary)',
    backgroundColor: 'var(--color-primary)',
    color: '#FFFFFF',
  },
  stepNumberCompleted: {
    borderColor: 'var(--color-success)',
    backgroundColor: 'var(--color-success)',
    color: '#FFFFFF',
  },
  stepLabel: {
    fontSize: '0.85rem',
    fontWeight: '500',
    color: 'var(--color-text-muted)',
    whiteSpace: 'nowrap',
  },
  stepLabelActive: {
    fontWeight: '700',
    color: 'var(--color-text-main)',
  },
  stepConnector: {
    position: 'absolute',
    left: '110px',
    right: '20px',
    height: '2px',
    backgroundColor: 'var(--color-border)',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 1,
  },
  bookingContent: {
    padding: '4rem 0',
    backgroundColor: 'var(--color-bg-base)',
  },
  wizardContainer: {
    maxWidth: '850px',
    margin: '0 auto',
  },
  stepPanel: {
    backgroundColor: '#FFFFFF',
    padding: '2.5rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--color-border)',
    boxShadow: 'var(--shadow-sm)',
  },
  stepTitle: {
    fontSize: '1.8rem',
    fontFamily: 'var(--font-title)',
    marginBottom: '0.4rem',
  },
  stepSubtitle: {
    fontSize: '0.9rem',
    color: 'var(--color-text-muted)',
    marginBottom: '2rem',
  },
  servicesGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  serviceItemCard: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.5rem',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-md)',
    cursor: 'pointer',
    transition: 'var(--transition)',
    backgroundColor: 'var(--color-primary-ultra-light)',
  },
  serviceInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.3rem',
  },
  serviceName: {
    fontSize: '1.15rem',
    fontFamily: 'var(--font-title)',
  },
  serviceMeta: {
    display: 'flex',
    gap: '0.8rem',
    fontSize: '0.8rem',
    color: 'var(--color-text-muted)',
  },
  selectArrow: {
    fontSize: '1.3rem',
    color: 'var(--color-primary-dark)',
    fontWeight: '700',
  },
  panelHeaderRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    marginBottom: '1rem',
  },
  backBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--color-primary-dark)',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'var(--font-body)',
  },
  selectedServiceBanner: {
    fontSize: '0.88rem',
    backgroundColor: 'var(--color-primary-ultra-light)',
    padding: '0.75rem 1.2rem',
    borderRadius: '6px',
    marginBottom: '1.8rem',
    color: 'var(--color-text-muted)',
    borderLeft: '3px solid var(--color-primary)',
  },
  dateTimeGrid: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 0.9fr',
    gap: '2.5rem',
    alignItems: 'start',
  },
  calendarBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  calendarMonthTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    fontFamily: 'var(--font-body)',
    color: 'var(--color-text-main)',
    textTransform: 'capitalize',
  },
  calendarWeekdays: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    textAlign: 'center',
    fontSize: '0.78rem',
    fontWeight: '600',
    color: 'var(--color-text-muted)',
  },
  calendarGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: '0.4rem',
  },
  calendarDayBtn: {
    aspectRatio: '1',
    backgroundColor: '#FFFFFF',
    border: '1px solid var(--color-border)',
    borderRadius: '4px',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-body)',
    transition: 'var(--transition)',
  },
  calendarDaySunday: {
    backgroundColor: 'var(--color-bg-base)',
    cursor: 'not-allowed',
    opacity: '0.5',
  },
  calendarDaySelected: {
    backgroundColor: 'var(--color-primary-dark)',
    borderColor: 'var(--color-primary-dark)',
    color: '#FFFFFF !important',
  },
  dayNum: {
    fontSize: '0.9rem',
    fontWeight: '600',
  },
  sundayClosed: {
    fontSize: '0.55rem',
    fontWeight: '500',
    color: '#D88A8A',
  },
  hoursBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  hoursTitle: {
    fontSize: '1.05rem',
    fontWeight: '600',
    fontFamily: 'var(--font-body)',
  },
  hoursGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '0.65rem',
  },
  hourBtn: {
    padding: '0.75rem 0.5rem',
    borderRadius: '6px',
    border: '1px solid var(--color-border)',
    backgroundColor: '#FFFFFF',
    cursor: 'pointer',
    fontSize: '0.82rem',
    fontWeight: '600',
    fontFamily: 'var(--font-body)',
    transition: 'var(--transition)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.2rem',
  },
  hourBtnBusy: {
    backgroundColor: 'var(--color-bg-base)',
    cursor: 'not-allowed',
    color: 'var(--color-text-muted)',
    opacity: '0.6',
  },
  busyLabel: {
    fontSize: '0.6rem',
    color: '#D88A8A',
    fontWeight: '500',
  },
  hourBtnSelected: {
    backgroundColor: 'var(--color-primary)',
    borderColor: 'var(--color-primary)',
    color: '#FFFFFF',
  },
  hoursPlaceholder: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
    padding: '3rem 1.5rem',
    border: '1px dashed var(--color-border)',
    borderRadius: '8px',
    textAlign: 'center',
    color: 'var(--color-text-muted)',
    fontSize: '0.85rem',
  },
  wizardFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    borderTop: '1px solid var(--color-border)',
    paddingTop: '1.5rem',
    marginTop: '2rem',
  },
  nextBtn: {
    padding: '0.75rem 2.2rem',
  },
  patientForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  formRowTwo: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1.2rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  formLabel: {
    fontSize: '0.82rem',
    fontWeight: '600',
    color: 'var(--color-text-main)',
  },
  inputField: {
    padding: '0.65rem 0.8rem',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.9rem',
    outline: 'none',
    fontFamily: 'var(--font-body)',
  },
  textareaField: {
    padding: '0.65rem 0.8rem',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.9rem',
    outline: 'none',
    fontFamily: 'var(--font-body)',
    resize: 'vertical',
  },
  formConsentBlock: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.6rem',
    marginTop: '0.5rem',
  },
  checkbox: {
    marginTop: '3px',
  },
  consentLabel: {
    fontSize: '0.78rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.4',
    cursor: 'pointer',
  },
  successBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    marginBottom: '2rem',
  },
  successBadge: {
    width: '45px',
    height: '45px',
    borderRadius: '50%',
    backgroundColor: 'var(--color-success)',
    color: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.3rem',
    fontWeight: '700',
    marginBottom: '0.8rem',
    boxShadow: '0 4px 10px rgba(125, 166, 147, 0.3)',
  },
  successTitle: {
    fontSize: '1.5rem',
    fontFamily: 'var(--font-title)',
  },
  successSubtitle: {
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)',
  },
  ticketCard: {
    display: 'flex',
    backgroundColor: 'var(--color-primary-ultra-light)',
    border: '1px solid rgba(216, 138, 150, 0.25)',
    borderRadius: 'var(--radius-md)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-md)',
    backgroundImage: 'radial-gradient(circle at 100% 150px, transparent 12px, var(--color-primary-ultra-light) 12px), radial-gradient(circle at 0% 150px, transparent 12px, var(--color-primary-ultra-light) 12px)',
  },
  ticketLeft: {
    flexGrow: 1,
    padding: '2rem',
    borderRight: '1px dashed rgba(216, 138, 150, 0.4)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  ticketBrand: {
    fontFamily: 'var(--font-title)',
    fontSize: '1.3rem',
    fontWeight: '600',
    color: 'var(--color-text-main)',
  },
  ticketSubBrand: {
    fontFamily: 'var(--font-body)',
    fontSize: '0.65rem',
    textTransform: 'uppercase',
    color: 'var(--color-primary-dark)',
    display: 'block',
    letterSpacing: '1px',
    marginTop: '-4px',
  },
  ticketDetailsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1.2rem',
  },
  ticketDetailBox: {
    display: 'flex',
    flexDirection: 'column',
  },
  tLabel: {
    fontSize: '0.72rem',
    textTransform: 'uppercase',
    color: 'var(--color-primary-dark)',
    fontWeight: '600',
    letterSpacing: '0.5px',
  },
  tValue: {
    fontSize: '0.92rem',
    fontWeight: '600',
    color: 'var(--color-text-main)',
  },
  ticketDivider: {
    height: '1px',
    borderBottom: '1px solid rgba(216, 138, 150, 0.2)',
  },
  ticketClinicalNotice: {
    fontSize: '0.78rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.4',
  },
  ticketRight: {
    width: '240px',
    backgroundColor: '#FFFFFF',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    gap: '0.8rem',
    flexShrink: 0,
  },
  ticketCodeTitle: {
    fontSize: '0.68rem',
    fontWeight: '700',
    letterSpacing: '1px',
    color: 'var(--color-text-muted)',
  },
  ticketCodeNum: {
    fontSize: '1.25rem',
    fontFamily: 'monospace',
    fontWeight: '700',
    color: 'var(--color-primary-dark)',
    letterSpacing: '1px',
  },
  ticketQrPlaceholder: {
    width: '110px',
    height: '110px',
    border: '1px solid var(--color-border)',
    padding: '8px',
    backgroundColor: '#FFFFFF',
  },
  qrGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gridTemplateRows: 'repeat(7, 1fr)',
    width: '100%',
    height: '100%',
    gap: '2px',
  },
  ticketSecurityText: {
    fontSize: '0.55rem',
    fontWeight: '700',
    color: 'var(--color-success)',
    letterSpacing: '0.5px',
  },
  ticketActions: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1.2rem',
    marginTop: '2rem',
  },
  actionBtn: {
    padding: '0.75rem 2rem',
  },
};

// CSS support for card hover selector
if (typeof window !== 'undefined') {
  const cardStyle = document.createElement('style');
  cardStyle.textContent = `
    div[style*="cursor: pointer"]:hover {
      border-color: var(--color-primary-dark) !important;
      transform: translateY(-2px);
      box-shadow: var(--shadow-sm);
    }
  `;
  document.head.appendChild(cardStyle);
}
