import React, { useState } from 'react';

export default function Store({ cart, addToCart, removeFromCart, updateCartQuantity, isCartOpen, setIsCartOpen }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedShape, setSelectedShape] = useState('Todos');
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [checkoutData, setCheckoutData] = useState({ name: '', phone: '', address: '', note: '' });
  const [orderReference, setOrderReference] = useState('');

  // Curated Products DB
  const products = [
    {
      id: 'p1',
      name: 'Dusty Rose Cat-Eye',
      price: 210.00,
      category: 'Recetados',
      shape: 'Cat-Eye',
      image: '/assets/frame_cateye.png',
      desc: 'Montura de acetato italiano premium con tonalidades rosas empolvadas y terminales metálicos en oro rosa.',
      colors: ['#D88A96', '#2E2829', '#EFE4E5'],
      availableColors: ['Rosa Polvo', 'Charcoal', 'Crema Soft']
    },
    {
      id: 'p2',
      name: 'Rose Gold Silhouette',
      price: 180.00,
      category: 'Recetados',
      shape: 'Redondos',
      image: '/assets/frame_round.png',
      desc: 'Silueta minimalista redonda en titanio ultraligero con baño electrolítico de oro rosa de 18k.',
      colors: ['#E3A857', '#C0C0C0', '#D88A96'],
      availableColors: ['Oro Rosa', 'Plata', 'Rosa Pálido']
    },
    {
      id: 'p3',
      name: 'Crystal Blush Square',
      price: 195.00,
      category: 'Recetados',
      shape: 'Cuadrados',
      image: '/assets/frame_square.png',
      desc: 'Diseño geométrico contemporáneo en acetato de cristal transparente con un sutil matiz blush rosa.',
      colors: ['#F7E5E7', '#FCF8F8', '#2E2829'],
      availableColors: ['Blush Cristal', 'Transparente', 'Negro Mate']
    },
    {
      id: 'p4',
      name: 'Sunset Mirage Sunglasses',
      price: 225.00,
      category: 'Sol',
      shape: 'Redondos',
      image: '/assets/frame_sunglasses.png',
      desc: 'Lentes solares polarizadas de alta costura con degradación rosa-oro y montura de aleación fina.',
      colors: ['#D88A96', '#E3A857', '#2E2829'],
      availableColors: ['Rosa Degradado', 'Oro', 'Gris Carbón']
    },
    {
      id: 'p5',
      name: 'Amélie Classic Round',
      price: 165.00,
      category: 'Recetados',
      shape: 'Redondos',
      image: '/assets/frame_round.png',
      desc: 'Estilo bohemio intelectual, montura redonda en carey de tono miel con detalles en metal rosa satinado.',
      colors: ['#8B5A2B', '#D88A96', '#000000'],
      availableColors: ['Carey Miel', 'Rosa Satinado', 'Negro Clásico']
    },
    {
      id: 'p6',
      name: 'Plum Statement Square',
      price: 205.00,
      category: 'Sol',
      shape: 'Cuadrados',
      image: '/assets/frame_square.png',
      desc: 'Lentes de sol audaces cuadradas de montura gruesa en color ciruela oscuro, ideales para un look vanguardista.',
      colors: ['#4A1525', '#2E2829', '#D88A96'],
      availableColors: ['Ciruela Oscuro', 'Negro Brillo', 'Rosa Antiguo']
    }
  ];

  // Active color tracking per product
  const [productColors, setProductColors] = useState({
    p1: 'Rosa Polvo',
    p2: 'Oro Rosa',
    p3: 'Blush Cristal',
    p4: 'Rosa Degradado',
    p5: 'Carey Miel',
    p6: 'Ciruela Oscuro'
  });

  const handleColorChange = (productId, colorName) => {
    setProductColors(prev => ({
      ...prev,
      [productId]: colorName
    }));
  };

  // Filter Logic
  const filteredProducts = products.filter((prod) => {
    const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prod.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || prod.category === selectedCategory;
    const matchesShape = selectedShape === 'Todos' || prod.shape === selectedShape;
    return matchesSearch && matchesCategory && matchesShape;
  });

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (checkoutData.name && checkoutData.phone) {
      const ref = 'MO-STORE-' + Math.floor(1000 + Math.random() * 9000);
      setOrderReference(ref);
      setCheckoutStep(2);
    }
  };

  const handleFinishCheckout = () => {
    setCheckoutModalOpen(false);
    setCheckoutStep(1);
    setCheckoutData({ name: '', phone: '', address: '', note: '' });
    cart.forEach(item => removeFromCart(item.id));
    setIsCartOpen(false);
  };

  return (
    <div style={styles.page} className="animate-fade">
      
      {/* Catalog Header */}
      <section style={styles.storeHeader}>
        <div className="container">
          <span className="section-subtitle">Tienda Online</span>
          <h1 style={styles.storeTitle}>Colección Eyewear Exclusiva</h1>
          <p style={styles.storeDesc}>
            Explora nuestra exclusiva curaduría de monturas. Filtra por categoría y forma para descubrir el marco que se adaptará perfectamente a tu rostro.
          </p>
        </div>
      </section>

      {/* Catalog & Filters */}
      <section style={styles.storeContent}>
        <div className="container store-grid-layout">
          
          {/* Filters Sidebar */}
          <div style={styles.sidebar}>
            <div style={styles.filterWidget}>
              <h4 style={styles.widgetTitle}>Buscar</h4>
              <div style={styles.searchBox}>
                <input
                  type="text"
                  placeholder="Buscar monturas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={styles.searchInput}
                />
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={styles.searchIcon}>
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </div>
            </div>

            <div style={styles.filterWidget}>
              <h4 style={styles.widgetTitle}>Categorías</h4>
              <div style={styles.filterOptions}>
                {['Todos', 'Recetados', 'Sol'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      ...styles.filterBtn,
                      ...(selectedCategory === cat ? styles.filterBtnActive : {})
                    }}
                  >
                    {cat === 'Todos' ? 'Todos los lentes' : `Lentes ${cat}`}
                  </button>
                ))}
              </div>
            </div>

            <div style={styles.filterWidget}>
              <h4 style={styles.widgetTitle}>Forma del Marco</h4>
              <div style={styles.filterOptions}>
                {['Todos', 'Cat-Eye', 'Redondos', 'Cuadrados'].map((shape) => (
                  <button
                    key={shape}
                    onClick={() => setSelectedShape(shape)}
                    style={{
                      ...styles.filterBtn,
                      ...(selectedShape === shape ? styles.filterBtnActive : {})
                    }}
                  >
                    {shape === 'Todos' ? 'Todas las formas' : shape}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div style={styles.gridSection}>
            <div style={styles.resultsCount}>
              <span>Mostrando {filteredProducts.length} productos</span>
            </div>
            
            {filteredProducts.length === 0 ? (
              <div style={styles.noResults}>
                <h3>No encontramos monturas</h3>
                <p>Prueba ajustando los filtros de búsqueda o categoría.</p>
                <button onClick={() => { setSearchQuery(''); setSelectedCategory('Todos'); setSelectedShape('Todos'); }} className="btn btn-secondary" style={{ marginTop: '1rem' }}>
                  Restablecer filtros
                </button>
              </div>
            ) : (
              <div className="store-catalog-grid">
                {filteredProducts.map((prod) => {
                  const activeColorName = productColors[prod.id];
                  const activeColorIndex = prod.availableColors.indexOf(activeColorName);
                  const activeHex = prod.colors[activeColorIndex] || prod.colors[0];

                  return (
                    <div key={prod.id} style={styles.productCard} className="product-card-hover">
                      <div style={styles.productImgContainer}>
                        <img src={prod.image} alt={prod.name} style={styles.productImg} />
                        <span style={styles.shapeBadge}>{prod.shape}</span>
                      </div>
                      <div style={styles.productDetails}>
                        <span style={styles.productCategory}>Colección {prod.category}</span>
                        <h3 style={styles.productName}>{prod.name}</h3>
                        <p style={styles.productDesc}>{prod.desc}</p>
                        
                        {/* Interactive Color selection */}
                        <div style={styles.colorSelectorRow}>
                          <span style={styles.colorLabel}>Color: <span style={styles.colorTextHighlight}>{activeColorName}</span></span>
                          <div style={styles.swatchList}>
                            {prod.colors.map((hex, idx) => (
                              <button
                                key={idx}
                                onClick={() => handleColorChange(prod.id, prod.availableColors[idx])}
                                style={{
                                  ...styles.swatch,
                                  backgroundColor: hex,
                                  border: activeColorName === prod.availableColors[idx] ? '2px solid var(--color-text-main)' : '1px solid var(--color-border)',
                                }}
                                title={prod.availableColors[idx]}
                              />
                            ))}
                          </div>
                        </div>

                        <div style={styles.productFooter}>
                          <span style={styles.productPrice}>${prod.price.toFixed(2)}</span>
                          <button
                            onClick={() => addToCart({
                              id: `${prod.id}-${activeColorName.replace(/\s+/g, '')}`,
                              baseId: prod.id,
                              name: `${prod.name} (${activeColorName})`,
                              price: prod.price,
                              image: prod.image,
                              color: activeColorName
                            })}
                            className="btn btn-primary"
                            style={styles.addCartBtn}
                          >
                            Agregar
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Cart Drawer Overlay */}
      {isCartOpen && (
        <div style={styles.cartDrawerBackdrop} onClick={() => setIsCartOpen(false)}>
          <div style={styles.cartDrawer} onClick={(e) => e.stopPropagation()}>
            <div style={styles.cartHeader}>
              <h3 style={styles.cartTitle}>Tu Selección ({cart.length})</h3>
              <button onClick={() => setIsCartOpen(false)} style={styles.closeCartBtn}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div style={styles.cartBody}>
              {cart.length === 0 ? (
                <div style={styles.emptyCart}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: 'var(--color-primary)' }}>
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                  <h4>Tu carrito está vacío</h4>
                  <p>Añade lentes a tu selección desde el catálogo.</p>
                </div>
              ) : (
                <div style={styles.cartItemsList}>
                  {cart.map((item) => (
                    <div key={item.id} style={styles.cartItemCard}>
                      <img src={item.image} alt={item.name} style={styles.cartItemImg} />
                      <div style={styles.cartItemDetails}>
                        <h4 style={styles.cartItemName}>{item.name}</h4>
                        <span style={styles.cartItemPrice}>${item.price.toFixed(2)}</span>
                        <div style={styles.qtyRow}>
                          <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} style={styles.qtyBtn}>-</button>
                          <span style={styles.qtyText}>{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} style={styles.qtyBtn}>+</button>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} style={styles.removeCartItemBtn} aria-label="Eliminar">
                        🗑
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div style={styles.cartFooter}>
                <div style={styles.priceSummaryRow}>
                  <span>Subtotal:</span>
                  <span style={styles.summaryTotal}>${calculateSubtotal().toFixed(2)}</span>
                </div>
                <div style={styles.shippingSummaryRow}>
                  <span>Envío:</span>
                  <span style={styles.shippingFree}>GRATIS (Nacional)</span>
                </div>
                <button onClick={() => setCheckoutModalOpen(true)} className="btn btn-primary" style={styles.checkoutBtn}>
                  Proceder a la Compra
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Simulated Wizard Modal */}
      {checkoutModalOpen && (
        <div style={styles.modalBackdrop}>
          <div style={styles.modalContent} className="animate-fade">
            {checkoutStep === 1 ? (
              <form onSubmit={handleCheckoutSubmit} style={styles.checkoutForm}>
                <div style={styles.modalHeader}>
                  <h3 style={styles.modalTitle}>Información de Entrega</h3>
                  <button type="button" onClick={() => setCheckoutModalOpen(false)} style={styles.closeCartBtn}>✕</button>
                </div>
                
                <p style={styles.checkoutSubtitle}>
                  Estás adquiriendo {cart.reduce((sum, i) => sum + i.quantity, 0)} monturas de autor. Completa tus datos para simular la compra.
                </p>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Nombre y Apellido *</label>
                  <input
                    type="text"
                    required
                    value={checkoutData.name}
                    onChange={(e) => setCheckoutData({ ...checkoutData, name: e.target.value })}
                    style={styles.modalInput}
                    placeholder="Ej. Sofia Rodriguez"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Teléfono de Contacto *</label>
                  <input
                    type="tel"
                    required
                    value={checkoutData.phone}
                    onChange={(e) => setCheckoutData({ ...checkoutData, phone: e.target.value })}
                    style={styles.modalInput}
                    placeholder="Ej. +58 412 1234567"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Dirección de Envío</label>
                  <textarea
                    rows="3"
                    value={checkoutData.address}
                    onChange={(e) => setCheckoutData({ ...checkoutData, address: e.target.value })}
                    style={styles.modalTextarea}
                    placeholder="Dirección completa para entrega a domicilio gratuita..."
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Notas Especiales / Graduación (Opcional)</label>
                  <textarea
                    rows="2"
                    value={checkoutData.note}
                    onChange={(e) => setCheckoutData({ ...checkoutData, note: e.target.value })}
                    style={styles.modalTextarea}
                    placeholder="Escribe aquí si tienes una fórmula oftálmica o indicación de color..."
                  />
                </div>

                <div style={styles.modalFooter}>
                  <button type="button" onClick={() => setCheckoutModalOpen(false)} className="btn btn-secondary" style={styles.modalBtn}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-primary" style={styles.modalBtn}>
                    Confirmar Pedido
                  </button>
                </div>
              </form>
            ) : (
              <div style={styles.successReceipt}>
                <div style={styles.successIcon}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#FFFFFF' }}>
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <h2 style={styles.successTitle}>¡Pedido Registrado con Éxito!</h2>
                <p style={styles.successSubtitle}>Tu orden ha sido guardada en marielbaOptometric.</p>
                
                {/* Virtual Receipt Sheet */}
                <div style={styles.receiptSheet}>
                  <div style={styles.receiptHeader}>
                    <span style={styles.receiptBrand}>marielbaOptometric</span>
                    <span style={styles.receiptRef}>Ref: {orderReference}</span>
                  </div>
                  
                  <div style={styles.receiptDivider}></div>
                  
                  <div style={styles.receiptRow}>
                    <span style={styles.receiptLabel}>Cliente:</span>
                    <span style={styles.receiptVal}>{checkoutData.name}</span>
                  </div>
                  <div style={styles.receiptRow}>
                    <span style={styles.receiptLabel}>Teléfono:</span>
                    <span style={styles.receiptVal}>{checkoutData.phone}</span>
                  </div>
                  <div style={styles.receiptRow}>
                    <span style={styles.receiptLabel}>Envío a:</span>
                    <span style={styles.receiptVal}>{checkoutData.address || 'Retiro en Sede Las Mercedes'}</span>
                  </div>

                  <div style={styles.receiptDivider}></div>
                  
                  <div style={styles.receiptItems}>
                    {cart.map((item) => (
                      <div key={item.id} style={styles.receiptItemRow}>
                        <span>{item.name} x{item.quantity}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div style={styles.receiptDivider}></div>

                  <div style={styles.receiptTotalRow}>
                    <span>Total de Compra:</span>
                    <span>${calculateSubtotal().toFixed(2)}</span>
                  </div>
                </div>

                <p style={styles.shippingNotice}>
                  🚚 Tu pedido de lentes boutique incluye cristales con filtro azul básico y será entregado en 3 a 5 días hábiles. Nos comunicaremos a tu teléfono para coordinar.
                </p>

                <button onClick={handleFinishCheckout} className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}>
                  Entendido, Cerrar
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
  },
  storeHeader: {
    padding: '4rem 0 2.5rem 0',
    backgroundColor: '#FCF8F8',
    borderBottom: '1px solid var(--color-border)',
  },
  storeTitle: {
    fontSize: '2.5rem',
    marginBottom: '0.8rem',
  },
  storeDesc: {
    fontSize: '1rem',
    color: 'var(--color-text-muted)',
    maxWidth: '650px',
  },
  storeContent: {
    padding: '4rem 0',
    backgroundColor: 'var(--color-bg-base)',
  },
  sidebar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
    backgroundColor: '#FFFFFF',
    padding: '1.8rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--color-border)',
    boxShadow: 'var(--shadow-sm)',
  },
  filterWidget: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
  },
  widgetTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    borderBottom: '1px solid var(--color-border)',
    paddingBottom: '0.5rem',
    fontFamily: 'var(--font-body)',
  },
  searchBox: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  searchInput: {
    width: '100%',
    padding: '0.65rem 2.5rem 0.65rem 0.8rem',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.88rem',
    outline: 'none',
    fontFamily: 'var(--font-body)',
    transition: 'var(--transition)',
  },
  searchIcon: {
    position: 'absolute',
    right: '10px',
    color: 'var(--color-text-muted)',
  },
  filterOptions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  filterBtn: {
    background: 'none',
    border: '1px solid transparent',
    color: 'var(--color-text-muted)',
    padding: '0.5rem 0.8rem',
    textAlign: 'left',
    fontSize: '0.88rem',
    fontFamily: 'var(--font-body)',
    cursor: 'pointer',
    borderRadius: 'var(--radius-sm)',
    transition: 'var(--transition)',
  },
  filterBtnActive: {
    backgroundColor: 'var(--color-primary-light)',
    color: 'var(--color-primary-dark)',
    fontWeight: '600',
  },
  gridSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  resultsCount: {
    fontSize: '0.88rem',
    color: 'var(--color-text-muted)',
    fontWeight: '500',
  },
  noResults: {
    textAlign: 'center',
    padding: '4rem 2rem',
    backgroundColor: '#FFFFFF',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--color-border)',
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--color-border)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)',
    transition: 'var(--transition)',
    display: 'flex',
    flexDirection: 'column',
  },
  productImgContainer: {
    backgroundColor: '#FAF5F5',
    height: '240px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1.2rem',
    position: 'relative',
    overflow: 'hidden',
  },
  productImg: {
    maxHeight: '100%',
    maxWidth: '100%',
    objectFit: 'contain',
    transition: 'transform 0.5s ease',
  },
  shapeBadge: {
    position: 'absolute',
    top: '12px',
    left: '12px',
    backgroundColor: '#FFFFFF',
    border: '1px solid var(--color-border)',
    color: 'var(--color-text-muted)',
    fontSize: '0.72rem',
    padding: '2px 8px',
    borderRadius: '20px',
    fontWeight: '500',
  },
  productDetails: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
    flexGrow: 1,
  },
  productCategory: {
    fontSize: '0.72rem',
    color: 'var(--color-primary-dark)',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  productName: {
    fontSize: '1.3rem',
    fontFamily: 'var(--font-title)',
  },
  productDesc: {
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.5',
    minHeight: '40px',
  },
  colorSelectorRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid rgba(239, 228, 229, 0.5)',
    borderBottom: '1px solid rgba(239, 228, 229, 0.5)',
    padding: '0.5rem 0',
    margin: '0.4rem 0',
  },
  colorLabel: {
    fontSize: '0.78rem',
    color: 'var(--color-text-muted)',
  },
  colorTextHighlight: {
    fontWeight: '600',
    color: 'var(--color-text-main)',
  },
  swatchList: {
    display: 'flex',
    gap: '0.4rem',
  },
  swatch: {
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    cursor: 'pointer',
    outline: 'none',
    transition: 'var(--transition)',
  },
  productFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: '0.5rem',
  },
  productPrice: {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: 'var(--color-text-main)',
  },
  addCartBtn: {
    padding: '0.55rem 1.4rem',
    fontSize: '0.85rem',
  },

  /* Cart Drawer Styles */
  cartDrawerBackdrop: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(46, 40, 41, 0.4)',
    backdropFilter: 'blur(4px)',
    zIndex: 2000,
    display: 'flex',
    justifyContent: 'flex-end',
  },
  cartDrawer: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    maxWidth: '440px',
    height: '100%',
    boxShadow: '-10px 0 30px rgba(0,0,0,0.15)',
    display: 'flex',
    flexDirection: 'column',
    animation: 'slideInLeft 0.4s cubic-bezier(0.16, 1, 0.3, 1) reverse forwards',
  },
  cartHeader: {
    padding: '1.5rem',
    borderBottom: '1px solid var(--color-border)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cartTitle: {
    fontSize: '1.25rem',
    fontFamily: 'var(--font-body)',
    fontWeight: '600',
  },
  closeCartBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--color-text-muted)',
    fontSize: '1.2rem',
    cursor: 'pointer',
  },
  cartBody: {
    flexGrow: 1,
    overflowY: 'auto',
    padding: '1.5rem',
  },
  emptyCart: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
    height: '100%',
    textAlign: 'center',
  },
  cartItemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  cartItemCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    borderBottom: '1px solid var(--color-border)',
    paddingBottom: '1.2rem',
  },
  cartItemImg: {
    width: '75px',
    height: '65px',
    objectFit: 'contain',
    backgroundColor: '#FAF5F5',
    borderRadius: '4px',
    padding: '4px',
  },
  cartItemDetails: {
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.2rem',
  },
  cartItemName: {
    fontSize: '0.9rem',
    fontWeight: '600',
    color: 'var(--color-text-main)',
  },
  cartItemPrice: {
    fontSize: '0.88rem',
    color: 'var(--color-primary-dark)',
    fontWeight: '700',
  },
  qtyRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
    marginTop: '0.3rem',
  },
  qtyBtn: {
    width: '22px',
    height: '22px',
    borderRadius: '50%',
    border: '1px solid var(--color-border)',
    backgroundColor: '#FFFFFF',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.8rem',
  },
  qtyText: {
    fontSize: '0.85rem',
    fontWeight: '600',
  },
  removeCartItemBtn: {
    background: 'none',
    border: 'none',
    color: '#D88A8A',
    cursor: 'pointer',
    fontSize: '1.05rem',
    padding: '0.5rem',
  },
  cartFooter: {
    padding: '1.8rem',
    borderTop: '1px solid var(--color-border)',
    backgroundColor: 'var(--color-primary-ultra-light)',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
  },
  priceSummaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontWeight: '600',
    fontSize: '1.1rem',
  },
  summaryTotal: {
    color: 'var(--color-text-main)',
  },
  shippingSummaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)',
  },
  shippingFree: {
    color: 'var(--color-success)',
    fontWeight: '600',
  },
  checkoutBtn: {
    width: '100%',
    padding: '0.85rem 0',
    marginTop: '0.5rem',
  },

  /* Modal Styles */
  modalBackdrop: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(46, 40, 41, 0.55)',
    backdropFilter: 'blur(5px)',
    zIndex: 3000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1rem',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 'var(--radius-md)',
    width: '100%',
    maxWidth: '500px',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: 'var(--shadow-lg)',
  },
  checkoutForm: {
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid var(--color-border)',
    paddingBottom: '0.8rem',
  },
  modalTitle: {
    fontSize: '1.4rem',
    fontFamily: 'var(--font-title)',
  },
  checkoutSubtitle: {
    fontSize: '0.88rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.5',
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
  modalInput: {
    padding: '0.65rem 0.8rem',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.9rem',
    outline: 'none',
    fontFamily: 'var(--font-body)',
  },
  modalTextarea: {
    padding: '0.65rem 0.8rem',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.9rem',
    outline: 'none',
    fontFamily: 'var(--font-body)',
    resize: 'vertical',
  },
  modalFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '1rem',
    borderTop: '1px solid var(--color-border)',
    paddingTop: '1.2rem',
    marginTop: '0.5rem',
  },
  modalBtn: {
    padding: '0.65rem 1.6rem',
    fontSize: '0.88rem',
  },

  /* Success Receipt Styles */
  successReceipt: {
    padding: '2.5rem 2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  successIcon: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: 'var(--color-success)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1rem',
    boxShadow: '0 6px 15px rgba(125, 166, 147, 0.3)',
  },
  successTitle: {
    fontSize: '1.6rem',
    fontFamily: 'var(--font-title)',
    marginBottom: '0.4rem',
  },
  successSubtitle: {
    fontSize: '0.88rem',
    color: 'var(--color-text-muted)',
    marginBottom: '1.8rem',
  },
  receiptSheet: {
    backgroundColor: 'var(--color-bg-base)',
    border: '1px solid var(--color-border)',
    borderRadius: '8px',
    width: '100%',
    padding: '1.5rem',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
    boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.02)',
  },
  receiptHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  receiptBrand: {
    fontFamily: 'var(--font-title)',
    fontWeight: '600',
    fontSize: '1.15rem',
    color: 'var(--color-primary-dark)',
  },
  receiptRef: {
    fontSize: '0.78rem',
    fontFamily: 'monospace',
    color: 'var(--color-text-muted)',
    backgroundColor: '#FFFFFF',
    padding: '2px 8px',
    borderRadius: '4px',
  },
  receiptDivider: {
    height: '1px',
    borderBottom: '1px dashed rgba(110, 93, 95, 0.15)',
    margin: '0.4rem 0',
  },
  receiptRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.85rem',
  },
  receiptLabel: {
    color: 'var(--color-text-muted)',
  },
  receiptVal: {
    fontWeight: '600',
    color: 'var(--color-text-main)',
  },
  receiptItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)',
  },
  receiptItemRow: {
    display: 'flex',
    justifyContent: 'space-between',
  },
  receiptTotalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontWeight: '700',
    fontSize: '1rem',
    color: 'var(--color-text-main)',
  },
  shippingNotice: {
    fontSize: '0.82rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.5',
    backgroundColor: 'var(--color-primary-ultra-light)',
    padding: '1rem',
    borderRadius: '6px',
    marginTop: '1.5rem',
    borderLeft: '3px solid var(--color-primary-dark)',
  }
};
