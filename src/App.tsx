import { useState, useReducer, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Plus, 
  Minus, 
  ShoppingCart, 
  Trash2, 
  ArrowRight, 
  CheckCircle2, 
  MapPin, 
  Store, 
  CreditCard, 
  Banknote, 
  Wallet,
  MessageCircle
} from 'lucide-react';
import { Screen, Product, Category, CartItem, CheckoutData } from './types';
import { CATEGORIES, PRODUCTS, LOGO_URL } from './constants';

// --- Cart Reducer ---
type CartAction = 
  | { type: 'ADD_ITEM'; product: Product }
  | { type: 'REMOVE_ITEM'; productId: string }
  | { type: 'UPDATE_QUANTITY'; productId: string; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_DEMO' };

const cartReducer = (state: CartItem[], action: CartAction): CartItem[] => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.find(item => item.id === action.product.id);
      if (existing) {
        return state.map(item => 
          item.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...state, { ...action.product, quantity: 1 }];
    }
    case 'REMOVE_ITEM':
      return state.filter(item => item.id !== action.productId);
    case 'UPDATE_QUANTITY':
      if (action.quantity <= 0) return state.filter(item => item.id !== action.productId);
      return state.map(item => 
        item.id === action.productId ? { ...item, quantity: action.quantity } : item
      );
    case 'CLEAR_CART':
      return [];
    case 'LOAD_DEMO':
      return [
        { ...PRODUCTS.find(p => p.id === 'c4')!, quantity: 1 }, // Latte
        { ...PRODUCTS.find(p => p.id === 'd2')!, quantity: 1 }, // Tentación
      ];
    default:
      return state;
  }
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('HOME');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [checkoutData, setCheckoutData] = useState<CheckoutData>({
    type: 'PICKUP',
    name: '',
    whatsapp: '',
    isUnstaStudent: false,
    paymentMethod: 'MERCADOPAGO'
  });
  const [isConfirming, setIsConfirming] = useState(false);

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const unstaDiscount = checkoutData.isUnstaStudent ? cartTotal * 0.15 : 0;
  const finalTotal = cartTotal - unstaDiscount;

  // --- Handlers ---
  const navigateTo = (newScreen: Screen) => {
    window.scrollTo(0, 0);
    setScreen(newScreen);
  };

  const loadDemo = () => {
    dispatch({ type: 'LOAD_DEMO' });
    setCheckoutData({
      ...checkoutData,
      name: 'Valentina Rojas',
      isUnstaStudent: true,
      type: 'PICKUP'
    });
    navigateTo('CART');
  };

  const handleConfirmOrder = () => {
    setIsConfirming(true);
    setTimeout(() => {
      setIsConfirming(false);
      navigateTo('CONFIRMATION');
    }, 2000);
  };

  // --- Components ---

  const Header = ({ title, showBack = true, onBack = () => navigateTo('CATEGORIES') }: { title: string, showBack?: boolean, onBack?: () => void }) => (
    <header className="sticky top-0 z-50 bg-brand-bg/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-black/5">
      <div className="flex items-center gap-3">
        {showBack && (
          <button onClick={onBack} className="p-2 -ml-2 hover:bg-black/5 rounded-full transition-colors">
            <ChevronLeft size={24} className="text-brand-primary" />
          </button>
        )}
        <img src={LOGO_URL} alt="Logo" className="h-10 w-auto object-contain drop-shadow-sm" />
        <h1 className="font-display font-bold text-lg text-brand-primary">{title}</h1>
      </div>
      {cart.length > 0 && screen !== 'CART' && screen !== 'CHECKOUT' && screen !== 'CONFIRMATION' && (
        <button onClick={() => navigateTo('CART')} className="relative p-2 bg-brand-primary rounded-full text-white shadow-lg">
          <ShoppingCart size={20} />
          <span className="absolute -top-1 -right-1 bg-brand-green text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-brand-bg">
            {cart.reduce((s, i) => s + i.quantity, 0)}
          </span>
        </button>
      )}
    </header>
  );

  const FloatingCart = () => {
    if (cart.length === 0 || ['CART', 'CHECKOUT', 'CONFIRMATION', 'HOME'].includes(screen)) return null;
    return (
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-[382px] z-50"
      >
        <button 
          onClick={() => navigateTo('CART')}
          className="w-full bg-brand-primary text-white p-4 rounded-2xl shadow-2xl flex items-center justify-between group active:scale-95 transition-transform"
        >
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <ShoppingCart size={20} />
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase tracking-widest opacity-70 font-bold">Tu pedido</p>
              <p className="font-bold">{cart.reduce((s, i) => s + i.quantity, 0)} items</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <p className="font-display text-xl font-bold">${cartTotal.toLocaleString()}</p>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </button>
      </motion.div>
    );
  };

  return (
    <div className="iphone-container">
      <AnimatePresence mode="wait">
        {/* --- HOME SCREEN --- */}
        {screen === 'HOME' && (
          <motion.div 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 w-full h-[100dvh] flex flex-col bg-brand-bg overflow-hidden"
          >
            <div className="relative h-[40dvh] w-full shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1623334044303-241021148842?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Croissants" 
                className="w-full h-full object-cover"
              />
              {/* Zigzag SVG Divider */}
              <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute -bottom-1 w-full h-8 text-brand-bg fill-current">
                <path d="M0,20 L0,10 L20,20 L50,0 L80,20 L100,10 L100,20 Z" />
              </svg>
            </div>

            <div className="flex-1 flex flex-col items-center text-center px-6 pt-4 pb-6 overflow-hidden">
              <motion.img 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                src={LOGO_URL} 
                alt="Logo" 
                className="h-20 w-auto object-contain mb-3 shrink-0 drop-shadow-sm"
              />
              <motion.h2 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="font-serif text-3xl sm:text-4xl text-brand-text leading-tight shrink-0"
              >
                Deliciosamente <span className="text-[#F28C38]">Horneado</span><br />
                Entregado Fresco
              </motion.h2>
              
            

              <div className="mt-auto flex flex-col items-center w-full gap-4 pt-4 shrink-0">
                <motion.button 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  onClick={() => navigateTo('CATEGORIES')}
                  className="bg-[#F28C38] text-white font-bold text-lg py-4 px-12 rounded-full shadow-lg shadow-[#F28C38]/30 active:scale-95 transition-transform w-full max-w-[280px]"
                >
                  Ver Menú
                </motion.button>

                <button 
                  onClick={loadDemo}
                  className="text-brand-muted/40 text-xs underline pb-2"
                >
                  Modo Demo (Pre-cargar pedido)
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* --- CATEGORIES SCREEN --- */}
        {screen === 'CATEGORIES' && (
          <motion.div 
            key="categories"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="pb-32"
          >
            <Header title="Mariano Sosa" showBack={true} onBack={() => navigateTo('HOME')} />
            
            <div className="px-6 pt-6">
              <h3 className="font-display text-2xl font-bold text-brand-primary mb-6">Nuestras Categorías</h3>
              <div className="grid grid-cols-2 gap-4">
                {CATEGORIES.map((cat, idx) => {
                  const hasProducts = PRODUCTS.some(p => p.categoryId === cat.id);
                  return (
                    <motion.button
                      key={cat.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => {
                        if (hasProducts) {
                          setSelectedCategory(cat);
                          navigateTo('PRODUCTS');
                        }
                      }}
                      className={`${hasProducts ? cat.bgColor : 'bg-black/5 opacity-75'} p-5 rounded-[24px] text-left flex flex-col gap-3 shadow-sm border border-black/5 ${hasProducts ? 'active:scale-95 transition-transform' : 'cursor-not-allowed'}`}
                    >
                      <span className={`text-4xl ${!hasProducts ? 'grayscale opacity-50' : ''}`}>{cat.icon}</span>
                      <div>
                        <p className={`font-bold leading-tight ${hasProducts ? 'text-brand-text' : 'text-brand-muted'}`}>{cat.name}</p>
                        <p className={`text-xs mt-1 font-bold ${hasProducts ? 'text-brand-muted' : 'text-red-400/80'}`}>
                          {hasProducts ? `${cat.itemCount} items` : 'Sin stock'}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* --- PRODUCTS SCREEN --- */}
        {screen === 'PRODUCTS' && selectedCategory && (
          <motion.div 
            key="products"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="pb-32"
          >
            <Header title={selectedCategory.name} />
            
            <div className="px-6 pt-6 space-y-4">
              {PRODUCTS.filter(p => p.categoryId === selectedCategory.id).map((product, idx) => {
                const cartItem = cart.find(item => item.id === product.id);
                return (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-white p-4 rounded-2xl shadow-sm flex gap-4 border border-black/5"
                  >
                    <div className="flex-1">
                      <h4 className="font-bold text-brand-text">{product.name}</h4>
                      <p className="text-xs text-brand-muted mt-1 line-clamp-2">{product.description}</p>
                      <p className="font-display text-lg font-bold text-brand-primary mt-2">${product.price.toLocaleString()}</p>
                    </div>
                    <div className="relative">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-20 h-20 rounded-xl object-cover"
                      />
                      <div className="absolute -bottom-2 -right-2">
                        {cartItem ? (
                          <div className="bg-brand-primary text-white rounded-full flex items-center gap-2 p-1 shadow-lg">
                            <button 
                              onClick={() => dispatch({ type: 'UPDATE_QUANTITY', productId: product.id, quantity: cartItem.quantity - 1 })}
                              className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="font-bold text-sm min-w-[12px] text-center">{cartItem.quantity}</span>
                            <button 
                              onClick={() => dispatch({ type: 'UPDATE_QUANTITY', productId: product.id, quantity: cartItem.quantity + 1 })}
                              className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        ) : (
                          <button 
                            onClick={() => dispatch({ type: 'ADD_ITEM', product })}
                            className="w-10 h-10 bg-brand-primary text-white rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform"
                          >
                            <Plus size={20} />
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* --- CART SCREEN --- */}
        {screen === 'CART' && (
          <motion.div 
            key="cart"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 w-full flex flex-col"
          >
            <Header title="Tu pedido" onBack={() => navigateTo('CATEGORIES')} />
            
            <div className="flex-1 px-6 pt-6 space-y-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full py-20 text-center">
                  <div className="bg-brand-blue/20 p-8 rounded-full mb-6">
                    <ShoppingCart size={48} className="text-brand-blue" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-brand-primary">Tu carrito está vacío</h3>
                  <p className="text-brand-muted mt-2">¡Agregá algo rico para empezar!</p>
                  <button 
                    onClick={() => navigateTo('CATEGORIES')}
                    className="mt-8 bg-brand-primary text-white px-8 py-4 rounded-2xl font-bold"
                  >
                    Ver menú
                  </button>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4 border border-black/5">
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
                      <div className="flex-1">
                        <h4 className="font-bold text-sm">{item.name}</h4>
                        <p className="text-xs text-brand-muted">${item.price.toLocaleString()}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <button 
                            onClick={() => dispatch({ type: 'UPDATE_QUANTITY', productId: item.id, quantity: item.quantity - 1 })}
                            className="w-8 h-8 border border-brand-secondary text-brand-primary rounded-full flex items-center justify-center"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="font-bold text-sm">{item.quantity}</span>
                          <button 
                            onClick={() => dispatch({ type: 'UPDATE_QUANTITY', productId: item.id, quantity: item.quantity + 1 })}
                            className="w-8 h-8 border border-brand-secondary text-brand-primary rounded-full flex items-center justify-center"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-display font-bold text-brand-primary">${(item.price * item.quantity).toLocaleString()}</p>
                        <button 
                          onClick={() => dispatch({ type: 'REMOVE_ITEM', productId: item.id })}
                          className="mt-2 text-red-400 p-2"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="bg-white p-8 rounded-t-[32px] shadow-[0_-8px_30px_rgba(0,0,0,0.05)] space-y-4">
                <div className="flex justify-between text-brand-muted">
                  <span>Subtotal</span>
                  <span>${cartTotal.toLocaleString()}</span>
                </div>
                {checkoutData.isUnstaStudent && (
                  <div className="flex justify-between text-brand-green font-medium">
                    <span className="flex items-center gap-1"><CheckCircle2 size={14} /> Descuento UNSTA (15%)</span>
                    <span>-${unstaDiscount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between items-end pt-2">
                  <span className="font-bold">Total</span>
                  <span className="font-display text-3xl font-bold text-brand-primary">${finalTotal.toLocaleString()}</span>
                </div>
                <button 
                  onClick={() => navigateTo('CHECKOUT')}
                  className="w-full h-[60px] bg-brand-primary text-white rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-transform mt-4"
                >
                  Continuar con el pedido
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* --- CHECKOUT SCREEN --- */}
        {screen === 'CHECKOUT' && (
          <motion.div 
            key="checkout"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="pb-12"
          >
            <Header title="Finalizar pedido" onBack={() => setCheckoutStep(prev => prev > 1 ? prev - 1 : 1)} />
            
            {/* Progress Bar */}
            <div className="px-8 pt-6">
              <div className="flex justify-between items-center mb-8">
                {[1, 2, 3, 4, 5].map((step) => (
                  <div key={step} className="flex items-center flex-1 last:flex-none">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                      checkoutStep >= step ? 'bg-brand-primary text-white' : 'bg-brand-secondary/20 text-brand-muted'
                    }`}>
                      {checkoutStep > step ? <CheckCircle2 size={16} /> : step}
                    </div>
                    {step < 5 && (
                      <div className={`h-1 flex-1 mx-2 rounded-full transition-colors ${
                        checkoutStep > step ? 'bg-brand-primary' : 'bg-brand-secondary/20'
                      }`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Step 1: Tipo de pedido */}
              {checkoutStep === 1 && (
                <div className="space-y-6 fade-slide-up">
                  <h3 className="font-display text-2xl font-bold text-brand-primary">¿Cómo querés recibirlo?</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <button 
                      onClick={() => { setCheckoutData({ ...checkoutData, type: 'DELIVERY' }); setCheckoutStep(2); }}
                      className={`p-6 rounded-3xl border-2 text-left flex items-center gap-6 transition-all ${
                        checkoutData.type === 'DELIVERY' ? 'border-brand-primary bg-brand-primary/5' : 'border-black/5 bg-white'
                      }`}
                    >
                      <div className="bg-brand-blue/20 p-4 rounded-2xl text-brand-blue">
                        <MapPin size={32} />
                      </div>
                      <div>
                        <p className="font-bold text-lg">Delivery</p>
                        <p className="text-sm text-brand-muted">Te lo llevamos a casa</p>
                      </div>
                    </button>
                    <button 
                      onClick={() => { setCheckoutData({ ...checkoutData, type: 'PICKUP' }); setCheckoutStep(2); }}
                      className={`p-6 rounded-3xl border-2 text-left flex items-center gap-6 transition-all ${
                        checkoutData.type === 'PICKUP' ? 'border-brand-primary bg-brand-primary/5' : 'border-black/5 bg-white'
                      }`}
                    >
                      <div className="bg-brand-green/20 p-4 rounded-2xl text-brand-green">
                        <Store size={32} />
                      </div>
                      <div>
                        <p className="font-bold text-lg">Retiro en local</p>
                        <p className="text-sm text-brand-muted">Lo retirás vos por el local</p>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Tus datos */}
              {checkoutStep === 2 && (
                <div className="space-y-6 fade-slide-up">
                  <h3 className="font-display text-2xl font-bold text-brand-primary">Tus datos</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-brand-muted uppercase tracking-wider ml-2">Nombre completo</label>
                      <input 
                        type="text" 
                        value={checkoutData.name}
                        onChange={(e) => setCheckoutData({ ...checkoutData, name: e.target.value })}
                        placeholder="Ej: Valentina Rojas"
                        className="w-full h-[56px] px-6 rounded-2xl bg-white border border-black/5 focus:border-brand-primary outline-none transition-colors mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-brand-muted uppercase tracking-wider ml-2">WhatsApp</label>
                      <input 
                        type="tel" 
                        value={checkoutData.whatsapp}
                        onChange={(e) => setCheckoutData({ ...checkoutData, whatsapp: e.target.value })}
                        placeholder="Ej: 381 1234567"
                        className="w-full h-[56px] px-6 rounded-2xl bg-white border border-black/5 focus:border-brand-primary outline-none transition-colors mt-1"
                      />
                    </div>
                    {checkoutData.type === 'DELIVERY' && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                      >
                        <label className="text-xs font-bold text-brand-muted uppercase tracking-wider ml-2">Dirección de entrega</label>
                        <input 
                          type="text" 
                          value={checkoutData.address}
                          onChange={(e) => setCheckoutData({ ...checkoutData, address: e.target.value })}
                          placeholder="Ej: Av. Mate de Luna 1234"
                          className="w-full h-[56px] px-6 rounded-2xl bg-white border border-black/5 focus:border-brand-primary outline-none transition-colors mt-1"
                        />
                      </motion.div>
                    )}
                  </div>
                  <button 
                    disabled={!checkoutData.name || !checkoutData.whatsapp}
                    onClick={() => setCheckoutStep(3)}
                    className="w-full h-[60px] bg-brand-primary text-white rounded-2xl font-bold disabled:opacity-50"
                  >
                    Siguiente
                  </button>
                </div>
              )}

              {/* Step 3: Descuento UNSTA */}
              {checkoutStep === 3 && (
                <div className="space-y-6 fade-slide-up">
                  <h3 className="font-display text-2xl font-bold text-brand-primary">Beneficios</h3>
                  <div className="bg-brand-green/10 p-6 rounded-[32px] border border-brand-green/20">
                    <div className="flex items-start gap-4">
                      <div className="bg-brand-green text-white p-3 rounded-2xl">
                        <Wallet size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-brand-primary">¿Sos alumno de la UNSTA?</h4>
                        <p className="text-sm text-brand-muted mt-1">Presentá tu mail institucional y obtenés 15% de descuento</p>
                      </div>
                    </div>
                    
                    <div className="mt-6 flex items-center justify-between bg-white p-4 rounded-2xl border border-black/5">
                      <span className="font-bold text-brand-text">Soy alumno UNSTA</span>
                      <button 
                        onClick={() => setCheckoutData({ ...checkoutData, isUnstaStudent: !checkoutData.isUnstaStudent })}
                        className={`w-12 h-6 rounded-full transition-colors relative ${checkoutData.isUnstaStudent ? 'bg-brand-green' : 'bg-brand-secondary/30'}`}
                      >
                        <motion.div 
                          animate={{ x: checkoutData.isUnstaStudent ? 24 : 4 }}
                          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                        />
                      </button>
                    </div>

                    {checkoutData.isUnstaStudent && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="mt-4 space-y-3"
                      >
                        <input 
                          type="email" 
                          placeholder="tu.nombre@unsta.edu.ar"
                          className="w-full h-[52px] px-6 rounded-2xl bg-white border border-brand-green/30 outline-none"
                        />
                        <div className="bg-brand-green/20 p-3 rounded-xl flex items-center gap-2 text-brand-green text-sm font-bold">
                          <CheckCircle2 size={16} />
                          ¡Descuento del 15% aplicado!
                        </div>
                      </motion.div>
                    )}
                  </div>
                  <button 
                    onClick={() => setCheckoutStep(4)}
                    className="w-full h-[60px] bg-brand-primary text-white rounded-2xl font-bold"
                  >
                    Continuar
                  </button>
                </div>
              )}

              {/* Step 4: Método de pago */}
              {checkoutStep === 4 && (
                <div className="space-y-6 fade-slide-up">
                  <h3 className="font-display text-2xl font-bold text-brand-primary">Método de pago</h3>
                  <div className="space-y-3">
                    <button 
                      onClick={() => setCheckoutData({ ...checkoutData, paymentMethod: 'MERCADOPAGO' })}
                      className={`w-full p-5 rounded-3xl border-2 text-left flex items-center justify-between transition-all ${
                        checkoutData.paymentMethod === 'MERCADOPAGO' ? 'border-brand-primary bg-brand-primary/5' : 'border-black/5 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="bg-blue-500/10 p-3 rounded-xl text-blue-500">
                          <CreditCard size={24} />
                        </div>
                        <div>
                          <p className="font-bold">MercadoPago</p>
                          <p className="text-xs text-brand-muted">Tarjeta de crédito/débito</p>
                        </div>
                      </div>
                      <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">RECOMENDADO</span>
                    </button>

                    <button 
                      onClick={() => setCheckoutData({ ...checkoutData, paymentMethod: 'TRANSFER' })}
                      className={`w-full p-5 rounded-3xl border-2 text-left flex items-center gap-4 transition-all ${
                        checkoutData.paymentMethod === 'TRANSFER' ? 'border-brand-primary bg-brand-primary/5' : 'border-black/5 bg-white'
                      }`}
                    >
                      <div className="bg-brand-secondary/20 p-3 rounded-xl text-brand-primary">
                        <Wallet size={24} />
                      </div>
                      <div>
                        <p className="font-bold">Transferencia</p>
                        <p className="text-xs text-brand-muted">CBU / Alias</p>
                      </div>
                    </button>

                    {checkoutData.type === 'PICKUP' && (
                      <button 
                        onClick={() => setCheckoutData({ ...checkoutData, paymentMethod: 'CASH' })}
                        className={`w-full p-5 rounded-3xl border-2 text-left flex items-center gap-4 transition-all ${
                          checkoutData.paymentMethod === 'CASH' ? 'border-brand-primary bg-brand-primary/5' : 'border-black/5 bg-white'
                        }`}
                      >
                        <div className="bg-brand-green/20 p-3 rounded-xl text-brand-green">
                          <Banknote size={24} />
                        </div>
                        <div>
                          <p className="font-bold">Efectivo en local</p>
                          <p className="text-xs text-brand-muted">Pagá al retirar</p>
                        </div>
                      </button>
                    )}
                  </div>

                  {checkoutData.paymentMethod === 'MERCADOPAGO' && (
                    <div className="bg-[#009EE3]/10 p-4 rounded-2xl border border-[#009EE3]/20 text-center">
                      <button className="bg-[#009EE3] text-white w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2">
                        Pagar con MercadoPago
                      </button>
                      <p className="text-[10px] text-[#009EE3] mt-2 font-bold">Transacción segura</p>
                    </div>
                  )}

                  {checkoutData.paymentMethod === 'TRANSFER' && (
                    <div className="bg-brand-bg p-5 rounded-2xl border border-brand-secondary/30 space-y-2">
                      <p className="text-xs font-bold text-brand-muted uppercase">Datos de transferencia</p>
                      <p className="text-sm font-bold">Alias: <span className="text-brand-primary">mariano.sosa.cakes</span></p>
                      <p className="text-sm font-bold">CBU: <span className="text-brand-primary">0000003100012345678901</span></p>
                    </div>
                  )}

                  <button 
                    onClick={() => setCheckoutStep(5)}
                    className="w-full h-[60px] bg-brand-primary text-white rounded-2xl font-bold"
                  >
                    Revisar pedido
                  </button>
                </div>
              )}

              {/* Step 5: Revisar y confirmar */}
              {checkoutStep === 5 && (
                <div className="space-y-6 fade-slide-up">
                  <h3 className="font-display text-2xl font-bold text-brand-primary">Resumen final</h3>
                  
                  <div className="bg-white p-6 rounded-[32px] shadow-sm border border-black/5 space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-black/5">
                      <div className="flex items-center gap-3">
                        {checkoutData.type === 'DELIVERY' ? <MapPin size={20} className="text-brand-blue" /> : <Store size={20} className="text-brand-green" />}
                        <span className="font-bold">{checkoutData.type === 'DELIVERY' ? 'Delivery' : 'Retiro en local'}</span>
                      </div>
                      <button onClick={() => setCheckoutStep(1)} className="text-xs font-bold text-brand-primary underline">Editar</button>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm"><span className="text-brand-muted">Cliente:</span> <span className="font-bold">{checkoutData.name}</span></p>
                      <p className="text-sm"><span className="text-brand-muted">WhatsApp:</span> <span className="font-bold">{checkoutData.whatsapp}</span></p>
                      {checkoutData.address && <p className="text-sm"><span className="text-brand-muted">Dirección:</span> <span className="font-bold">{checkoutData.address}</span></p>}
                    </div>

                    <div className="pt-4 border-t border-black/5 space-y-2">
                      {cart.map(item => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span>{item.quantity}x {item.name}</span>
                          <span className="font-bold">${(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-black/5 space-y-2">
                      <div className="flex justify-between text-sm text-brand-muted">
                        <span>Subtotal</span>
                        <span>${cartTotal.toLocaleString()}</span>
                      </div>
                      {checkoutData.isUnstaStudent && (
                        <div className="flex justify-between text-sm text-brand-green font-bold">
                          <span>Descuento UNSTA</span>
                          <span>-${unstaDiscount.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="flex justify-between items-end pt-2">
                        <span className="font-bold">Total a pagar</span>
                        <span className="font-display text-2xl font-bold text-brand-primary">${finalTotal.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    disabled={isConfirming}
                    onClick={handleConfirmOrder}
                    className="w-full h-[60px] bg-brand-primary text-white rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-3 active:scale-95 transition-transform"
                  >
                    {isConfirming ? (
                      <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>Confirmar pedido <ArrowRight size={20} /></>
                    )}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* --- CONFIRMATION SCREEN --- */}
        {screen === 'CONFIRMATION' && (
          <motion.div 
            key="confirmation"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 w-full flex flex-col items-center justify-center px-8 text-center"
          >
            <div className="checkmark-wrapper mb-8">
              <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
                <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
              </svg>
            </div>

            <h2 className="font-display text-3xl font-bold text-brand-primary">¡Pedido confirmado! 🎉</h2>
            <p className="text-brand-muted mt-4 font-medium">
              Gracias, <span className="text-brand-primary font-bold">{checkoutData.name}</span>. <br />
              Tu pedido está en preparación.
            </p>

            <div className="mt-8 bg-white p-6 rounded-[32px] shadow-sm border border-black/5 w-full space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-brand-muted uppercase tracking-widest">Número de pedido</span>
                <span className="font-mono font-bold text-brand-primary">#MS-00847</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-brand-primary font-bold bg-brand-bg py-3 rounded-2xl">
                <span>⏱ Tiempo estimado: 15-20 min</span>
              </div>
            </div>

            <div className="mt-12 w-full space-y-4">
              <button className="w-full h-[60px] bg-[#25D366] text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-transform">
                <MessageCircle size={24} /> Seguir por WhatsApp
              </button>
              <button 
                onClick={() => { dispatch({ type: 'CLEAR_CART' }); navigateTo('HOME'); }}
                className="w-full h-[60px] border-2 border-brand-primary text-brand-primary rounded-2xl font-bold active:scale-95 transition-transform"
              >
                Volver al menú
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <FloatingCart />
    </div>
  );
}
