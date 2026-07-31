import React, { useState, useMemo, useEffect, ChangeEvent, FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Edit3,
  Eye,
  FolderPlus,
  Folder,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Minus,
  Package,
  PhoneCall,
  Plus,
  Ruler,
  Search,
  Shield,
  ShoppingBag,
  Sparkles,
  Trash2,
  Users,
  X
} from 'lucide-react';
import { Product, Order, Customer, Currency, Lang } from './types';
import { translations } from './translations';
import { starterProducts } from './data';

const blankProduct: Product = {
  id: 0,
  name: '',
  category: 'Completini Short + Polo',
  price: 99,
  badge: 'Novità Estiva',
  images: [
    'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=900&q=80'
  ],
  sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  color: 'Nero & Oro',
  material: '100% Cotone Filo di Scozia Titolo 60/2',
  fit: 'Tailored Comfort',
  fabricOrigin: 'Filati Italiani Biella',
  description: 'Creazione sartoriale VELORO in prezioso tessuto traspirante con rifiniture a mano.',
  published: true
};

// Local storage helper
const loadStorage = <T,>(key: string, fallback: T): T => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [products, setProducts] = useState<Product[]>(() => loadStorage('veloro-products', starterProducts));
  const [orders, setOrders] = useState<Order[]>(() => loadStorage('veloro-orders', []));
  const [categories, setCategories] = useState<string[]>(() =>
    loadStorage('veloro-categories', ['Polo Sartoriali', 'Completini Short + Polo', 'Polo in Maglia', 'Set Estivi Short'])
  );
  const [lang, setLang] = useState<Lang>(() => loadStorage('veloro-lang', 'it'));
  const [currency, setCurrency] = useState<Currency>(() => loadStorage('veloro-currency', 'EUR'));
  const [categoryFilter, setCategoryFilter] = useState<string>('Tutti');
  const [searchQuery, setSearchQuery] = useState('');

  // Sync RTL / LTR document attributes
  useEffect(() => {
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  // UI States
  const [cart, setCart] = useState<Record<number, { quantity: number; size: string }>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [isGiftBox, setIsGiftBox] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [chosenSize, setChosenSize] = useState('M');
  const [storyOpen, setStoryOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [orderSuccessModal, setOrderSuccessModal] = useState(false);
  const [lastOrderId, setLastOrderId] = useState('');

  // Admin States
  const [adminActive, setAdminActive] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [adminPass, setAdminPass] = useState('');
  const [adminTab, setAdminTab] = useState<'overview' | 'orders' | 'customers' | 'products' | 'categories'>('overview');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [customer, setCustomer] = useState<Customer>({
    name: '',
    phone: '',
    address: '',
    city: '',
    email: '',
    notes: ''
  });

  const t = translations[lang] || translations.it;

  // Currency Conversion
  const formatPrice = (priceEur: number, targetCurr: Currency) => {
    let converted = priceEur;
    if (targetCurr === 'MAD') converted = Math.round(priceEur * 10.8);
    if (targetCurr === 'USD') converted = Math.round(priceEur * 1.08);

    const symbol = targetCurr === 'EUR' ? '€' : targetCurr === 'MAD' ? 'DH' : '$';
    return targetCurr === 'MAD' ? `${converted} ${symbol}` : `${symbol}${converted}`;
  };

  // Persist State
  const saveProducts = (prods: Product[]) => {
    setProducts(prods);
    localStorage.setItem('veloro-products', JSON.stringify(prods));
  };

  const saveOrders = (o: Order[]) => {
    setOrders(o);
    localStorage.setItem('veloro-orders', JSON.stringify(o));
  };

  const saveCategories = (cats: string[]) => {
    setCategories(cats);
    localStorage.setItem('veloro-categories', JSON.stringify(cats));
  };

  // Filtered Products
  const visibleProducts = useMemo(() => {
    return products.filter((p) => {
      if (!p.published && !adminActive) return false;
      const matchCategory = categoryFilter === 'Tutti' || p.category === categoryFilter;
      const matchSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.color.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [products, categoryFilter, searchQuery, adminActive]);

  // Cart Calculations
  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .map(([idStr, val]) => {
        const prod = products.find((p) => p.id === Number(idStr));
        if (!prod) return null;
        return { ...prod, quantity: val.quantity, size: val.size };
      })
      .filter(Boolean) as (Product & { quantity: number; size: string })[];
  }, [cart, products]);

  const cartTotalEur = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [cartItems]);

  // Cart Actions
  const handleAddToCart = (prod: Product, size: string) => {
    setCart((prev) => {
      const existing = prev[prod.id];
      const quantity = existing ? existing.quantity + 1 : 1;
      return { ...prev, [prod.id]: { quantity, size } };
    });
    setCartOpen(true);
  };

  const updateCartQty = (id: number, delta: number) => {
    setCart((prev) => {
      const current = prev[id];
      if (!current) return prev;
      const newQty = current.quantity + delta;
      if (newQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: { ...current, quantity: newQty } };
    });
  };

  // Submit Order
  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    if (!customer.name.trim() || !customer.phone.trim() || !customer.address.trim() || !customer.city.trim()) {
      alert('Compila tutti i campi obbligatori per la consegna.');
      return;
    }

    const newOrder: Order = {
      id: `VEL-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString(),
      customer: { ...customer },
      items: cartItems.map((item) => ({
        productId: item.id,
        productName: item.name,
        quantity: item.quantity,
        size: item.size,
        price: item.price
      })),
      total: cartTotalEur,
      status: 'Nuovo',
      isGiftBox
    };

    saveOrders([newOrder, ...orders]);
    setLastOrderId(newOrder.id);
    setCart({});
    setCheckoutModalOpen(false);
    setCartOpen(false);
    setOrderSuccessModal(true);
  };

  // Product Save in Admin
  const handleSaveProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    if (editingProduct.id === 0) {
      const newProd = { ...editingProduct, id: Date.now() };
      saveProducts([newProd, ...products]);
    } else {
      saveProducts(products.map((p) => (p.id === editingProduct.id ? editingProduct : p)));
    }
    setEditingProduct(null);
  };

  // Handle Image Upload
  const handleUploadImage = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !editingProduct) return;
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setEditingProduct((prev) =>
            prev ? { ...prev, images: [...prev.images, event.target!.result as string] } : null
          );
        }
      };
      reader.readAsDataURL(file);
    });
  };

  // Admin View Render
  if (adminActive) {
    return (
      <AdminDashboard
        products={products}
        orders={orders}
        categories={categories}
        tab={adminTab}
        setTab={setAdminTab}
        logout={() => setAdminActive(false)}
        onEditProduct={(p) => setEditingProduct({ ...p })}
        onAddProduct={() => setEditingProduct({ ...blankProduct, category: categories[0] || 'Completini Short + Polo' })}
        onDeleteProduct={(id) => {
          if (confirm('Confermi l\'eliminazione di questo prodotto dal catalogo VELORO?')) {
            saveProducts(products.filter((p) => p.id !== id));
          }
        }}
        onToggleStatus={(id) => {
          saveProducts(products.map((p) => (p.id === id ? { ...p, published: !p.published } : p)));
        }}
        onUpdateOrderStatus={(orderId, status) => {
          saveOrders(orders.map((o) => (o.id === orderId ? { ...o, status } : o)));
        }}
        onDeleteOrder={(orderId) => {
          if (confirm(`Confermi l'eliminazione dell'ordine ${orderId}?`)) {
            saveOrders(orders.filter((o) => o.id !== orderId));
          }
        }}
        onAddCategory={(catName) => {
          const trimmed = catName.trim();
          if (trimmed && !categories.includes(trimmed)) {
            saveCategories([...categories, trimmed]);
          }
        }}
        onDeleteCategory={(catName) => {
          if (confirm(`Confermi l'eliminazione della categoria "${catName}"?`)) {
            saveCategories(categories.filter((c) => c !== catName));
          }
        }}
        editorModal={
          editingProduct && (
            <ProductEditorModal
              product={editingProduct}
              categories={categories}
              setProduct={setEditingProduct}
              onUpload={handleUploadImage}
              onSave={handleSaveProduct}
            />
          )
        }
      />
    );
  }

  return (
    <div className="store-layout">
      {/* Announcement Ticker */}
      <div className="topline">
        <span className="topline-badge">MAISON VELORO</span>
        <span>{t.freeShippingNotice}</span>
      </div>

      {/* Main Header */}
      <header className="site-header">
        <button className="mobile-toggle" onClick={() => setCartOpen(true)}>
          <Menu size={22} />
        </button>

        <a className="brand-lockup" href="/" onClick={(e) => { e.preventDefault(); setSelectedProduct(null); }}>
          <div className="veloro-emblem">
            <span>V</span>
          </div>
          <div className="brand-lockup-text">
            <span className="brand-name">VELORO</span>
            <span className="brand-sub">{t.brandSub}</span>
          </div>
        </a>

        <nav>
          <a href="#collection" onClick={() => { setSelectedProduct(null); setCategoryFilter('Tutti'); }}>{t.all}</a>
          <a href="#collection" onClick={() => { setSelectedProduct(null); setCategoryFilter('Polo Sartoriali'); }}>{t.polos}</a>
          <a href="#collection" onClick={() => { setSelectedProduct(null); setCategoryFilter('Completini Short + Polo'); }}>{t.sets}</a>
          <a href="#story" onClick={() => setStoryOpen(true)}>{t.ourStory}</a>
        </nav>

        <div className="actions">
          {/* Admin Access Button in Header */}
          <button
            className="icon-btn"
            onClick={() => setLoginModalOpen(true)}
            title={t.adminLogin}
            style={{ color: 'var(--v-gold)', background: 'rgba(197, 160, 89, 0.1)', borderRadius: '4px', padding: '6px 10px', display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <Shield size={16} />
            <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Admin</span>
          </button>

          {/* Currency Selector */}
          <label title="Valuta / Currency">
            <select value={currency} onChange={(e) => { setCurrency(e.target.value as Currency); localStorage.setItem('veloro-currency', e.target.value); }}>
              <option value="EUR">EUR (€)</option>
              <option value="MAD">MAD (DH)</option>
              <option value="USD">USD ($)</option>
            </select>
            <ChevronDown size={12} />
          </label>

          {/* Language Selector */}
          <label title="Lingua / Language">
            <select value={lang} onChange={(e) => { setLang(e.target.value as Lang); localStorage.setItem('veloro-lang', e.target.value); }}>
              <option value="it">🇮🇹 IT</option>
              <option value="fr">🇫🇷 FR</option>
              <option value="en">🇬🇧 EN</option>
              <option value="es">🇪🇸 ES</option>
              <option value="ar">🇲🇦 العربية</option>
            </select>
            <ChevronDown size={12} />
          </label>

          {/* Cart Icon */}
          <button className="icon-btn" onClick={() => setCartOpen(true)} aria-label="Cart">
            <ShoppingBag size={21} />
            {cartItems.length > 0 && <b>{cartItems.length}</b>}
          </button>
        </div>
      </header>

      {/* Main Body Routing */}
      {selectedProduct ? (
        <ProductDetailView
          product={selectedProduct}
          chosenSize={chosenSize}
          setChosenSize={setChosenSize}
          activeImgIndex={activeImgIndex}
          setActiveImgIndex={setActiveImgIndex}
          currency={currency}
          t={t}
          onBack={() => setSelectedProduct(null)}
          onAddToCart={() => handleAddToCart(selectedProduct, chosenSize)}
          onOpenSizeGuide={() => setSizeGuideOpen(true)}
        />
      ) : (
        <main>
          {/* Hero Banner */}
          <section className="hero-veloro">
            <img
              src="https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1600&q=80"
              alt="Maison VELORO Polo & Short Sets"
              className="hero-veloro-bg"
              referrerPolicy="no-referrer"
            />
            <div className="hero-overlay"></div>
            <div className="hero-content">
              <span className="hero-tag">{t.brandTag}</span>
              <h1>
                {t.heroTitle} <span>{t.heroSpan}</span>
              </h1>
              <p className="hero-desc">{t.heroSubtitle}</p>
              <div className="hero-actions">
                <a href="#collection" className="btn-primary">
                  {t.shopNow} <ArrowRight size={16} />
                </a>
                <button onClick={() => setStoryOpen(true)} className="btn-outline">
                  {t.ourStory} <Sparkles size={16} />
                </button>
              </div>
            </div>
          </section>

          {/* Category Strip */}
          <section className="category-strip">
            <button
              className="category-strip-item"
              onClick={() => {
                setCategoryFilter('Polo Sartoriali');
                document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div>
                <span>01</span>
                <strong>{t.polos}</strong>
              </div>
              <ArrowRight size={20} />
            </button>
            <button
              className="category-strip-item"
              onClick={() => {
                setCategoryFilter('Completini Short + Polo');
                document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div>
                <span>02</span>
                <strong>{t.sets}</strong>
              </div>
              <ArrowRight size={20} />
            </button>
            <button
              className="category-strip-item"
              onClick={() => {
                setCategoryFilter('Polo in Maglia');
                document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div>
                <span>03</span>
                <strong>{t.knitPolos}</strong>
              </div>
              <ArrowRight size={20} />
            </button>
          </section>

          {/* Brand Philosophy Banner */}
          <section className="brand-story-section" id="story">
            <div className="brand-story-grid">
              <div>
                <span className="story-badge">L'ECCELLENZA DEL FILATO</span>
                <h2>
                  Polo & Set Coordinati.<br />
                  <span>Sartorialità Senza Compromessi.</span>
                </h2>
                <p>
                  Ogni maglia Polo e completino Short + Polo firmato Maison VELORO nasce dalla selezione dei migliori cotoni mercerizzati Filo di Scozia e filati traspiranti in seta e lino.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', margin: '24px 0 32px' }}>
                  <div>
                    <strong style={{ display: 'block', color: 'var(--v-gold)', fontFamily: 'Cinzel, serif', fontSize: '18px' }}>100% Filo di Scozia</strong>
                    <span style={{ fontSize: '12px', color: 'var(--v-muted)' }}>Morbidezza e brillantezza inalterabili nel tempo.</span>
                  </div>
                  <div>
                    <strong style={{ display: 'block', color: 'var(--v-gold)', fontFamily: 'Cinzel, serif', fontSize: '18px' }}>Taglio & Fit Perfetto</strong>
                    <span style={{ fontSize: '12px', color: 'var(--v-muted)' }}>Shorts con elastico regolabile e pinces eleganti.</span>
                  </div>
                </div>
                <button onClick={() => setStoryOpen(true)} className="btn-primary">
                  {t.ourStory} <Sparkles size={16} />
                </button>
              </div>
              <div style={{ position: 'relative' }}>
                <img
                  src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80"
                  alt="Craftsmanship VELORO"
                  style={{ width: '100%', height: '420px', objectFit: 'cover', border: '1px solid var(--v-line)' }}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </section>

          {/* Product Collection Section */}
          <section className="collection-section" id="collection">
            <div className="collection-header">
              <div>
                <span className="story-badge">CATALOGO ESTIVO</span>
                <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '32px', margin: '4px 0' }}>
                  Polo & Completini Short
                </h2>
              </div>

              {/* Filters */}
              <div className="collection-controls">
                <div className="search-box">
                  <Search size={16} color="var(--v-muted)" />
                  <input
                    type="text"
                    placeholder={t.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} style={{ border: 'none', background: 'none' }}>
                      <X size={14} />
                    </button>
                  )}
                </div>

                <div className="filter-pills">
                  <button
                    className={categoryFilter === 'Tutti' ? 'active' : ''}
                    onClick={() => setCategoryFilter('Tutti')}
                  >
                    {t.all}
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className={categoryFilter === cat ? 'active' : ''}
                      onClick={() => setCategoryFilter(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Product Grid */}
            {visibleProducts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px', background: 'var(--v-sand)', border: '1px solid var(--v-line)' }}>
                <ShoppingBag size={40} color="var(--v-muted)" style={{ margin: '0 auto 12px' }} />
                <p style={{ fontSize: '16px', fontWeight: 600 }}>{t.noProducts}</p>
              </div>
            ) : (
              <div className="product-grid">
                {visibleProducts.map((prod) => (
                  <article key={prod.id} className="product-card">
                    <div
                      className="product-card-image"
                      onClick={() => {
                        setSelectedProduct(prod);
                        setActiveImgIndex(0);
                        setChosenSize(prod.sizes[0] || 'M');
                      }}
                    >
                      {prod.badge && <span className="product-badge">{prod.badge}</span>}
                      <img src={prod.images[0]} alt={prod.name} referrerPolicy="no-referrer" />
                      <div className="card-quick-actions">
                        <button className="quick-btn">
                          <Eye size={16} /> {t.quickView}
                        </button>
                      </div>
                    </div>

                    <div className="product-card-content">
                      <span className="product-category">{prod.category}</span>
                      <h3
                        className="product-title"
                        onClick={() => {
                          setSelectedProduct(prod);
                          setActiveImgIndex(0);
                          setChosenSize(prod.sizes[0] || 'M');
                        }}
                      >
                        {prod.name}
                      </h3>
                      <div className="product-meta">
                        <span>{prod.color}</span>
                        <span className="product-price">{formatPrice(prod.price, currency)}</span>
                      </div>

                      <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
                        <button
                          className="btn-primary"
                          style={{ flex: 1, padding: '10px 14px', fontSize: '12px' }}
                          onClick={() => handleAddToCart(prod, prod.sizes[0] || 'M')}
                        >
                          <ShoppingBag size={15} />
                          {t.addToBag}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>
      )}

      {/* Cart Drawer */}
      {cartOpen && (
        <aside className="cart-drawer-overlay">
          <div className="shade" onClick={() => setCartOpen(false)}></div>
          <div className="cart-drawer">
            <div className="cart-drawer-head">
              <div>
                <h3>{t.cartTitle}</h3>
                <span style={{ fontSize: '11px', color: 'var(--v-muted)' }}>{cartItems.length} capi nel carrello</span>
              </div>
              <button onClick={() => setCartOpen(false)} style={{ border: 'none', background: 'none' }}>
                <X size={20} />
              </button>
            </div>

            <div className="cart-drawer-body">
              {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <ShoppingBag size={36} color="var(--v-muted)" style={{ margin: '0 auto 12px' }} />
                  <p>{t.cartEmpty}</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.images[0]} alt={item.name} referrerPolicy="no-referrer" />
                    <div className="cart-item-details">
                      <strong>{item.name}</strong>
                      <div style={{ fontSize: '11px', color: 'var(--v-muted)', margin: '2px 0' }}>
                        {t.size}: {item.size} | {item.color}
                      </div>
                      <div className="cart-item-price">{formatPrice(item.price * item.quantity, currency)}</div>
                      <div className="qty-controls" style={{ marginTop: '8px' }}>
                        <button onClick={() => updateCartQty(item.id, -1)}>
                          <Minus size={12} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateCartQty(item.id, 1)}>
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="cart-drawer-foot">
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', marginBottom: '14px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={isGiftBox}
                    onChange={(e) => setIsGiftBox(e.target.checked)}
                  />
                  <span>{t.giftBoxLabel}</span>
                </label>

                <div className="summary-row">
                  <span>{t.subtotal}</span>
                  <strong>{formatPrice(cartTotalEur, currency)}</strong>
                </div>

                <button className="big-btn" onClick={() => setCheckoutModalOpen(true)}>
                  <span>{t.checkoutBtn}</span>
                  <ArrowRight size={16} />
                </button>

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Buongiorno Maison VELORO, desidero ordinare i seguenti capi nel mio carrello:\n\n` +
                      cartItems
                        .map(
                          (prod) =>
                            `• ${cart[prod.id].quantity}x ${prod.name} (Taglia: ${cart[prod.id].size}) - ${formatPrice(
                              prod.price * cart[prod.id].quantity,
                              currency
                            )}`
                        )
                        .join('\n') +
                      `\n\nTotale: ${formatPrice(cartTotalEur, currency)}` +
                      (isGiftBox ? '\n(Inclusa Confezione Regalo Gold Ribbon)' : '')
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="whatsapp-badge"
                  style={{ marginTop: '10px', width: '100%', justifyContent: 'center', textAlign: 'center' }}
                >
                  <PhoneCall size={16} />
                  {t.orderWhatsApp}
                </a>
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Checkout Modal */}
      {checkoutModalOpen && (
        <Modal close={() => setCheckoutModalOpen(false)}>
          <div>
            <span className="story-badge">MAISON VELORO</span>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '24px', margin: '6px 0 16px' }}>
              {t.customerFormTitle}
            </h2>

            <form onSubmit={handleCheckoutSubmit}>
              <div className="form-grid">
                <label>
                  {t.fullName}
                  <input
                    type="text"
                    required
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    placeholder="Es. Marco Rossi"
                  />
                </label>
                <label>
                  {t.phoneWhatsapp}
                  <input
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="Es. +39 333 1234567 o +212 600000000"
                  />
                </label>
                <label>
                  {t.city}
                  <input
                    type="text"
                    required
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    placeholder="Es. Roma / Casablanca / Milano"
                  />
                </label>
                <label>
                  {t.email}
                  <input
                    type="email"
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    placeholder="cliente@email.com"
                  />
                </label>
                <label className="full-width">
                  {t.address}
                  <input
                    type="text"
                    required
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    placeholder="Via/Corso, Numero Civico, CAP"
                  />
                </label>
                <label className="full-width">
                  {t.notes}
                  <textarea
                    rows={2}
                    value={customer.notes}
                    onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                    placeholder="Es. Preferenza orario di consegna, taglia precisa..."
                  />
                </label>
              </div>

              <div style={{ margin: '16px 0', padding: '12px', background: 'var(--v-sand)', fontSize: '11.5px' }}>
                <PhoneCall size={14} style={{ display: 'inline', margin: '0 4px -2px 0' }} />
                <strong>{t.directPhoneConfirm}</strong>
              </div>

              <button type="submit" className="big-btn">
                <span>{t.confirmOrder} ({formatPrice(cartTotalEur, currency)})</span>
                <Check size={18} />
              </button>
            </form>
          </div>
        </Modal>
      )}

      {/* Order Success Modal */}
      {orderSuccessModal && (
        <Modal close={() => setOrderSuccessModal(false)}>
          <div style={{ textAlign: 'center', padding: '10px' }}>
            <div style={{ width: '60px', height: '60px', background: 'var(--v-gold)', color: '#000', borderRadius: '50%', display: 'grid', placeItems: 'center', margin: '0 auto 16px' }}>
              <Check size={32} />
            </div>
            <span className="story-badge">ORDINE REGISTRATO</span>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '26px', margin: '8px 0' }}>
              {t.orderSuccessTitle}
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--v-muted)', marginBottom: '16px' }}>
              Codice Ordine: <strong style={{ color: 'var(--v-gold)' }}>{lastOrderId}</strong>
            </p>
            <p style={{ fontSize: '13px', lineHeight: '1.6', marginBottom: '24px' }}>
              {t.orderSuccessDesc}
            </p>
            <button className="btn-primary" onClick={() => setOrderSuccessModal(false)} style={{ margin: '0 auto' }}>
              {t.backToShop}
            </button>
          </div>
        </Modal>
      )}

      {/* Brand Story Modal */}
      {storyOpen && (
        <Modal close={() => setStoryOpen(false)}>
          <div>
            <span className="story-badge">MAISON VELORO</span>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '28px', margin: '8px 0 16px' }}>
              La Filosofia delle Polo Sartoriali
            </h2>
            <p style={{ fontSize: '14px', lineHeight: '1.7', color: '#444' }}>
              Maison VELORO nasce con una visione chiara: ridefinire la maglieria estiva maschile attraverso Polo in cotone Filo di Scozia e Completini Short + Polo di assoluto prestigio.
            </p>
            <p style={{ fontSize: '14px', lineHeight: '1.7', color: '#444', marginTop: '12px' }}>
              Ogni completo viene curato nei minimi dettagli: colletti lavorati a mano che mantengono la struttura, bottoni in madreperla australiana, e shorts abbinati con elastico regolabile e tasche a filo per un comfort senza pari.
            </p>
          </div>
        </Modal>
      )}

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <Modal close={() => setSizeGuideOpen(false)}>
          <div>
            <span className="story-badge">MOTO & VESTIBILITÀ</span>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '28px', margin: '8px 0 16px' }}>
              {t.sizeGuide}
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', marginTop: '16px' }}>
              <thead>
                <tr style={{ background: '#0a0e0d', color: '#c5a059' }}>
                  <th style={{ padding: '10px' }}>Taglia</th>
                  <th style={{ padding: '10px' }}>Torace Polo (cm)</th>
                  <th style={{ padding: '10px' }}>Spalle Polo (cm)</th>
                  <th style={{ padding: '10px' }}>Vita Short (cm)</th>
                  <th style={{ padding: '10px' }}>Altezza Consigliata</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #ddd' }}><td style={{ padding: '10px' }}>S</td><td>94 - 98</td><td>44</td><td>76 - 80</td><td>165 - 173 cm</td></tr>
                <tr style={{ borderBottom: '1px solid #ddd' }}><td style={{ padding: '10px' }}>M</td><td>99 - 104</td><td>46</td><td>81 - 86</td><td>172 - 180 cm</td></tr>
                <tr style={{ borderBottom: '1px solid #ddd' }}><td style={{ padding: '10px' }}>L</td><td>105 - 110</td><td>48</td><td>87 - 92</td><td>178 - 185 cm</td></tr>
                <tr style={{ borderBottom: '1px solid #ddd' }}><td style={{ padding: '10px' }}>XL</td><td>111 - 116</td><td>50</td><td>93 - 98</td><td>182 - 190 cm</td></tr>
                <tr style={{ borderBottom: '1px solid #ddd' }}><td style={{ padding: '10px' }}>XXL</td><td>117 - 122</td><td>52</td><td>99 - 105</td><td>185 - 195 cm</td></tr>
              </tbody>
            </table>
          </div>
        </Modal>
      )}

      {/* Footer */}
      <footer>
        <div className="footer-top">
          <div className="footer-brand">
            <h3>VELORO</h3>
            <p>{t.footerDesc}</p>
          </div>
          <div className="footer-col">
            <h4>{t.footerCollezione}</h4>
            <ul>
              <li><a href="#collection" onClick={() => setCategoryFilter('Polo Sartoriali')}>{t.polos}</a></li>
              <li><a href="#collection" onClick={() => setCategoryFilter('Completini Short + Polo')}>{t.sets}</a></li>
              <li><a href="#collection" onClick={() => setCategoryFilter('Polo in Maglia')}>{t.knitPolos}</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{t.footerMaison}</h4>
            <ul>
              <li><a href="#story" onClick={() => setStoryOpen(true)}>{t.ourStory}</a></li>
              <li><a href="#story" onClick={() => setSizeGuideOpen(true)}>{t.sizeGuide}</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setLoginModalOpen(true); }} style={{ color: 'var(--v-gold)' }}>• {t.adminLogin}</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{t.footerAssistenza}</h4>
            <ul>
              <li><a href="#">{t.phoneConfirmation}</a></li>
              <li><a href="#">{t.freeShippingNotice}</a></li>
              <li><a href="#">{t.privacy}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Maison VELORO · {t.rights}</span>
          <button
            onClick={() => setLoginModalOpen(true)}
            style={{ border: 'none', background: 'none', color: 'var(--v-gold)', cursor: 'pointer', fontSize: '11px' }}
          >
            Accedi all'Admin VELORO (Password: ADMIN)
          </button>
        </div>
      </footer>

      {/* Admin Login Modal */}
      {loginModalOpen && (
        <Modal close={() => setLoginModalOpen(false)}>
          <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
            <LayoutDashboard size={36} color="#c5a059" style={{ margin: '0 auto 12px' }} />
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '24px', margin: '0 0 8px' }}>
              {t.adminLogin}
            </h2>
            <p style={{ fontSize: '12px', color: '#666', marginBottom: '20px' }}>
              Inserisci la password per gestire ordini, prodotti e categorie del negozio.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (adminPass.trim().toUpperCase() === 'ADMIN' || adminPass.trim() === '1234' || adminPass.trim().toLowerCase() === 'admin') {
                  setAdminActive(true);
                  setLoginModalOpen(false);
                  setAdminPass('');
                } else {
                  alert('Password errata. Utilizza la password: ADMIN');
                }
              }}
            >
              <label style={{ display: 'block', textAlign: 'left', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
                {t.password}
                <input
                  type="password"
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  placeholder="Digita: ADMIN"
                  style={{ width: '100%', padding: '12px', marginTop: '6px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '14px' }}
                  autoFocus
                />
              </label>

              <button type="submit" className="big-btn" style={{ justifyContent: 'center', width: '100%' }}>
                {t.loginBtn}
              </button>
            </form>

            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #eee' }}>
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  setAdminActive(true);
                  setLoginModalOpen(false);
                }}
                style={{ width: '100%', justifyContent: 'center', fontSize: '11px', color: '#c5a059', borderColor: '#c5a059' }}
              >
                ⚡ Entra Subito come Admin (Accesso Rapido)
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// Subcomponents

// Modal Component
function Modal({ children, close }: { children: React.ReactNode; close: () => void }) {
  return (
    <div className="modal-overlay">
      <div className="shade" onClick={close}></div>
      <div className="modal-box">
        <button
          onClick={close}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            border: 'none',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </div>
  );
}

// Product Detail View
function ProductDetailView({
  product,
  chosenSize,
  setChosenSize,
  activeImgIndex,
  setActiveImgIndex,
  currency,
  t,
  onBack,
  onAddToCart,
  onOpenSizeGuide
}: {
  product: Product;
  chosenSize: string;
  setChosenSize: (s: string) => void;
  activeImgIndex: number;
  setActiveImgIndex: (i: number) => void;
  currency: Currency;
  t: any;
  onBack: () => void;
  onAddToCart: () => void;
  onOpenSizeGuide: () => void;
}) {
  const formatPrice = (priceEur: number, targetCurr: Currency) => {
    let converted = priceEur;
    if (targetCurr === 'MAD') converted = Math.round(priceEur * 10.8);
    if (targetCurr === 'USD') converted = Math.round(priceEur * 1.08);

    const symbol = targetCurr === 'EUR' ? '€' : targetCurr === 'MAD' ? 'DH' : '$';
    return targetCurr === 'MAD' ? `${converted} ${symbol}` : `${symbol}${converted}`;
  };

  return (
    <main className="product-page">
      <button className="back-btn" onClick={onBack}>
        <ArrowLeft size={16} /> {t.backToShop}
      </button>

      <section className="product-detail-layout">
        <div className="gallery-grid">
          <div className="thumb-column">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                className={`thumb-btn ${idx === activeImgIndex ? 'active' : ''}`}
                onClick={() => setActiveImgIndex(idx)}
              >
                <img src={img} alt={`${product.name} ${idx}`} referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
          <div className="main-preview">
            <img src={product.images[activeImgIndex] || product.images[0]} alt={product.name} referrerPolicy="no-referrer" />
          </div>
        </div>

        <div className="detail-info">
          <span className="story-badge">{product.category}</span>
          <h1 className="detail-title">{product.name}</h1>
          <div className="detail-price">{formatPrice(product.price, currency)}</div>
          <p className="detail-desc">{product.description}</p>

          <dl className="spec-list">
            <div className="spec-row">
              <dt>{t.color}</dt>
              <dd>{product.color}</dd>
            </div>
            <div className="spec-row">
              <dt>{t.material}</dt>
              <dd>{product.material}</dd>
            </div>
            <div className="spec-row">
              <dt>{t.fit}</dt>
              <dd>{product.fit}</dd>
            </div>
            {product.fabricOrigin && (
              <div className="spec-row">
                <dt>{t.fabricOrigin}</dt>
                <dd>{product.fabricOrigin}</dd>
              </div>
            )}
          </dl>

          <div className="size-selector">
            <div className="size-selector-head">
              <span>{t.selectSize}</span>
              <button
                type="button"
                onClick={onOpenSizeGuide}
                style={{ border: 'none', background: 'none', color: '#c5a059', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Ruler size={13} /> {t.sizeGuide}
              </button>
            </div>
            <div className="size-pills">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  className={`size-pill ${chosenSize === s ? 'selected' : ''}`}
                  onClick={() => setChosenSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button className="big-btn" onClick={onAddToCart}>
            <span>{t.addToBag}</span>
            <ShoppingBag size={18} />
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '12px' }}>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                `Buongiorno Maison VELORO, desidero ordinarvi direttamente:\n• Capo: ${product.name}\n• Categoria: ${product.category}\n• Taglia: ${chosenSize}\n• Colore: ${product.color}\n• Prezzo: ${formatPrice(product.price, currency)}`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="whatsapp-badge"
              style={{ marginTop: 0, justifyContent: 'center', textAlign: 'center', height: '44px', fontSize: '11px' }}
            >
              <PhoneCall size={15} />
              {t.orderWhatsApp}
            </a>
            <a
              href={`mailto:orders@veloro.com?subject=${encodeURIComponent(`Ordine Direct VELORO: ${product.name}`)}&body=${encodeURIComponent(
                `Buongiorno Maison VELORO,\n\nDesidero richiedere un ordine riservato per:\n• Capo: ${product.name}\n• Categoria: ${product.category}\n• Taglia: ${chosenSize}\n• Colore: ${product.color}\n• Prezzo: ${formatPrice(product.price, currency)}\n\nVi prego di contattarmi per la conferma.`
              )}`}
              className="btn-outline"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                color: 'var(--v-black)',
                borderColor: 'var(--v-black)',
                fontSize: '11px',
                fontWeight: 700,
                textDecoration: 'none',
                height: '44px'
              }}
            >
              <Mail size={15} />
              {t.orderEmail}
            </a>
          </div>

          <div style={{ marginTop: '28px', padding: '16px', background: 'var(--v-sand)', borderLeft: '3px solid #c5a059', fontSize: '12px' }}>
            <PhoneCall size={15} style={{ display: 'inline', margin: '0 6px -2px 0' }} />
            <strong>{t.directPhoneConfirm}</strong>
          </div>
        </div>
      </section>
    </main>
  );
}

// Product Editor Modal
function ProductEditorModal({
  product,
  categories,
  setProduct,
  onUpload,
  onSave
}: {
  product: Product;
  categories: string[];
  setProduct: (p: Product | null) => void;
  onUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  onSave: (e: FormEvent) => void;
}) {
  return (
    <Modal close={() => setProduct(null)}>
      <form onSubmit={onSave}>
        <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '22px', marginBottom: '16px' }}>
          {product.id === 0 ? 'Nuovo Prodotto' : 'Modifica Creazione VELORO'}
        </h3>

        <div className="form-grid">
          <label className="full-width">
            Nome Capo *
            <input
              type="text"
              required
              value={product.name}
              onChange={(e) => setProduct({ ...product, name: e.target.value })}
            />
          </label>
          <label>
            Categoria *
            <select
              value={product.category}
              onChange={(e) => {
                if (e.target.value === '__NEW__') {
                  const name = prompt('Inserisci il nome della nuova categoria:');
                  if (name && name.trim()) {
                    setProduct({ ...product, category: name.trim() });
                  }
                } else {
                  setProduct({ ...product, category: e.target.value });
                }
              }}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
              <option value="__NEW__">+ Nuova Categoria...</option>
            </select>
          </label>
          <label>
            Prezzo in Euro (€) *
            <input
              type="number"
              required
              min={1}
              value={product.price}
              onChange={(e) => setProduct({ ...product, price: Number(e.target.value) })}
            />
          </label>
          <label>
            Colore *
            <input
              type="text"
              required
              value={product.color}
              onChange={(e) => setProduct({ ...product, color: e.target.value })}
            />
          </label>
          <label>
            Tessuto / Materiale *
            <input
              type="text"
              required
              value={product.material}
              onChange={(e) => setProduct({ ...product, material: e.target.value })}
            />
          </label>
          <label>
            Badge / Etichetta (es. Bestseller Estivo)
            <input
              value={product.badge || ''}
              onChange={(e) => setProduct({ ...product, badge: e.target.value })}
            />
          </label>
          <label>
            Taglie disponibili (separate da virgola)
            <input
              value={product.sizes.join(', ')}
              onChange={(e) =>
                setProduct({
                  ...product,
                  sizes: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                })
              }
            />
          </label>
          <label className="full-width">
            Descrizione Estesa *
            <textarea
              rows={3}
              required
              value={product.description}
              onChange={(e) => setProduct({ ...product, description: e.target.value })}
            />
          </label>

          <div className="full-width">
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Immagini Prodotto</label>
            <input type="file" multiple accept="image/*" onChange={onUpload} />
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
              {product.images.map((img, idx) => (
                <div key={idx} style={{ position: 'relative', width: '60px', height: '70px' }}>
                  <button
                    type="button"
                    onClick={() => setProduct({ ...product, images: product.images.filter((_, i) => i !== idx) })}
                    style={{
                      position: 'absolute',
                      top: 2,
                      right: 2,
                      background: '#d32f2f',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      width: '20px',
                      height: '20px',
                      cursor: 'pointer'
                    }}
                  >
                    ×
                  </button>
                  <img src={img} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <button type="submit" className="big-btn" style={{ marginTop: '20px' }}>
          Salva Prodotto
        </button>
      </form>
    </Modal>
  );
}

// Admin Dashboard Component
function AdminDashboard({
  products,
  orders,
  categories,
  tab,
  setTab,
  logout,
  onEditProduct,
  onAddProduct,
  onDeleteProduct,
  onToggleStatus,
  onUpdateOrderStatus,
  onDeleteOrder,
  onAddCategory,
  onDeleteCategory,
  editorModal
}: {
  products: Product[];
  orders: Order[];
  categories: string[];
  tab: 'overview' | 'orders' | 'customers' | 'products' | 'categories';
  setTab: (t: 'overview' | 'orders' | 'customers' | 'products' | 'categories') => void;
  logout: () => void;
  onEditProduct: (p: Product) => void;
  onAddProduct: () => void;
  onDeleteProduct: (id: number) => void;
  onToggleStatus: (id: number) => void;
  onUpdateOrderStatus: (id: string, s: Order['status']) => void;
  onDeleteOrder: (id: string) => void;
  onAddCategory: (name: string) => void;
  onDeleteCategory: (name: string) => void;
  editorModal: React.ReactNode;
}) {
  const [newCatInput, setNewCatInput] = useState('');
  const [adminProductQuery, setAdminProductQuery] = useState('');

  const totalRevenueEur = orders.reduce((acc, o) => acc + o.total, 0);

  const filteredAdminProducts = useMemo(() => {
    if (!adminProductQuery.trim()) return products;
    const q = adminProductQuery.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q)
    );
  }, [products, adminProductQuery]);

  const uniqueCustomers = useMemo(() => {
    const map = new Map<string, { customer: Customer; ordersCount: number; totalSpent: number }>();
    orders.forEach((o) => {
      const key = o.customer.phone || o.customer.email || o.customer.name;
      if (!map.has(key)) {
        map.set(key, { customer: o.customer, ordersCount: 1, totalSpent: o.total });
      } else {
        const existing = map.get(key)!;
        existing.ordersCount += 1;
        existing.totalSpent += o.total;
      }
    });
    return Array.from(map.values());
  }, [orders]);

  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <h2>VELORO ADMIN</h2>
          <span style={{ fontSize: '10px', color: '#c5a059', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Pannello di Controllo
          </span>
        </div>

        <button className={tab === 'overview' ? 'active' : ''} onClick={() => setTab('overview')}>
          <LayoutDashboard size={18} /> Panoramica
        </button>
        <button className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>
          <Package size={18} /> Gestione Ordini ({orders.length})
        </button>
        <button className={tab === 'customers' ? 'active' : ''} onClick={() => setTab('customers')}>
          <Users size={18} /> Registro Clienti ({uniqueCustomers.length})
        </button>
        <button className={tab === 'products' ? 'active' : ''} onClick={() => setTab('products')}>
          <ShoppingBag size={18} /> Catalogo Prodotti ({products.length})
        </button>
        <button className={tab === 'categories' ? 'active' : ''} onClick={() => setTab('categories')}>
          <Folder size={18} /> Categorie ({categories.length})
        </button>

        <button onClick={logout} style={{ marginTop: 'auto', color: '#e57373' }}>
          <LogOut size={18} /> Esci dall'Admin
        </button>
      </aside>

      <main className="admin-main">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span className="story-badge">PANNELLO RISERVATO ADMIN</span>
            <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '32px', margin: '4px 0' }}>
              {tab === 'overview' && 'Dashboard VELORO'}
              {tab === 'orders' && 'Gestione Ordini & Spedizioni'}
              {tab === 'customers' && 'Registro Clienti VIP'}
              {tab === 'products' && 'Catalogo Polo & Completini'}
              {tab === 'categories' && 'Gestione Categorie'}
            </h1>
          </div>
          {tab === 'products' && (
            <button className="btn-primary" onClick={onAddProduct}>
              <Plus size={16} /> Aggiungi Nuovo Prodotto
            </button>
          )}
        </div>

        {tab === 'overview' && (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <span>Totale Ordini Ricevuti</span>
                <strong>{orders.length}</strong>
              </div>
              <div className="stat-card">
                <span>Fatturato Stimato</span>
                <strong>€{totalRevenueEur.toLocaleString()}</strong>
              </div>
              <div className="stat-card">
                <span>Clienti Unici</span>
                <strong>{uniqueCustomers.length}</strong>
              </div>
              <div className="stat-card">
                <span>Prodotti in Catalogo</span>
                <strong>{products.length}</strong>
              </div>
            </div>

            <AdminOrdersTable orders={orders} onUpdateOrderStatus={onUpdateOrderStatus} onDeleteOrder={onDeleteOrder} />
          </>
        )}

        {tab === 'orders' && (
          <AdminOrdersTable orders={orders} onUpdateOrderStatus={onUpdateOrderStatus} onDeleteOrder={onDeleteOrder} />
        )}

        {tab === 'customers' && (
          <div>
            <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '20px', marginBottom: '16px' }}>Clienti Registrati ({uniqueCustomers.length})</h3>
            {uniqueCustomers.length === 0 ? (
              <p style={{ color: '#888' }}>Nessun cliente nel registro al momento.</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Contatti Diretti</th>
                    <th>Indirizzo & Città</th>
                    <th>Ordini</th>
                    <th>Totale Speso</th>
                  </tr>
                </thead>
                <tbody>
                  {uniqueCustomers.map((c, idx) => (
                    <tr key={idx}>
                      <td>
                        <strong>{c.customer.name}</strong>
                      </td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '12px' }}>
                          <a
                            href={`https://wa.me/${c.customer.phone.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noreferrer"
                            style={{ color: '#25d366', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                          >
                            <PhoneCall size={13} /> {c.customer.phone}
                          </a>
                          {c.customer.email && (
                            <a
                              href={`mailto:${c.customer.email}`}
                              style={{ color: '#c5a059', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                            >
                              <Mail size={13} /> {c.customer.email}
                            </a>
                          )}
                        </div>
                      </td>
                      <td>
                        {c.customer.address}, {c.customer.city}
                      </td>
                      <td>
                        <strong>{c.ordersCount}</strong> ordini
                      </td>
                      <td>
                        <strong style={{ color: '#c5a059' }}>€{c.totalSpent.toLocaleString()}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === 'products' && (
          <>
            <div style={{ marginBottom: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
                <input
                  type="text"
                  placeholder="Cerca per nome, categoria o colore..."
                  value={adminProductQuery}
                  onChange={(e) => setAdminProductQuery(e.target.value)}
                  style={{
                    width: '100%',
                    background: '#1a1a1a',
                    border: '1px solid #333',
                    color: '#fff',
                    padding: '8px 12px 8px 36px',
                    borderRadius: '4px',
                    fontSize: '13px'
                  }}
                />
                <Search size={16} style={{ position: 'absolute', left: 10, top: 10, color: '#888' }} />
              </div>
            </div>

            <table className="admin-table">
              <thead>
                <tr>
                  <th>Capo VELORO</th>
                  <th>Categoria</th>
                  <th>Prezzo (€)</th>
                  <th>Stato</th>
                  <th>Azioni</th>
                </tr>
              </thead>
              <tbody>
                {filteredAdminProducts.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <img src={p.images[0]} alt={p.name} style={{ width: '45px', height: '55px', objectFit: 'cover' }} />
                        <div>
                          <strong>{p.name}</strong>
                          <div style={{ fontSize: '10px', color: '#888' }}>{p.color}</div>
                        </div>
                      </div>
                    </td>
                    <td>{p.category}</td>
                    <td>€{p.price}</td>
                    <td>
                      <button
                        onClick={() => onToggleStatus(p.id)}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '20px',
                          border: 'none',
                          background: p.published ? '#2e7d32' : '#757575',
                          color: 'white',
                          fontSize: '10px',
                          cursor: 'pointer'
                        }}
                      >
                        {p.published ? 'Online' : 'Bozza'}
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={() => onEditProduct(p)} style={{ border: '1px solid #555', background: '#222', color: '#fff', padding: '6px', borderRadius: '4px', cursor: 'pointer' }}>
                          <Edit3 size={14} />
                        </button>
                        <button onClick={() => onDeleteProduct(p.id)} style={{ border: '1px solid #555', background: '#222', color: '#f44336', padding: '6px', borderRadius: '4px', cursor: 'pointer' }}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {tab === 'categories' && (
          <div>
            <div style={{ background: '#181818', padding: '20px', border: '1px solid #333', marginBottom: '24px', borderRadius: '4px' }}>
              <h4 style={{ fontFamily: 'Cinzel, serif', color: '#c5a059', marginBottom: '12px' }}>Crea Nuova Categoria</h4>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newCatInput.trim()) {
                    onAddCategory(newCatInput.trim());
                    setNewCatInput('');
                  }
                }}
                style={{ display: 'flex', gap: '12px' }}
              >
                <input
                  type="text"
                  placeholder="Es. Polo a Manica Lunga, Bermudini, Set Seta..."
                  value={newCatInput}
                  onChange={(e) => setNewCatInput(e.target.value)}
                  style={{ flex: 1, background: '#111', border: '1px solid #444', color: '#fff', padding: '10px', borderRadius: '4px' }}
                  required
                />
                <button type="submit" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <FolderPlus size={16} /> Aggiungi Categoria
                </button>
              </form>
            </div>

            <table className="admin-table">
              <thead>
                <tr>
                  <th>Nome Categoria</th>
                  <th>Prodotti Collegati</th>
                  <th>Azioni</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => {
                  const count = products.filter((p) => p.category === cat).length;
                  return (
                    <tr key={cat}>
                      <td>
                        <strong style={{ fontSize: '15px' }}>{cat}</strong>
                      </td>
                      <td>{count} capi in catalogo</td>
                      <td>
                        <button
                          onClick={() => onDeleteCategory(cat)}
                          style={{ border: '1px solid #d32f2f', background: 'transparent', color: '#f44336', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}
                        >
                          <Trash2 size={14} /> Elimina Categoria
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {editorModal}
    </div>
  );
}

// Admin Orders Table
function AdminOrdersTable({
  orders,
  onUpdateOrderStatus,
  onDeleteOrder
}: {
  orders: Order[];
  onUpdateOrderStatus: (id: string, status: Order['status']) => void;
  onDeleteOrder: (id: string) => void;
}) {
  return (
    <div style={{ marginTop: '20px' }}>
      <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '20px', marginBottom: '16px' }}>Registro Ordini Ricevuti</h3>
      {orders.length === 0 ? (
        <p style={{ color: '#888' }}>Nessun ordine ricevuto al momento.</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID Ordine</th>
              <th>Cliente & Contatti</th>
              <th>Articoli Ordinati</th>
              <th>Totale</th>
              <th>Stato Ordine</th>
              <th>Azioni</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>
                  <strong style={{ color: '#c5a059' }}>{o.id}</strong>
                  <div style={{ fontSize: '10px', color: '#888' }}>{new Date(o.date).toLocaleDateString()}</div>
                  {o.isGiftBox && <div style={{ fontSize: '10px', color: '#4caf50' }}>🎁 Confezione Regalo</div>}
                </td>
                <td>
                  <strong>{o.customer.name}</strong>
                  <div style={{ fontSize: '11px', color: '#25d366', margin: '2px 0' }}>
                    <a
                      href={`https://wa.me/${o.customer.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: '#25d366', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                    >
                      <PhoneCall size={12} /> {o.customer.phone}
                    </a>
                  </div>
                  {o.customer.email && (
                    <div style={{ fontSize: '10px' }}>
                      <a href={`mailto:${o.customer.email}`} style={{ color: '#888', textDecoration: 'none' }}>
                        {o.customer.email}
                      </a>
                    </div>
                  )}
                  <div style={{ fontSize: '10px', color: '#aaa', marginTop: '2px' }}>{o.customer.city}</div>
                </td>
                <td>
                  {o.items.map((item, idx) => (
                    <div key={idx} style={{ fontSize: '11px', marginBottom: '3px' }}>
                      • {item.quantity}x {item.productName} ({item.size})
                    </div>
                  ))}
                </td>
                <td>
                  <strong>€{o.total}</strong>
                </td>
                <td>
                  <select
                    value={o.status}
                    onChange={(e) => onUpdateOrderStatus(o.id, e.target.value as Order['status'])}
                    style={{ background: '#111', color: '#c5a059', border: '1px solid #444', padding: '6px', borderRadius: '4px' }}
                  >
                    <option value="Nuovo">Nuovo</option>
                    <option value="Da chiamare">Da chiamare</option>
                    <option value="In lavorazione">In lavorazione</option>
                    <option value="Spedito">Spedito</option>
                    <option value="Annullato">Annullato</option>
                  </select>
                </td>
                <td>
                  <button
                    onClick={() => onDeleteOrder(o.id)}
                    style={{ border: '1px solid #555', background: '#222', color: '#f44336', padding: '6px', borderRadius: '4px', cursor: 'pointer' }}
                    title="Elimina Ordine"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
